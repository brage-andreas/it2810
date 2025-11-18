import { Link, useParams } from "react-router-dom";
import { IconPlus } from "@tabler/icons-react";
import { useMutation, useQuery } from "urql";
import { useState } from "react";
import { useInfiniteScroll } from "../../hooks/use-infinite-scroll.ts";
import { getReviewColorScheme } from "../../utils/review-colors.ts";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { Button } from "../../components/catalyst-ui/Button.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { CreateReviewModal } from "./CreateReviewModal.tsx";
import { useSession } from "../../session/use-session.ts";
import ReviewCard from "../../components/ReviewCard.tsx";
import { mutations } from "../../client/mutations.ts";
import { useFavorite } from "../../state/hooks.ts";
import { queries } from "../../client/queries.ts";
import { SongBox } from "./SongBox.tsx";
import { cn } from "../../utils/cn.ts";

function SongPage() {
  const { id: songId } = useParams<{ id: string }>();

  const favorite = useFavorite(songId ?? null);
  const session = useSession();

  const [cursor, setCursor] = useState<null | string>(null);
  const [isOpen, setIsOpen] = useState(false);

  const [{ data: songData, error: songError, fetching: songFetching }] = useQuery(queries.song(songId ?? ""));
  const [{ data: reviewsData, error: reviewsError, fetching: reviewsFetching }] = useQuery(
    queries.reviews({ songId: songId ?? "" }, { after: cursor, first: 10 })
  );

  const [, createReview] = useMutation(mutations.createReview);

  const fetching = songFetching || reviewsFetching;
  const error = songError || reviewsError;

  const hasNextPage = reviewsData?.reviews.pageInfo.hasNextPage ?? false;
  const endCursor = reviewsData?.reviews.pageInfo.endCursor ?? null;

  const initialFetching = fetching && reviewsData === undefined;

  const loaderRef = useInfiniteScroll({
    hasNextPage,
    isLoading: fetching,
    onLoadMore: () => {
      setCursor(endCursor);
    },
  });

  if (initialFetching) {
    return <Text>Loading...</Text>;
  }

  if (error) {
    return <Text>Error: {error.message}</Text>;
  }

  const song = songData?.song;
  const reviews = reviewsData?.reviews.nodes ?? [];

  if (!song) {
    return <Text>Song not found.</Text>;
  }

  const colors = getReviewColorScheme(song.averageRating ?? null, reviews.length);

  return (
    <div className="flex flex-col gap-8">
      <article className="relative">
        <div aria-hidden="true" className={cn("absolute inset-0 rounded-lg blur-lg", colors.bg)} />

        <SongBox className="backdrop-blur-lg" colors={colors} favorite={favorite} session={session} song={song} />
      </article>

      <CreateReviewModal
        createReview={createReview}
        isOpen={isOpen}
        onClose={() => {
          return setIsOpen(false);
        }}
        song={song}
      />

      <section className="flex flex-col gap-4">
        <div className="flex flex-row justify-between items-center">
          <Heading className="text-xl dark:text-zinc-400">Reviews</Heading>

          {session.status === "authenticated" ? (
            <Button
              className="flex flex-row items-center gap-2"
              data-testid="open-add-review-modal-button"
              onClick={() => {
                return setIsOpen(true);
              }}
              plain
            >
              <IconPlus size="1.33em" />
              Write a review
            </Button>
          ) : (
            <Text>
              <Link className="underline text-white" to="/sign-in">
                Sign in
              </Link>{" "}
              to write a review
            </Text>
          )}
        </div>

        <div className="flex flex-col gap-4">
          {reviews.map((review) => {
            return <ReviewCard displayUser key={review.id} review={review} />;
          })}
          <div ref={loaderRef} />
        </div>
      </section>
    </div>
  );
}

export default SongPage;
