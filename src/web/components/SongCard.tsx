import { useDispatch, useSelector } from "react-redux";
import { IconStarFilled } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import Tilt from "react-parallax-tilt";
import { getReviewColorScheme } from "../utils/review-colors.ts";
import { toggleFavorite } from "../reducers/favorites-slice.ts";
import { type SongFragment } from "../../types/client.ts";
import { Subheading } from "./catalyst-ui/Heading.tsx";
import { FavoriteButton } from "./FavoriteButton.tsx";
import { Text } from "./catalyst-ui/Text.tsx";
import { type RootState } from "../store.ts";
import { cn } from "../utils/cn.ts";

interface SongCardProps {
  fill?: boolean;
  height?: `h-${number}`;
  song: SongFragment;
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

  const colorScheme = getReviewColorScheme(song.averageRating ?? null, song.reviews.length);

  return (
    <section className="flex flex-col gap-0 w-fit bg-white/5 border border-white/10 rounded-lg">
      <Tilt scale={1.02} tiltMaxAngleX={5} tiltMaxAngleY={5} tiltReverse>
        <Link className="relative w-fit" to={`/song/${song.id}`}>
          <img
            alt={`Album cover for ${song.title}`}
            className={cn("aspect-square object-cover rounded-t-lg transition-all hover:rounded-b-lg", h, w)}
            src={song.thumbnailUrl}
          />

          <div
            aria-hidden="true"
            className={cn(
              "absolute bottom-0 left-0 bg-gradient-to-t from-black/35 via-black/35 to-transparent h-16 rounded-t-sm",
              w
            )}
          />
          <div className={cn("absolute bottom-2 left-2 flex flex-col gap-0 overflow-hidden", textContainerWidth)}>
            <Subheading
              className="text-white text-lg/5 max-w-full truncate drop-shadow-lg"
              level={3}
              title={song.title}
            >
              {song.title}
            </Subheading>
            <Text className="max-w-full truncate drop-shadow-md dark:text-zinc-400">
              {song.artists.map((artist, index) => {
                const isLast = index === song.artists.length - 1;

                return `${artist.name}${isLast ? "" : ", "}`;
              })}
            </Text>
          </div>
        </Link>
      </Tilt>

      <div
        className={cn("flex rounded-b-lg justify-between items-center px-2 py-1 gap-2", colorScheme.bg)}
        data-testid="song-card-bottom-section"
      >
        <section className="flex flex-row gap-2 items-center">
          <IconStarFilled
            aria-label="star"
            className={cn("drop-shadow", song.averageRating == null ? "text-amber-700/25" : "text-amber-400")}
            size="1.2em"
          />
          <div className="flex flex-row gap-2 items-baseline">
            <Text className={colorScheme.text}>
              {song.averageRating == null ? "No rating" : song.averageRating.toFixed(1)}
            </Text>
            {song.reviews.length > 0 && (
              <Text className={cn("text-xs", colorScheme.dimmed)}>
                ({song.reviews.length} review{song.reviews.length === 1 ? "" : "s"})
              </Text>
            )}
          </div>
        </section>

        <FavoriteButton
          className="drop-shadow-md"
          isFavorite={isFavorite}
          onClick={() => {
            dispatch(toggleFavorite(song.id));
          }}
        />
      </div>
    </section>
  );
};
