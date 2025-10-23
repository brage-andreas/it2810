import { useDispatch, useSelector } from "react-redux";
import { IconStarFilled } from "@tabler/icons-react";
import { Fragment } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { toggleFavorite } from "../reducers/favorites-slice.ts";
import { Text, TextLink } from "./catalyst-ui/Text.tsx";
import { Subheading } from "./catalyst-ui/Heading.tsx";
import { FavoriteButton } from "./FavoriteButton.tsx";
import { type Song } from "../../types/client.ts";
import { type RootState } from "../store.ts";
import { cn } from "../utils/cn.ts";

/* eslint-disable perfectionist/sort-objects */
const Colors = {
  None: {
    bg: "bg-zinc-600/10",
    text: "text-zinc-700",
    dimmed: "text-zinc-700/75",
    border: "border-zinc-600/10",
  },
  VeryNegative: {
    bg: "bg-red-500/17",
    text: "text-red-700",
    dimmed: "text-red-700/75",
    border: "border-red-500/10",
  },
  Negative: {
    bg: "bg-red-500/11",
    text: "text-red-700",
    dimmed: "text-red-700/75",
    border: "border-red-500/10",
  },
  MostlyNegative: {
    bg: "bg-red-500/5",
    text: "text-red-700",
    dimmed: "text-red-700/75",
    border: "border-red-500/10",
  },
  Mixed: {
    bg: "bg-yellow-400/10",
    text: "text-yellow-700",
    dimmed: "text-yellow-700/75",
    border: "border-yellow-400/10",
  },
  MostlyPositive: {
    bg: "bg-emerald-500/5",
    text: "text-emerald-700",
    dimmed: "text-emerald-700/75",
    border: "border-emerald-500/10",
  },
  Positive: {
    bg: "bg-emerald-500/11",
    text: "text-emerald-700",
    dimmed: "text-emerald-700/75",
    border: "border-emerald-500/10",
  },
  VeryPositive: {
    bg: "bg-emerald-500/17",
    text: "text-emerald-700",
    dimmed: "text-emerald-700/75",
    border: "border-emerald-500/10",
  },
} as const;
/* eslint-enable perfectionist/sort-objects */

const getColorScheme = (averageRating: null | number, reviewCount: number) => {
  if (averageRating == null || reviewCount <= 1) {
    return Colors.None;
  }

  // Rating is clamped to 1-5 inclusive, so this will yield 0-100%
  const percentage = ((averageRating - 1) / 4) * 100;

  // averageRating >= 4.6
  if (percentage >= 90) {
    return Colors.VeryPositive;
  }

  // averageRating >= 4.2
  if (percentage >= 80) {
    return Colors.Positive;
  }

  // averageRating >= 3.8
  if (percentage >= 70) {
    return Colors.MostlyPositive;
  }

  // averageRating >= 2.6
  if (percentage >= 40) {
    return Colors.Mixed;
  }

  // averageRating >= 2.2
  if (percentage >= 30) {
    return Colors.MostlyNegative;
  }

  // averageRating >= 1.6
  if (percentage >= 15) {
    return Colors.Negative;
  }

  // averageRating < 1.6
  return Colors.VeryNegative;
};

interface SongCardProps {
  fill?: boolean;
  height?: `h-${number}`;
  song: Song;
  width?: `w-${number}`;
}

export const SongCard = ({ fill, height = "h-48", song, width = "w-48" }: SongCardProps) => {
  const w = fill ? "w-full" : width;
  const h = fill ? "h-fit" : height;

  // This is to respect the padding added by the text container (left + right = 4)
  const textContainerWidth = fill
    ? "w-[calc(100%-var(--spacing)*4)]"
    : `w-[calc(var(--spacing)*(${width.slice(2)}-4))]`;

  const dispatch = useDispatch();
  const isFavorite = useSelector((s: RootState) => {
    return s.favorites.ids.includes(song.id);
  });

  const colorScheme = getColorScheme(song.averageRating ?? null, song.reviews.length);

  return (
    <section className="flex flex-col gap-0 w-fit">
      <Link className="relative w-fit" to={`/song/${song.id}`}>
        <img
          alt={`Album cover for ${song.title}`}
          className={cn("aspect-square object-cover rounded-t-md", h, w)}
          src={song.thumbnailUrl}
        />

        <div
          aria-hidden="true"
          className={cn(
            "absolute bottom-0 left-0 bg-gradient-to-t from-black/35 via-black/35 to-transparent h-16 rounded-md",
            w
          )}
        />
        <div className={cn("absolute bottom-2 left-2 flex flex-col overflow-hidden", textContainerWidth)}>
          <Subheading className="text-white text-lg max-w-full truncate drop-shadow-lg" level={3} title={song.title}>
            {song.title}
          </Subheading>
          <Text className="max-w-full truncate drop-shadow-md text-zinc-300">
            {song.artists.map((artist, index) => {
              const isLast = index === song.artists.length - 1;

              /* TODO: replace link with artist page url */
              const artistUrl = "#";

              return (
                <Fragment key={artist.id}>
                  <TextLink
                    className="truncate drop-shadow-md decoration-white/0 text-zinc-300 data-hover:decoration-white data-hover:text-white"
                    href={artistUrl}
                    title={artist.name}
                  >
                    {artist.name}
                  </TextLink>
                  {!isLast && ", "}
                </Fragment>
              );
            })}
          </Text>
        </div>
      </Link>

      <div
        className={cn(
          "flex border-b border-x rounded-b-md justify-between items-center px-2 py-1 gap-2",
          colorScheme.bg,
          colorScheme.border
        )}
        data-testid="song-card-bottom-section"
      >
        <section className="flex flex-row gap-2 items-center">
          <IconStarFilled
            aria-label="star"
            className={cn("drop-shadow", song.averageRating == null ? "text-amber-700/25" : "text-amber-400")}
            size="1.2em"
          />
          <Text className={colorScheme.text}>
            {song.averageRating == null ? "No rating" : song.averageRating.toFixed(1)}
          </Text>
          {song.reviews.length > 0 && (
            <Text className={colorScheme.dimmed}>
              ({song.reviews.length} review{song.reviews.length === 1 ? "" : "s"})
            </Text>
          )}
        </section>

        <FavoriteButton
          className="drop-shadow-md"
          isFavorite={isFavorite}
          toggle={() => {
            dispatch(toggleFavorite(song.id));
          }}
        />
      </div>
    </section>
  );
};
