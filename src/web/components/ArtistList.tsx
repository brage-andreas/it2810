import { type CombinedError } from "urql";
import { type ArtistFragment } from "../types/client-graphql-types.ts";
import { useInfiniteScroll } from "../hooks/use-infinite-scroll.ts";
import { SongCardSkeleton } from "./SongCard.tsx";
import { Text } from "./catalyst-ui/Text.tsx";
import { ArtistCard } from "./ArtistCard.tsx";
import { ErrorCard } from "./Error.tsx";

interface Props {
  artists: Array<ArtistFragment>;
  error: CombinedError | undefined;
  fetching: boolean;
  hasNextPage: boolean;
  initialFetching: boolean;
  onLoadMore: () => void;
}

export const ArtistList = ({ artists, error, fetching, hasNextPage, initialFetching, onLoadMore }: Props) => {
  const loaderRef = useInfiniteScroll({
    hasNextPage,
    isLoading: fetching,
    onLoadMore,
  });

  if (error) {
    return <ErrorCard error={error} />;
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
      {initialFetching ? (
        <ArtistListSkeleton />
      ) : (
        artists.map((artist) => {
          return <ArtistCard artist={artist} key={artist.id} />;
        })
      )}
      {fetching && <ArtistListSkeleton />}
      <div ref={loaderRef} />
    </div>
  );
};

// These are skeletons for songs, but artists are similar enough to use here too.
const ArtistListSkeleton = () => {
  return Array.from({ length: 9 }).map((_, i) => {
    return <SongCardSkeleton key={i} />;
  });
};
