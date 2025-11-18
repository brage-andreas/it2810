import { useParams } from "react-router-dom";
import { useState } from "react";
import { useQuery } from "urql";
import { getReviewColorScheme } from "../../utils/review-colors.ts";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { SongList } from "../../components/SongList.tsx";
import { queries } from "../../client/queries.ts";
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

  if (artistFetching) {
    return <Text>Loading artist...</Text>;
  }

  if (artistError) {
    return <Text>Error loading artist: {artistError.message}</Text>;
  }

  if (artist == null) {
    return <Text>Artist not found.</Text>;
  }

  const colors = getReviewColorScheme(artist.averageRating ?? null, 999);

  return (
    <div className="flex flex-col gap-8">
      <article className="relative">
        <div aria-hidden="true" className={cn("absolute inset-0 rounded-lg blur-lg", colors.bg)} />

        <ArtistBox artist={artist} className="backdrop-blur-lg" colors={colors} />
      </article>

      <section className="flex flex-col gap-4">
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
