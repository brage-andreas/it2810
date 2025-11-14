import { IconArrowLeft, IconCalendarEventFilled, IconPlus, IconStarFilled } from "@tabler/icons-react";
import { Button as UnstyledButton } from "@headlessui/react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { useMutation, useQuery } from "urql";
import { enGB } from "date-fns/locale";
import { format } from "date-fns";
import { useState } from "react";
import { CreateReviewModal } from "../components/CreateReviewModal.tsx";
import { Text, TextLink } from "../components/catalyst-ui/Text.tsx";
import { FavoriteButton } from "../components/FavoriteButton.tsx";
import { getReviewColorScheme } from "../utils/review-colors.ts";
import { Heading } from "../components/catalyst-ui/Heading.tsx";
import { toggleFavorite } from "../reducers/favorites-slice.ts";
import { Button } from "../components/catalyst-ui/Button.tsx";
import { useInfiniteScroll } from "../use-infinite-scroll.ts";
import AudioPlayer from "../components/AudioPlayer.tsx";
import { useSession } from "../session/use-session.ts";
import ReviewCard from "../components/ReviewCard.tsx";
import { mutations } from "../client/mutations.ts";
import { queries } from "../client/queries.ts";
import { type RootState } from "../store.ts";
import { cn } from "../utils/cn.ts";

function SongPage() {
  const [cursor, setCursor] = useState<null | string>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { id: songId } = useParams<{ id: string }>();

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

  const dispatch = useDispatch();
  const isFavorite = useSelector((s: RootState) => {
    return s.favorites.ids.includes(songId ?? "");
  });

  const session = useSession();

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

  const released = format(song.releasedAt, "MMMM do yyyy", { locale: enGB });

  return (
    <section className="flex flex-col gap-8">
      <TextLink className="inline-flex items-center gap-2 text-sm dark:text-zinc-400 data-hover:text-white" to="/songs">
        <IconArrowLeft size={16} /> Return to songs
      </TextLink>

      <div
        className={cn(
          "bg-white/5 border border-white/10",
          colors.bg,
          "flex sm:flex-row flex-col p-4 gap-4 sm:gap-6 rounded-2xl"
        )}
      >
        <img
          alt={`Album cover for ${song.title}`}
          className={cn("aspect-square object-cover rounded-md size-60")}
          src={song.imageUrl}
        />

        <div className="flex flex-col gap-3">
          <Heading className="text-2xl">{song.title}</Heading>

          <div className="flex flex-row flex-wrap gap-3">
            <Text className="text-base">Song by</Text>

            {song.artists.map((artist) => {
              return (
                <Link className="group flex flex-row gap-2 items-center" key={artist.id} to={`/artist/${artist.id}`}>
                  <img
                    alt={`Artist picture of ${artist.name}`}
                    className="h-6 w-6 rounded-full bg-zinc-500"
                    src={artist.imageUrl}
                  />
                  <Text className="group-hover:text-white text-base">{artist.name}</Text>
                </Link>
              );
            })}
          </div>

          <div className={cn("flex flex-row items-center gap-2", colors.dimmed)}>
            <IconCalendarEventFilled className="text-zinc-400" size={16} />
            <Text>Released {released}</Text>
          </div>

          {song.averageRating ? (
            <div className="flex flex-row items-center gap-2">
              <IconStarFilled className="text-amber-400" size={16} />
              <Text className={colors.dimmed}>
                <span className={colors.text}>{song.averageRating.toFixed(1)}</span> of 5 stars
              </Text>
            </div>
          ) : (
            <Text>No reviews yet</Text>
          )}
          {session.status === "authenticated" && (
            <UnstyledButton
              className="group flex flex-row w-fit p-1.5 -m-1.5 items-center gap-2 hover:cursor-pointer"
              onClick={() => {
                dispatch(toggleFavorite(song.id));
              }}
            >
              {" "}
              <FavoriteButton className="p-0" isFavorite={isFavorite} size={16} span />
              <Text className="group-hover:text-white">
                {isFavorite ? "Remove from favorites" : "Add to favorites"}
              </Text>
            </UnstyledButton>
          )}

          {song.previewUrl && <AudioPlayer src={song.previewUrl} />}
        </div>
      </div>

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
    </section>
  );
}

export default SongPage;
