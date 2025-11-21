import { useParams } from "react-router-dom";
import { useState } from "react";
import { useQuery } from "urql";
import { getReviewColorScheme } from "../../utils/review-colors.ts";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { isNotFoundError } from "../../utils/urql-error.ts";
import { SongList } from "../../components/SongList.tsx";
import { ErrorCard } from "../../components/Error.tsx";
import { Loading } from "../../components/Loading.tsx";
import { queries } from "../../client/queries.ts";
import { Glow } from "../../components/Glow.tsx";
import { NotFoundPage } from "../NotFound.tsx";
import { ArtistBox } from "./ArtistBox.tsx";
import { cn } from "../../utils/cn.ts";

function ArtistPage() {
  const [cursor, setCursor] = useState<null | string>(null);
  const { id: artistId } = useParams<{ id: string }>();

  const [{ data: artistData, error: artistError, fetching: artistFetching }] = useQuery(queries.artist(artistId ?? ""));
  const [{ data: songsData, error: songsError, fetching: songsFetching }] = useQuery(
    queries.songs({ artistIds: [artistId ?? ""] }, { after: cursor, first: 20 })
  );

  const hasNextPage = songsData?.songs.pageInfo.hasNextPage ?? false;
  const endCursor = songsData?.songs.pageInfo.endCursor ?? null;

  const data = {
    artist: artistData?.artist,
    songs: songsData?.songs,
  };

  const artist = data.artist;
  const songs = data.songs?.nodes;

  if (artistError) {
    if (isNotFoundError(artistError)) {
      return <NotFoundPage name="Artist" />;
    }

    return ErrorCard({ error: artistError });
  }

  if (artistFetching || artist === undefined) {
    return <Loading message="Loading your artist..." />;
  }

  if (artist === null) {
    return (
      <div className="flex flex-col gap-1">
        <Text>No artist found.</Text>
        <Text className="text-xs">Try checking your URL or add a song with the artist you are looking for.</Text>
      </div>
    );
  }

  const colors = getReviewColorScheme(artist.averageRating ?? null, 999);

  return (
    <div className="flex flex-col gap-8">
      <Glow as="article" backgroundClassName={cn(colors.bg)} rounding="rounded-2xl" withBorder>
        <ArtistBox artist={artist} colors={colors} />
      </Glow>

      <section aria-label="discography" className="flex flex-col gap-4">
        <Heading className="text-xl dark:text-zinc-400" level={2}>
          Discography
        </Heading>

        <SongList
          error={songsError}
          fetching={songsFetching}
          hasNextPage={hasNextPage}
          initialFetching={songsFetching && songsData === undefined}
          onLoadMore={() => {
            return setCursor(endCursor);
          }}
          songs={songs ?? []}
        />
      </section>
    </div>
  );
}

export default ArtistPage;
