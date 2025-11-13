import { type CombinedError } from "urql";
import { type ArtistFragment } from "../../types/client.ts";
import { SongCardSkeleton } from "./SongCardSkeleton.tsx";
import { Text } from "./catalyst-ui/Text.tsx";
import { ArtistCard } from "./ArtistCard.tsx";

interface Props {
  artists: Array<ArtistFragment>;
  error: CombinedError | undefined;
  fetching: boolean;
}

export const ArtistList = ({ artists, error, fetching }: Props) => {
  if (error) {
    return <Text>Error: {error.message}</Text>;
  }

  if (artists.length === 0 && !fetching) {
    return (
      <div className="flex flex-col gap-1">
        <Text>No artists found.</Text>
        <Text className="text-xs">Try adjusting your search.</Text>
      </div>
    );
  }

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3" role="list">
      {fetching ? (
        <SongListSkeleton />
      ) : (
        artists.map((artist) => {
          return <ArtistCard artist={artist} fill key={artist.id} />;
        })
      )}
    </div>
  );
};

// These are skeletons for songs, but artists are similar enough to use here too.
const SongListSkeleton = () => {
  return Array.from({ length: 9 }).map((_, i) => {
    return <SongCardSkeleton fill key={i} />;
  });
};
