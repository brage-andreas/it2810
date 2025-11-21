import { Link, useParams } from "react-router-dom";
import { IconPlus } from "@tabler/icons-react";
import { useState } from "react";
import { useQuery } from "urql";
import { isNotFoundError, isValidationFailedError } from "../../utils/urql-error.ts";
import { useInfiniteScroll } from "../../hooks/use-infinite-scroll.ts";
import { getReviewColorScheme } from "../../utils/review-colors.ts";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { Button } from "../../components/catalyst-ui/Button.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { useSession } from "../../session/use-session.ts";
import ReviewCard from "../../components/ReviewCard.tsx";
import { ErrorCard } from "../../components/Error.tsx";
import { Loading } from "../../components/Loading.tsx";
import { useFavorite } from "../../state/hooks.ts";
import { queries } from "../../client/queries.ts";
import { Glow } from "../../components/Glow.tsx";
import { NotFoundPage } from "../NotFound.tsx";
import { SongBox } from "./SongBox.tsx";
import { cn } from "../../utils/cn.ts";

function SongPage() {
  const { id: songId } = useParams<{ id: string }>();

  const favorite = useFavorite(songId ?? null);
  const session = useSession();

  const [cursor, setCursor] = useState<null | string>(null);

  const [isCreatingReview, setIsCreatingReview] = useState(false);

  const [{ data: songData, error: songError, fetching: songFetching }] = useQuery(queries.song(songId ?? ""));
  const [{ data: myReviewData }] = useQuery(queries.myReview(songId ?? ""));

  const excludeUsernames = session.user ? [session.user.username] : [];

  const [{ data: reviewsData, error: reviewsError, fetching: reviewsFetching }] = useQuery(
    queries.reviews({ excludeUsernames, songId: songId ?? "" }, { after: cursor, first: 10 })
  );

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
    return <Loading message="Loading your song..." />;
  }

  if (error) {
    // Validation error would be invalid ID format
    if (isNotFoundError(error) || isValidationFailedError(error)) {
      return <NotFoundPage name="Song" />;
    }

    return <ErrorCard error={error} />;
  }

  const song = songData?.song;
  const reviews = reviewsData?.reviews.nodes ?? [];
  const myReview = myReviewData?.myReview;

  if (!song) {
    return <Text>Song not found.</Text>;
  }

  const colors = getReviewColorScheme(song.averageRating ?? null, reviews.length);

  const userHasReviewed = Boolean(myReview);

  const showFallbackText = !fetching && reviews.length === 0 && !userHasReviewed && !isCreatingReview;

  return (
    <div className="flex flex-col gap-8">
      <Glow as="article" backgroundClassName={cn(colors.bg)} rounding="rounded-2xl" withBorder>
        <SongBox colors={colors} favorite={favorite} session={session} song={song} />
      </Glow>

      <section className="flex flex-col gap-4">
        <div className="flex flex-row justify-between items-center">
          <Heading className="text-xl dark:text-zinc-400">Reviews</Heading>

          {session.status === "authenticated" ? (
            !userHasReviewed && (
              <Button
                className="flex flex-row items-center gap-2"
                data-testid="open-add-review-modal-button"
                onClick={() => {
                  return setIsCreatingReview(true);
                }}
                plain
              >
                <IconPlus size="1.33em" />
                Write a review
              </Button>
            )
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
          {isCreatingReview && session.user && (
            <ReviewCard
              displayUser
              isCreate={true}
              onClose={() => {
                return setIsCreatingReview(false);
              }}
              review={undefined}
              song={song}
              user={session.user}
            />
          )}

          <div className="mb-8">
            {myReview && <ReviewCard displayUser editable={true} highlight review={myReview} />}
          </div>

          {reviews.map((review) => {
            const isEditable = review.user.username === session.user?.username;

            return <ReviewCard displayUser editable={isEditable} key={review.id} review={review} />;
          })}
          <div ref={loaderRef} />

          {showFallbackText && <Text>No reviews yet. Be the first to write one!</Text>}
        </div>
      </section>
    </div>
  );
}

export default SongPage;
