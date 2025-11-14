import { IconArrowLeft } from "@tabler/icons-react";
import { useParams } from "react-router-dom";
import { useQuery } from "urql";
import { Text, TextLink } from "../components/catalyst-ui/Text.tsx";
import { Heading } from "../components/catalyst-ui/Heading.tsx";
import { SongCard } from "../components/SongCard.tsx";
import { queries } from "../client/queries";
import { cn } from "../utils/cn.ts";

function ArtistPage() {
  const { id: artistId } = useParams<{ id: string }>();

  const [{ data: artistData, error: artistError, fetching: artistFetching }] = useQuery(queries.artist(artistId ?? ""));
  const [{ data: songsData, error: songsError, fetching: songsFetching }] = useQuery(
    queries.songs({ artistIds: [artistId ?? ""] }, { after: null, first: 20 })
  );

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

  if (artist != null) {
    return (
      <section className="flex flex-col gap-8">
        <TextLink
          className="inline-flex items-center gap-2 text-sm dark:text-zinc-400 data-hover:text-white"
          to="/songs"
        >
          <IconArrowLeft size={16} /> Return to songs
        </TextLink>
        <div className={cn("flex sm:flex-row flex-col gap-4 sm:gap-6 rounded-2xl items-center")}>
          <img
            alt={`Image of ${artist.name}`}
            className={cn("aspect-square object-cover rounded-md size-32")}
            src={artist.imageUrl}
          />

          <Heading className="text-6xl">{artist.name}</Heading>
        </div>

        <div className="flex flex-col gap-4">
          <Heading className="text-xl dark:text-zinc-400">Discography</Heading>

          {songsFetching && <Text>Loading songs...</Text>}
          {songsError && <Text>Error loading songs {songsError.message}</Text>}

          {songs !== undefined && songs.length > 0 ? (
            <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
              {songs.map((song) => {
                return <SongCard fill key={song.id} song={song} />;
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              <Text className="">No songs found.</Text>
              <Text className="text-xs">Try adjusting your search or adding the song you are looking for.</Text>
            </div>
          )}
        </div>
      </section>
    );
  }
}

export default ArtistPage;
