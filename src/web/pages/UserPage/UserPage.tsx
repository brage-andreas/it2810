import { useParams } from "react-router-dom";
import { useState } from "react";
import { useQuery } from "urql";
import { useInfiniteScroll } from "../../hooks/use-infinite-scroll.ts";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { useSession } from "../../session/use-session.ts";
import ReviewCard from "../../components/ReviewCard.tsx";
import { queries } from "../../client/queries.ts";

function UserPage() {
  const [cursor, setCursor] = useState<null | string>(null);
  const session = useSession();

  const { username } = useParams<{ username: string }>();

  const [{ data: userData, error: userError, fetching: userFetching }] = useQuery(queries.user(username ?? ""));
  const [{ data: reviewsData, error: reviewsError, fetching: reviewsFetching }] = useQuery(
    queries.reviews({ username: username ?? "" }, { after: cursor, first: 10 })
  );

  const fetching = userFetching || reviewsFetching;
  const error = userError || reviewsError;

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
    return <Text>Loading user...</Text>;
  }

  if (error) {
    return <Text>Error loading artist: {error.message}</Text>;
  }

  const user = userData?.user;
  const reviews = reviewsData?.reviews.nodes ?? [];

  const isCurrentUser = session.user?.username === username;

  if (user != null) {
    return (
      <div className="flex flex-col gap-8">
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

        <section className="flex flex-col gap-4">
          <Heading className="dark:text-zinc-400" level={2}>
            Reviews
          </Heading>
          <div className="flex flex-col gap-4">
            {reviews.map((review) => {
              return <ReviewCard displaySong={true} editable={isCurrentUser} key={review.id} review={review} />;
            })}
            <div ref={loaderRef} />
          </div>
        </section>
      </div>
    );
  }
}

export default UserPage;
