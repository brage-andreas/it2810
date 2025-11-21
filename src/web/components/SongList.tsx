import { type CombinedError } from "urql";
import { type SongFragment } from "../types/client-graphql-types.ts";
import { useInfiniteScroll } from "../hooks/use-infinite-scroll.ts";
import { ImageCardSkeleton } from "./ImageCardSkeleton.tsx";
import { Text } from "./catalyst-ui/Text.tsx";
import { SongCard } from "./SongCard.tsx";
import { ErrorCard } from "./Error.tsx";

interface Props {
  error: CombinedError | undefined;
  fetching: boolean;
  hasNextPage: boolean;
  initialFetching: boolean;
  onLoadMore: () => void;
  songs: Array<SongFragment>;
}

export const SongList = ({ error, fetching, hasNextPage, initialFetching, onLoadMore, songs }: Props) => {
  const loaderRef = useInfiniteScroll({
    hasNextPage,
    isLoading: fetching,
    onLoadMore,
  });

  if (error) {
    return ErrorCard({ error });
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
    <div className="grid gap-4 grid-cols-1 min-[30rem]:grid-cols-2 md:grid-cols-3" role="list">
      {initialFetching ? (
        <SongListSkeleton />
      ) : (
        songs.map((song) => {
          return <SongCard key={song.id} song={song} />;
        })
      )}
      {fetching && <SongListSkeleton />}
      <div ref={loaderRef} />
    </div>
  );
};

const SongListSkeleton = () => {
  return Array.from({ length: 9 }).map((_, i) => {
    return <ImageCardSkeleton key={i} />;
  });
};
