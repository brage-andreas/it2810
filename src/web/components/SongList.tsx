import { type CombinedError } from "urql";
import { type Song } from "../../types/client.ts";
import { Text } from "./catalyst-ui/Text";
import { SongCard } from "./SongCard";

interface Props {
  error: CombinedError | undefined;
  fetching: boolean;
  songs: Array<Song>;
}

export const SongList = ({ error, fetching, songs }: Props) => {
  return fetching ? (
    <Text>Loading...</Text>
  ) : error ? (
    <Text>Error: {error.message}</Text>
  ) : songs.length > 0 ? (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3" role="list">
      {songs.map((song) => {
        return <SongCard fill key={song.id} song={song} />;
      })}
    </div>
  ) : (
    <div className="flex flex-col gap-1">
      <Text>No songs found.</Text>
      <Text className="text-xs">Try adjusting your search or adding the song you are looking for.</Text>
    </div>
  );
};
