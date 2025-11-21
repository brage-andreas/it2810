import { IconStarFilled } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { type SongFragment } from "../types/client-graphql-types.ts";
import { getReviewColorScheme } from "../utils/review-colors.ts";
import { useSession } from "../session/use-session.ts";
import { Subheading } from "./catalyst-ui/Heading.tsx";
import { FavoriteButton } from "./FavoriteButton.tsx";
import { useFavorite } from "../state/hooks.ts";
import { Text } from "./catalyst-ui/Text.tsx";
import { cn } from "../utils/cn.ts";

interface SongCardProps {
  className?: string;
  song: SongFragment;
}

export const SongCard = ({ className, song }: SongCardProps) => {
  const favorite = useFavorite(song.id);
  const session = useSession();

  const colorScheme = getReviewColorScheme(song.averageRating ?? null, song.reviewCount);

  return (
    <section
      className={cn("flex flex-col gap-0 w-full bg-white/5 border border-white/10 rounded-lg", className)}
      data-testid="song-card"
      role="listitem"
    >
      <Link className="relative" draggable={false} to={`/song/${song.id}`}>
        <img
          alt={`Album cover for ${song.title}`}
          className="w-full aspect-square object-cover rounded-t-lg pointer-events-none select-none"
          src={song.imageUrl}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 rounded-t-sm bg-linear-to-t from-black/75 via-black/45 to-transparent"
        />
        <div className="absolute inset-x-2 bottom-2 flex flex-col gap-0 overflow-hidden">
          <Subheading
            className="text-white text-lg/5 truncate drop-shadow-lg"
            data-testid="song-card-title"
            level={3}
            title={song.title}
          >
            {song.title}
          </Subheading>

          <Text className="dark:text-zinc-300 drop-shadow-md truncate">
            {song.artists.map((artist, index) => {
              const isLast = index === song.artists.length - 1;

              return `${artist.name}${isLast ? "" : ", "}`;
            })}
          </Text>
        </div>
      </Link>

      <div
        className={cn("flex rounded-b-lg justify-between items-center px-2 py-1 gap-2", colorScheme.bg)}
        data-testid="song-card-bottom-section"
      >
        <section className="flex flex-row gap-2 items-center">
          <IconStarFilled
            aria-label="star"
            className={cn("drop-shadow", song.averageRating == null ? "text-amber-600/50" : "text-amber-400")}
            size="1.2em"
          />
          <div className="flex flex-row gap-2 items-baseline">
            <Text className={colorScheme.text}>
              {song.averageRating == null ? "No rating" : song.averageRating.toFixed(1)}
            </Text>

            {song.reviewCount > 0 && (
              <Text className={cn("text-xs text-nowrap", colorScheme.dimmed)}>
                ({song.reviewCount}
                <span className="max-[400px]:hidden"> review{song.reviewCount === 1 ? "" : "s"}</span>)
              </Text>
            )}
          </div>
        </section>

        {session.status === "authenticated" && (
          <FavoriteButton
            className="drop-shadow-md"
            isFavorite={favorite.isFavorite}
            // eslint-disable-next-line @typescript-eslint/no-misused-promises
            onClick={favorite.toggle}
          />
        )}
      </div>
    </section>
  );
};

interface SongCardSkeletonProps {
  className?: string;
}

export const SongCardSkeleton = ({ className }: SongCardSkeletonProps) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-0 w-full bg-white/5 border border-white/10 rounded-lg backdrop-blur-md",
        className
      )}
      data-testid="song-card-skeleton"
    >
      <div className="relative">
        <div className="aspect-square object-cover rounded-t-lg transition-all animate-pulse bg-[rgba(255,255,255,0.1)]" />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 rounded-t-sm bg-linear-to-t from-black/75 via-black/45 to-transparent"
        />

        <div className="absolute inset-x-2 bottom-2 flex flex-col gap-2 overflow-hidden">
          <span className="text-white text-lg/5 max-w-full drop-shadow-lg w-24 h-4.5 bg-gray-500 animate-pulse rounded" />
          <span className="max-w-full w-18 h-3.5 drop-shadow-md bg-gray-500 animate-pulse rounded mb-1" />
        </div>
      </div>

      <div className="flex justify-between items-center px-2 py-2 gap-2 h-full" data-testid="song-card-bottom-section">
        <div className="flex flex-row gap-2 items-center w-full">
          <div className="flex flex-row gap-2 items-baseline w-full">
            <span className="bg-gray-500 w-[1.2em] h-[1.2em] animate-pulse rounded" />
            <span className="bg-gray-500 w-[50%] h-[1.2em] animate-pulse rounded" />
          </div>
        </div>
        <span className="bg-gray-500 p-2 animate-pulse rounded-full" />
      </div>
    </div>
  );
};
