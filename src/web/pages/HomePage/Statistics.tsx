import { IconArrowRight } from "@tabler/icons-react";
import { useQuery } from "urql";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { Badge } from "../../components/catalyst-ui/Badge.tsx";
import { Link } from "../../components/catalyst-ui/Link.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { formatCount } from "../../utils/format-number.ts";
import { useSession } from "../../session/use-session.ts";
import { ErrorCard } from "../../components/Error.tsx";
import { queries } from "../../client/queries.ts";
import { cn } from "../../utils/cn.ts";

interface Props {
  username?: string;
}

export const Statistics = ({ username }: Props) => {
  const session = useSession();

  const [{ data, error, fetching }] = useQuery(queries.statistics(username ?? session.user?.username));

  const globalStats = data?.statistics.global;
  const userStats = data?.statistics.user;

  const loggedIn = session.status === "authenticated";

  const userIsCurrentUser = username == null || username === session.user?.username;

  if (error) {
    return <ErrorCard error={error} />;
  }

  return (
    <article className="flex flex-wrap gap-4">
      {fetching ? (
        <>
          <StatSkeletonCard />
          <StatSkeletonCard />
          <StatSkeletonCard />
        </>
      ) : (
        globalStats && (
          <>
            <StatCard
              communityStats={{
                description: "Total reviews written",
                label: "Reviews written",
                value: globalStats.reviewCount,
              }}
              loggedIn={loggedIn}
              to={`/user/${session.user?.username}?tab=reviews`}
              userIsCurrentUser={userIsCurrentUser}
              userStats={{
                description: userIsCurrentUser ? "Reviews you've written" : `Reviews ${username} has written`,
                label: "Reviews written",
                value: userStats?.reviewCount ?? 0,
              }}
            />
            <StatCard
              communityStats={{
                description: "Songs favorited by users",
                label: "Favorites",
                value: globalStats.favoriteCount,
              }}
              loggedIn={loggedIn}
              to="/songs?favorites=true"
              userIsCurrentUser={userIsCurrentUser}
              userStats={{
                description: userIsCurrentUser ? "Songs you've favorited" : `Songs ${username} has favorited`,
                label: "Favorites",
                value: userStats?.favoriteCount ?? 0,
              }}
            />

            <StatCard
              communityStats={{
                description: "Songs in the catalog",
                label: "Songs added",
                value: globalStats.songCount,
              }}
              loggedIn={loggedIn}
              to={`/user/${session.user?.username}?tab=songs`}
              userIsCurrentUser={userIsCurrentUser}
              userStats={{
                description: userIsCurrentUser ? "Songs you've added" : `Songs ${username} has added`,
                label: "Songs added",
                value: userStats?.songCount ?? 0,
              }}
            />
          </>
        )
      )}
    </article>
  );
};

export interface StatCardProps {
  className?: string;
  communityStats: Stats;
  loggedIn?: boolean;
  to: string;
  userIsCurrentUser: boolean;
  userStats: Stats;
}

interface Stats {
  description: string;
  label: string;
  value: number;
}

export const StatSkeletonCard = () => {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 flex flex-col gap-2 justify-between backdrop-blur-md min-w-64 flex-1 basis-64">
      <div className="h-5 w-32 bg-gray-500 rounded animate-pulse" />

      <div className="h-9 w-18 bg-gray-500 rounded animate-pulse" />
      <div className="h-4 w-32 bg-gray-500 rounded animate-pulse" />
      <div className="mt-2.5 h-4 w-36 bg-gray-500 rounded animate-pulse" />
    </div>
  );
};

export const StatCard = ({ className, communityStats, loggedIn, to, userIsCurrentUser, userStats }: StatCardProps) => {
  const link = loggedIn ? to : "/sign-in";

  const label = loggedIn ? userStats.label : communityStats.label;

  const value = loggedIn ? userStats.value : communityStats.value;
  const description = loggedIn ? userStats.description : communityStats.description;

  const sharedClasses = cn(
    "group rounded-2xl border border-white/10 bg-white/5 p-4 flex flex-col gap-2 justify-between backdrop-blur-md min-w-64 flex-1 basis-64",
    className
  );

  if (userIsCurrentUser || !loggedIn) {
    return (
      <Link className={cn(sharedClasses, "transition-colors hover:border-white/60 hover:bg-white/10")} to={link}>
        <StatCardContent
          description={description}
          label={label}
          loggedIn={loggedIn}
          showLink
          totalValue={communityStats.value}
          value={value}
        />
      </Link>
    );
  }

  return (
    <section className={sharedClasses}>
      <StatCardContent
        description={description}
        label={label}
        loggedIn={loggedIn}
        totalValue={communityStats.value}
        value={value}
      />
    </section>
  );
};

interface StatCardContentProps {
  description: string;
  label: string;
  loggedIn?: boolean;
  showLink?: boolean;
  totalValue: number;
  value: number;
}

const StatCardContent = ({ description, label, loggedIn, showLink, totalValue, value }: StatCardContentProps) => {
  const linkText = loggedIn ? "View" : "Sign in to view your stats";

  const formattedValue = formatCount(value);

  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <Heading className="text-xs uppercase tracking-widest dark:text-zinc-400">{label}</Heading>

        {loggedIn && <Badge title={totalValue.toString()}>{formatCount(totalValue)} total</Badge>}
      </div>

      <Text className="text-3xl font-bold leading-tight w-fit" title={value.toString()}>
        {formattedValue}
      </Text>

      <Text className="text-xs text-zinc-400">{description}</Text>
      {showLink && (
        <div className="mt-1 flex items-center gap-1 text-xs text-zinc-300">
          <Text className="dark:text-zinc-300">{linkText}</Text>
          <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      )}
    </>
  );
};
