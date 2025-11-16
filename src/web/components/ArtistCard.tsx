import { Link } from "react-router-dom";
import { type ArtistFragment } from "../types/client-graphql-types.ts";
import { getPopularityColorScheme } from "../utils/artist-colors.ts";
import { Subheading } from "./catalyst-ui/Heading.tsx";
import { Text } from "./catalyst-ui/Text.tsx";
import { cn } from "../utils/cn.ts";

interface ArtistCardProps {
  artist: ArtistFragment;
  className?: string;
}

export const ArtistCard = ({ artist, className }: ArtistCardProps) => {
  const colorScheme = getPopularityColorScheme(artist.popularity);

  return (
    <section className={cn("flex flex-col gap-0 w-full bg-white/5 border border-white/10 rounded-lg", className)}>
      <Link className="relative" to={`/artist/${artist.id}`}>
        <img
          alt={`Artist picture for ${artist.id}`}
          className="w-full aspect-square object-cover rounded-t-lg"
          src={artist.imageUrl}
        />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 rounded-t-sm bg-linear-to-t from-black/75 via-black/45 to-transparent"
        />
        <div className="absolute inset-x-2 bottom-2 flex flex-col gap-0">
          <Subheading className="text-white text-xl/7 truncate drop-shadow-lg" level={3} title={artist.name}>
            {artist.name}
          </Subheading>
        </div>
      </Link>

      <div
        className={cn("flex rounded-b-lg justify-between items-center px-2 py-1 gap-2", colorScheme.bg)}
        data-testid="artist-card-bottom-section"
      >
        <Text className={cn("truncate", colorScheme.text)}>{colorScheme.label} </Text>
      </div>
    </section>
  );
};
