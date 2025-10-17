import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toggleFavorite } from "../reducers/favorites-slice.ts";
import { Text, TextLink } from "./catalyst-ui/Text.tsx";
import { Subheading } from "./catalyst-ui/Heading.tsx";
import { FavoriteButton } from "./FavoriteButton.tsx";
import { type Song } from "../../types/client.ts";
import { Badge } from "./catalyst-ui/Badge.tsx";
import { type RootState } from "../store.ts";
import { cn } from "../utils/cn.ts";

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

  return (
    <Link className="w-fit" to={`/song/${song.id}`}>
      <section className="relative w-fit">
        <FavoriteButton
          className="absolute top-2 right-2"
          isFavorite={isFavorite}
          toggle={() => {
            dispatch(toggleFavorite(song.id));
          }}
        />
        <img
          alt={`Album cover for ${song.title}`}
          className={cn("aspect-square object-cover rounded-md", h, w)}
          src={song.thumbnailUrl}
        />
        <div className={cn("absolute top-2 left-2 flex flex-col overflow-hidden")}>
          <div className="flex bg-white w-fit rounded-md">
            <Badge className="w-fit" color="amber">
              ⭐ {song.averageRating == null ? "No rating" : song.averageRating.toFixed(1)}
            </Badge>
          </div>
        </div>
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
                <>
                  <TextLink
                    className="truncate drop-shadow-md decoration-white/0 text-zinc-300 data-hover:decoration-white data-hover:text-white"
                    href={artistUrl}
                    key={artist.id}
                    title={artist.name}
                  >
                    {artist.name}
                  </TextLink>
                  {!isLast && ", "}
                </>
              );
            })}
          </Text>
        </div>
      </section>
    </Link>
  );
};
