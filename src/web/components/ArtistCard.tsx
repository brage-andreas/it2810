import { Link } from "react-router-dom";
import { getPopularityColorScheme } from "../utils/artist-colors.ts";
import { type ArtistFragment } from "../../types/client.ts";
import { Subheading } from "./catalyst-ui/Heading.tsx";
import { Text } from "./catalyst-ui/Text.tsx";
import { cn } from "../utils/cn.ts";

interface ArtistCardProps {
  artist: ArtistFragment;
  fill?: boolean;
  height?: `h-${number}`;
  width?: `w-${number}`;
}

export const ArtistCard = ({ artist, fill, height = "h-48", width = "w-48" }: ArtistCardProps) => {
  const w = fill ? "w-full" : width;
  const h = fill ? "h-fit" : height;

  // This is to respect the padding added by the text container (left + right = 4)
  const textContainerWidth = fill
    ? "w-[calc(100%-var(--spacing)*4)]"
    : `w-[calc(var(--spacing)*(${width.slice(2)}-4))]`;

  const colorScheme = getPopularityColorScheme(artist.popularity);

  return (
    <section className="flex flex-col gap-0 w-fit bg-white/5 border border-white/10 rounded-lg">
      <Link className="relative w-fit" to={`/artist/${artist.id}`}>
        <img
          alt={`Artist picture for ${artist.id}`}
          className={cn("aspect-square object-cover rounded-t-lg", h, w)}
          src={artist.imageUrl}
        />

        <div
          aria-hidden="true"
          className={cn(
            "absolute bottom-0 left-0 bg-gradient-to-t from-black/75 via-black/45 to-transparent h-20 rounded-t-sm",
            w
          )}
        />
        <div className={cn("absolute bottom-2 left-2 flex flex-col gap-0 overflow-hidden", textContainerWidth)}>
          <Subheading className="text-white text-lg/5 max-w-full truncate drop-shadow-lg" level={3} title={artist.name}>
            {artist.name}
          </Subheading>
        </div>
      </Link>

      <div
        className={cn("flex rounded-b-lg justify-between items-center px-2 py-1 gap-2", colorScheme.bg)}
        data-testid="song-card-bottom-section"
      >
        <section className="flex flex-row gap-2 items-center">
          <Text className={colorScheme.text}>{colorScheme.label}</Text>
        </section>
      </div>
    </section>
  );
};
