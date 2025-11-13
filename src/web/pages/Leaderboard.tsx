import { IconLaurelWreath1Filled, IconLaurelWreath2Filled, IconLaurelWreath3Filled } from "@tabler/icons-react";
import { useQuery } from "urql";
import { type LeaderboardUserFragment } from "../../types/client.ts";
import { Heading } from "../components/catalyst-ui/Heading.tsx";
import { Text } from "../components/catalyst-ui/Text.tsx";
import { Link } from "../components/catalyst-ui/Link.tsx";
import { queries } from "../client/queries.ts";
import { cn } from "../utils/cn.ts";

export function LeaderboardPage() {
  const [{ data, fetching }] = useQuery(
    queries.leaderboardUsers({ orderBy: "reviewCount", orderDirection: "desc" }, { after: null, first: 25 })
  );

  const podium = data?.users.nodes.slice(0, 3) || [];
  const others = data?.users.nodes.slice(3) || [];

  return (
    <div className="flex flex-col gap-12">
      <Heading className="text-2xl" level={1}>
        The Great Podium of Honor and Glory
      </Heading>

      {fetching ? (
        <Text>Loading...</Text>
      ) : data ? (
        <div className="flex flex-col gap-4">
          <Podium users={podium} />

          <UserList users={others} />
        </div>
      ) : (
        <Text>No data available.</Text>
      )}
    </div>
  );
}

const UserBox = (props: { user: LeaderboardUserFragment }) => {
  return (
    <Link
      className="relative flex flex-row w-fit gap-3 p-1.5 rounded-lg items-center hover:bg-white/5"
      to={`/user/${props.user.username}`}
    >
      <img
        alt={`${props.user.displayName}'s avatar`}
        className={cn("rounded-full w-10 h-10")}
        src={props.user.avatarUri}
      />

      <div className="flex flex-col gap-0">
        <Text className="text-xl dark:text-white font-bold font-lacquer">{props.user.displayName}</Text>
        <Text className="text-xs">@{props.user.username}</Text>
      </div>
    </Link>
  );
};

const Podium = (props: { users: Array<LeaderboardUserFragment> }) => {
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
      "text-nowrap font-bold dark:text-white",
      firstPlace && "text-2xl text-shadow-lg text-shadow-amber-400/50",
      secondPlace && "text-xl text-shadow-md text-shadow-amber-400/36",
      thirdPlace && "text-lg text-shadow-sm text-shadow-amber-400/25"
    );

    return (
      <section className="relative" key={user.username}>
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 rounded-lg blur-lg",
            firstPlace && "bg-amber-200/20",
            secondPlace && "bg-amber-200/15",
            thirdPlace && "bg-amber-200/10"
          )}
        />

        <div className="relative flex flex-row items-center gap-6 px-4 py-2 rounded-lg backdrop-blur-lg">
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
      </section>
    );
  });
};

const UserList = (props: { users: Array<LeaderboardUserFragment> }) => {
  if (props.users.length === 0) {
    return null;
  }

  return (
    <>
      <Heading className="mt-8 text-lg font-medium" level={2}>
        The other good (but not exceptional) warriors
      </Heading>

      {props.users.map((user, index) => {
        return (
          <section
            className="flex flex-row items-center gap-3 p-3 border bg-white/5 border-white/10 rounded-lg"
            key={user.username}
          >
            <Text className="min-w-9 text-right font-bold">{index + 4}.</Text>

            <Text className="text-base tabular-nums dark:text-white">{user.reviews.length} reviews</Text>

            <Text>by</Text>

            <UserBox user={user} />
          </section>
        );
      })}
    </>
  );
};
