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
    <article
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
        <section className="absolute inset-x-2 bottom-2 flex flex-col gap-0 overflow-hidden">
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
        </section>
      </Link>

      <div
        className={cn("flex rounded-b-lg justify-between items-center px-2 py-1 gap-2", colorScheme.bg)}
        data-testid="song-card-bottom-section"
      >
        <div className="flex flex-row gap-2 items-center">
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
        </div>

        {session.status === "authenticated" && (
          <FavoriteButton
            className="drop-shadow-md"
            isFavorite={favorite.isFavorite}
            // eslint-disable-next-line @typescript-eslint/no-misused-promises
            onClick={favorite.toggle}
          />
        )}
      </div>
    </article>
  );
};
