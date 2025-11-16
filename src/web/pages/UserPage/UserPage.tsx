import { useParams } from "react-router-dom";
import { useState } from "react";
import { useQuery } from "urql";
import { useInfiniteScroll } from "../../hooks/use-infinite-scroll.ts";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import ReviewCard from "../../components/ReviewCard.tsx";
import { queries } from "../../client/queries.ts";

function UserPage() {
  const [cursor, setCursor] = useState<null | string>(null);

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

  if (user != null) {
    return (
      <section className="flex flex-col gap-8">
        <div className="flex flex-row gap-4 items-center">
          <img
            alt={`User avatar for ${user.username}`}
            className="size-16 rounded-full bg-zinc-500"
            src={user.avatarUri}
          />
          <Heading className="text-4xl">{user.displayName}</Heading>
        </div>

        <Heading className=" dark:text-zinc-400">Reviews</Heading>
        <div className="flex flex-col gap-10">
          {reviews.map((review) => {
            return <ReviewCard displaySong={true} key={review.id} review={review} />;
          })}
          <div ref={loaderRef} />
        </div>
      </section>
    );
  }
}

export default UserPage;
