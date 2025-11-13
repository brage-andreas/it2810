import { type CombinedError } from "urql";
import { type SongFragment } from "../../types/client.ts";
import { SongCardSkeleton } from "./SongCardSkeleton.tsx";
import { Text } from "./catalyst-ui/Text.tsx";
import { SongCard } from "./SongCard.tsx";

interface Props {
  error: CombinedError | undefined;
  fetching: boolean;
  initialFetching: boolean;
  songs: Array<SongFragment>;
}

export const SongList = ({ error, fetching, initialFetching, songs }: Props) => {
  if (error) {
    return <Text>Error: {error.message}</Text>;
  }

  if (songs.length === 0 && !initialFetching) {
    return (
      <div className="flex flex-col gap-1">
        <Text>No songs found.</Text>
        <Text className="text-xs">Try adjusting your search or adding the song you are looking for.</Text>
      </div>
    );
  }

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3" role="list">
      {initialFetching ? (
        <SongListSkeleton />
      ) : (
        songs.map((song) => {
          return <SongCard fill key={song.id} song={song} />;
        })
      )}
      {fetching && <SongListSkeleton />}
    </div>
  );
};

const SongListSkeleton = () => {
  return Array.from({ length: 9 }).map((_, i) => {
    return <SongCardSkeleton fill key={i} />;
  });
};
