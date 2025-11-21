import { IconCalendarEventFilled, IconMusic, IconStarFilled } from "@tabler/icons-react";
import { Button } from "@headlessui/react";
import { Link } from "react-router-dom";
import { enGB } from "date-fns/locale";
import { format } from "date-fns";
import { getSongPopularityLabel } from "../../utils/song-popularity-labels.ts";
import { type SessionContextValue } from "../../session/SessionContext.tsx";
import { type SongFragment } from "../../types/client-graphql-types.ts";
import { type ReviewColorScheme } from "../../utils/review-colors.ts";
import { FavoriteButton } from "../../components/FavoriteButton.tsx";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { Badge } from "../../components/catalyst-ui/Badge.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { type Favorite } from "../../state/hooks.ts";
import AudioPlayer from "./AudioPlayer.tsx";
import { cn } from "../../utils/cn.ts";

export const SongBoxSkeleton = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "flex sm:flex-row flex-col p-3 gap-4 sm:gap-6 rounded-2xl border border-zinc-700 md:h-[296px] h-[610px] animate-pulse dark:bg-white/10",
        className
      )}
    />
  );
};

export function SongBox(props: {
  className?: string;
  colors: ReviewColorScheme;
  favorite: Favorite;
  session: SessionContextValue;
  song: SongFragment;
}) {
  const { className, colors, favorite, session, song } = props;

  const released = format(song.releasedAt, "MMMM do yyyy", { locale: enGB });
  const popularityLabel = getSongPopularityLabel(song.popularity);

  return (
    <article className={cn("flex sm:flex-row flex-col p-3 gap-4 sm:gap-6 rounded-2xl", className)}>
      <img
        alt={`Album cover for ${song.title}`}
        className={cn("aspect-square object-cover rounded-md size-68")}
        src={song.imageUrl}
      />

      <div className="flex flex-col gap-3">
        <Heading className="text-2xl line-clamp-2">{song.title}</Heading>

        <div className="flex flex-row gap-2 items-center max-sm:py-1.5 max-sm:overflow-x-scroll sm:flex-wrap">
          <Badge aria-label="Type" className="w-fit shrink-0">
            <IconMusic className="text-zinc-400" size={14} />
            Song
          </Badge>

          <Badge aria-label="Release date" className="w-fit shrink-0">
            <IconCalendarEventFilled className="text-zinc-400" size={16} />
            {released}
          </Badge>

          {Boolean(popularityLabel) && (
            <Badge aria-label="Popularity" className="w-fit shrink-0">
              {popularityLabel}
            </Badge>
          )}
        </div>

        <div aria-label="Artists" className="flex flex-row max-sm:py-1.5 sm:flex-wrap gap-3 max-sm:overflow-x-scroll">
          {song.artists.map((artist) => {
            return (
              <Link
                className="group flex flex-row gap-2 items-center shrink-0"
                key={artist.id}
                to={`/artist/${artist.id}`}
              >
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
          <Button
            className="group flex flex-row w-fit p-1.5 -m-1.5 items-center gap-2 hover:cursor-pointer"
            // eslint-disable-next-line @typescript-eslint/no-misused-promises
            onClick={favorite.toggle}
          >
            <FavoriteButton className="p-0" isFavorite={favorite.isFavorite} size={16} span />
            <Text className="group-hover:text-white">
              {favorite.isFavorite ? "Remove from favorites" : "Add to favorites"}
            </Text>
          </Button>
        )}

        {song.previewUrl && <AudioPlayer className="mt-auto" src={song.previewUrl} />}
      </div>
    </article>
  );
}
