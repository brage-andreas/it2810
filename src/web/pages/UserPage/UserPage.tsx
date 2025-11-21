import { parseAsStringEnum, useQueryState } from "nuqs";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { useQuery } from "urql";
import { isNotFoundError, isValidationFailedError } from "../../utils/urql-error.ts";
import ReviewCard, { ReviewListSkeleton } from "../../components/ReviewCard.tsx";
import { useInfiniteScroll } from "../../hooks/use-infinite-scroll.ts";
import { Divider } from "../../components/catalyst-ui/Divider.tsx";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { Button } from "../../components/catalyst-ui/Button.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { useSession } from "../../session/use-session.ts";
import { SongList } from "../../components/SongList.tsx";
import { Statistics } from "../HomePage/Statistics.tsx";
import { ErrorCard } from "../../components/Error.tsx";
import { queries } from "../../client/queries.ts";
import { NotFoundPage } from "../NotFound.tsx";
import { cn } from "../../utils/cn.ts";

const UserHeaderSkeleton = () => {
  return (
    <div className="flex flex-row gap-4 items-center">
      <div className="size-16 rounded-full bg-gray-500 animate-pulse" />
      <div className="flex flex-col gap-4 min-w-0 flex-1">
        <div className="h-8 w-32 bg-gray-500 rounded animate-pulse" />
        <div className="h-4 w-24 bg-gray-500 rounded animate-pulse" />
      </div>
    </div>
  );
};

type Tab = "reviews" | "songs";

interface TabButtonProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  tab: Tab;
}

function UserPage() {
  const [activeTab, setActiveTab] = useQueryState(
    "tab",
    parseAsStringEnum<Tab>(["songs", "reviews"]).withDefault("reviews")
  );

  const [reviewCursor, setReviewCursor] = useState<null | string>(null);
  const [songCursor, setSongCursor] = useState<null | string>(null);
  const session = useSession();

  const { username } = useParams<{ username: string }>();

  const [{ data: userData, error: userError, fetching: userFetching }] = useQuery({
    ...queries.user(username ?? ""),
    pause: !username,
  });

  const [{ data: reviewsData, error: reviewsError, fetching: reviewsFetching }] = useQuery({
    ...queries.reviews({ username: username ?? "" }, { after: reviewCursor, first: 10 }),
    pause: !username,
  });

  const [{ data: songsData, error: songsError, fetching: songsFetching }] = useQuery({
    ...queries.songs({ createdBy: username ?? "" }, { after: songCursor, first: 10 }),
    pause: !username,
  });

  const fetching = userFetching || reviewsFetching || songsFetching;
  const error = userError ?? reviewsError ?? songsError;

  const reviewsHasNextPage = reviewsData?.reviews.pageInfo.hasNextPage ?? false;
  const reviewsEndCursor = reviewsData?.reviews.pageInfo.endCursor ?? null;

  const songsHasNextPage = songsData?.songs.pageInfo.hasNextPage ?? false;
  const songsEndCursor = songsData?.songs.pageInfo.endCursor ?? null;

  const initialFetching = fetching && reviewsData === undefined;
  const reviewsInitialFetching = reviewsFetching && reviewsData === undefined;

  const loaderRef = useInfiniteScroll({
    hasNextPage: reviewsHasNextPage,
    isLoading: fetching,
    onLoadMore: () => {
      setReviewCursor(reviewsEndCursor);
    },
  });

  // A validation error would be an invalid username format
  if (!username || isNotFoundError(error) || isValidationFailedError(error)) {
    return <NotFoundPage name="User" />;
  }

  if (error) {
    return <ErrorCard error={error} />;
  }

  const user = userData?.user;
  const reviews = reviewsData?.reviews.nodes ?? [];

  if (!user && !initialFetching) {
    return <NotFoundPage name="User" />;
  }

  const isCurrentUser = session.user?.username === username;

  return (
    <div className="flex flex-col gap-8">
      {initialFetching || !user ? (
        <UserHeaderSkeleton />
      ) : (
        <div className="flex flex-row gap-4 items-center">
          <img
            alt={`User avatar for ${user.username}`}
            className="size-16 rounded-full bg-zinc-500"
            src={user.avatarUri}
          />
          <div className="flex flex-col gap-1 min-w-0">
            <Heading className="text-2xl font-lacquer truncate" level={1}>
              {user.displayName}
            </Heading>
            <Text className="truncate">@{user.username}</Text>
          </div>
        </div>
      )}

      <section className="flex flex-col gap-4">
        <Heading className="dark:text-zinc-400" level={2}>
          Statistics
        </Heading>

        <Statistics username={username} />
      </section>

      <div className="flex flex-col gap-4">
        <div>
          <div className="flex flex-row">
            <TabButton
              activeTab={activeTab}
              // eslint-disable-next-line @typescript-eslint/no-misused-promises
              setActiveTab={setActiveTab}
              tab="reviews"
            />
            <TabButton
              activeTab={activeTab}
              // eslint-disable-next-line @typescript-eslint/no-misused-promises
              setActiveTab={setActiveTab}
              tab="songs"
            />
          </div>
          <Divider />
        </div>

        <section className="flex flex-col gap-4">
          {activeTab === "songs" ? (
            <div className="flex flex-col gap-4">
              <SongList
                error={songsError}
                fetching={songsFetching}
                hasNextPage={songsHasNextPage}
                initialFetching={fetching && songsData === undefined}
                onLoadMore={() => {
                  return setSongCursor(songsEndCursor);
                }}
                songs={songsData?.songs.nodes ?? []}
              />
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {reviewsInitialFetching && <ReviewListSkeleton displaySong isEditable={isCurrentUser} />}
              {reviews.map((review) => {
                return <ReviewCard displaySong={true} editable={isCurrentUser} key={review.id} review={review} />;
              })}
              {reviewsFetching && <ReviewListSkeleton displaySong isEditable={isCurrentUser} />}

              {!reviewsFetching && reviews.length === 0 && <Text>No reviews yet. Be the first to write one!</Text>}
              <div ref={loaderRef} />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

const TabButton = (props: TabButtonProps) => {
  return (
    <Button
      className={cn(
        "rounded-b-none pb-2 border-0 border-b-2 border-transparent text-lg!",
        props.activeTab === props.tab && "font-bold !border-zinc-400"
      )}
      onClick={() => {
        return props.setActiveTab(props.tab);
      }}
      plain
    >
      {props.tab === "songs" ? "Songs" : "Reviews"}
    </Button>
  );
};

export default UserPage;
