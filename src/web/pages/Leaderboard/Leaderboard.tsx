import { IconLaurelWreath1Filled, IconLaurelWreath2Filled, IconLaurelWreath3Filled } from "@tabler/icons-react";
import { useState } from "react";
import { useQuery } from "urql";
import { type LeaderboardUserFragment } from "../../types/client-graphql-types.ts";
import { useInfiniteScroll } from "../../hooks/use-infinite-scroll.ts";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { Link } from "../../components/catalyst-ui/Link.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { ErrorCard } from "../../components/Error.tsx";
import { queries } from "../../client/queries.ts";
import { Glow } from "../../components/Glow.tsx";
import { cn } from "../../utils/cn.ts";

// AI DECLARATION: Skeletons AI generated
const PodiumItemSkeleton = () => {
  return (
    <Glow as="article" backgroundClassName="bg-amber-200/15" withBorder>
      <div className="max-sm:hidden relative flex flex-row items-center gap-6 px-4 py-2 rounded-lg">
        <div className="w-16 h-16 bg-gray-500 rounded-full animate-pulse" />
        <div className="h-6 w-32 bg-gray-500 rounded animate-pulse" />
        <div className="h-4 w-16 bg-gray-500 rounded animate-pulse" />
        <div className="flex flex-row items-center gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 bg-gray-500 rounded-full animate-pulse" />
          <div className="flex flex-col gap-1 flex-1 min-w-0">
            <div className="h-5 w-32 bg-gray-500 rounded animate-pulse" />
            <div className="h-3 w-24 bg-gray-500 rounded animate-pulse" />
          </div>
        </div>
      </div>
      <div className="sm:hidden relative flex flex-row items-center gap-3 px-4 py-2 rounded-lg">
        <div className="w-14 h-14 bg-gray-500 rounded-full animate-pulse" />
        <div className="flex flex-col gap-2">
          <div className="h-6 w-32 bg-gray-500 rounded animate-pulse" />
          <div className="flex flex-row gap-1 items-center">
            <div className="h-3 w-8 bg-gray-500 rounded animate-pulse" />
            <div className="w-6 h-6 bg-gray-500 rounded-full animate-pulse" />
            <div className="h-4 w-24 bg-gray-500 rounded animate-pulse" />
          </div>
        </div>
      </div>
    </Glow>
  );
};

const UserListItemSkeleton = () => {
  return (
    <>
      <div className="max-sm:hidden flex flex-row items-center gap-3 p-3 border bg-white/5 border-white/10 rounded-lg backdrop-blur-lg">
        <div className="min-w-9 h-5 w-9 bg-gray-500 rounded animate-pulse" />
        <div className="h-4 w-28 bg-gray-500 rounded animate-pulse" />
        <div className="h-4 w-8 bg-gray-500 rounded animate-pulse" />
        <div className="flex flex-row items-center gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 bg-gray-500 rounded-full animate-pulse" />
          <div className="flex flex-col gap-1 flex-1 min-w-0">
            <div className="h-5 w-32 bg-gray-500 rounded animate-pulse" />
            <div className="h-3 w-24 bg-gray-500 rounded animate-pulse" />
          </div>
        </div>
      </div>
      <div className="sm:hidden flex flex-row items-center gap-3 p-3 border bg-white/5 border-white/10 rounded-lg">
        <div className="min-w-7 h-4 w-7 bg-gray-500 rounded animate-pulse" />
        <div className="flex flex-col gap-2 flex-1 min-w-0">
          <div className="h-4 w-28 bg-gray-500 rounded animate-pulse" />
          <div className="flex flex-row gap-1 items-center">
            <div className="h-3 w-8 bg-gray-500 rounded animate-pulse" />
            <div className="w-6 h-6 bg-gray-500 rounded-full animate-pulse" />
            <div className="h-4 w-24 bg-gray-500 rounded animate-pulse" />
          </div>
        </div>
      </div>
    </>
  );
};

export function LeaderboardPage() {
  const [cursor, setCursor] = useState<null | string>(null);

  const [{ data, error, fetching }] = useQuery(
    queries.leaderboardUsers({ orderBy: "reviewCount", orderDirection: "desc" }, { after: cursor, first: 25 })
  );

  const hasNextPage = data?.users.pageInfo.hasNextPage ?? false;
  const endCursor = data?.users.pageInfo.endCursor ?? null;

  const initialFetching = fetching && data === undefined;

  const loaderRef = useInfiniteScroll({
    hasNextPage,
    isLoading: fetching,
    onLoadMore: () => {
      return setCursor(endCursor);
    },
  });

  const podium = data?.users.nodes.slice(0, 3) || [];
  const others = data?.users.nodes.slice(3) || [];

  return (
    <section className="flex flex-col gap-12">
      <Heading className="text-2xl" level={1}>
        The Great Podium of Honor and Glory
      </Heading>

      {error ? (
        <ErrorCard error={error} />
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4" data-testid="leaderboard-podium">
            <Podium fetching={fetching} initialFetching={initialFetching} users={podium} />
          </div>

          <div className="flex flex-col gap-4" data-testid="leaderboard-userlist">
            <UserList fetching={fetching} initialFetching={initialFetching} users={others} />
          </div>
          <div ref={loaderRef} />
        </div>
      )}
    </section>
  );
}

const UserBox = (props: { small?: boolean; user: LeaderboardUserFragment }) => {
  return (
    <Link
      className={cn(
        "relative flex flex-row p-1.5 rounded-lg items-center flex-1 min-w-0 hover:bg-white/5",
        props.small ? "gap-1.5" : "gap-3"
      )}
      to={`/user/${props.user.username}`}
    >
      <img
        alt={`${props.user.displayName}'s avatar`}
        className={cn("rounded-full", props.small ? "w-6 h-6" : "w-10 h-10")}
        src={props.user.avatarUri}
      />

      <div className="flex flex-col gap-0 flex-1 min-w-0">
        <Text className={cn("dark:text-white font-lacquer truncate", props.small ? "text-lg" : "text-xl font-bold")}>
          {props.user.displayName}
        </Text>
        {!props.small && <Text className="text-xs truncate">@{props.user.username}</Text>}
      </div>
    </Link>
  );
};

const Podium = (props: { fetching: boolean; initialFetching: boolean; users: Array<LeaderboardUserFragment> }) => {
  if (props.initialFetching) {
    return <PodiumSkeleton />;
  }

  if (props.users.length === 0) {
    return (
      <div className="flex flex-col gap-1">
        <Text>No one is here :(</Text>
        <Text className="text-xs">
          Be the first! I know you want to be something in life. This might be your chance.
        </Text>
      </div>
    );
  }

  return props.users.slice(0, 3).map((user, i) => {
    const firstPlace = i === 0;
    const secondPlace = i === 1;
    const thirdPlace = i === 2;

    const Icon = firstPlace ? IconLaurelWreath1Filled : secondPlace ? IconLaurelWreath2Filled : IconLaurelWreath3Filled;

    const reviewStyles = cn(
      "text-nowrap font-semibold sm:font-bold dark:text-white",
      firstPlace && "text-xl sm:text-2xl text-shadow-lg text-shadow-amber-400/50",
      secondPlace && "text-lg sm:text-xl text-shadow-md text-shadow-amber-400/36",
      thirdPlace && "text-lg text-shadow-sm text-shadow-amber-400/25"
    );

    const contentBig = (
      <div className="max-sm:hidden relative flex flex-row items-center gap-6 px-4 py-2 rounded-lg">
        <Icon
          className={cn(
            "text-amber-400",
            firstPlace && "w-16 h-16",
            secondPlace && "w-13 h-13",
            thirdPlace && "w-10 h-10"
          )}
        />

        <Text className={reviewStyles}>{user.reviews.length} reviews</Text>

        <Text className="text-nowrap">made by</Text>

        <UserBox user={user} />
      </div>
    );

    const contentSmall = (
      <div className="sm:hidden relative flex flex-row items-center gap-3 px-4 py-2 rounded-lg">
        <Icon
          className={cn(
            "text-amber-400",
            firstPlace && "w-14 h-14",
            secondPlace && "w-11 h-11",
            thirdPlace && "w-8 h-8"
          )}
        />

        <div className="flex flex-col gap-0">
          <Text className={reviewStyles}>{user.reviews.length} reviews</Text>

          <div className="flex flex-row gap-1 items-center">
            <Text className="text-nowrap">by</Text>

            <UserBox small user={user} />
          </div>
        </div>
      </div>
    );

    return (
      <Glow
        as="article"
        backgroundClassName={cn(
          firstPlace && "bg-amber-200/20",
          secondPlace && "bg-amber-200/15",
          thirdPlace && "bg-amber-200/10"
        )}
        key={user.username}
        withBorder
      >
        {contentBig}
        {contentSmall}

        {props.fetching && <PodiumSkeleton />}
      </Glow>
    );
  });
};

const UserList = (props: { fetching: boolean; initialFetching: boolean; users: Array<LeaderboardUserFragment> }) => {
  const contentBig = (
    <article className="max-sm:hidden flex flex-col gap-4">
      {props.users.map((user, index) => {
        return (
          <div
            className="flex flex-row items-center gap-3 p-3 border bg-white/5 border-white/10 rounded-lg backdrop-blur-lg"
            key={user.username}
          >
            <Text className="min-w-9 text-right font-bold">{index + 4}.</Text>

            <Text className="text-nowrap text-base tabular-nums dark:text-white">{user.reviews.length} reviews</Text>

            <Text>by</Text>

            <UserBox user={user} />
          </div>
        );
      })}
    </article>
  );

  const contentSmall = (
    <article className="sm:hidden flex flex-col gap-4">
      {props.users.map((user, index) => {
        return (
          <div
            className="flex flex-row items-center gap-3 p-3 border bg-white/5 border-white/10 rounded-lg"
            key={user.username}
          >
            <Text className="min-w-7 text-right text-xs font-bold">{index + 4}.</Text>

            <div className="flex flex-col gap-0 flex-1 min-w-0">
              <Text className="text-nowrap text-base tabular-nums dark:text-white">{user.reviews.length} reviews</Text>

              <div className="flex flex-row gap-1 items-center">
                <Text>by</Text>

                <UserBox small user={user} />
              </div>
            </div>
          </div>
        );
      })}
    </article>
  );

  return (
    <>
      <Heading className="mt-8 text-lg font-medium" level={2}>
        The other good (but not exceptional) warriors
      </Heading>

      {props.initialFetching && <UserListSkeleton />}

      {contentBig}
      {contentSmall}

      {props.fetching && <UserListSkeleton />}
    </>
  );
};

const UserListSkeleton = () => {
  return Array.from({ length: 8 }).map((_, i) => {
    return <UserListItemSkeleton key={i} />;
  });
};

const PodiumSkeleton = () => {
  return Array.from({ length: 3 }).map((_, i) => {
    return <PodiumItemSkeleton key={i} />;
  });
};
