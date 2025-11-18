import { IconCategory2, IconMicrophone2, IconMusic, IconStar, IconStarFilled } from "@tabler/icons-react";
import { type ReviewColorScheme } from "../../utils/review-colors.ts";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { type Artist } from "../../types/client-graphql-types.ts";
import { Badge } from "../../components/catalyst-ui/Badge.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { capitalize } from "../../utils/capitalize.ts";
import { cn } from "../../utils/cn.ts";

const GENRE_DISPLAY_LIMIT = 5;

export function ArtistBox(props: { artist: Artist; className?: string; colors: ReviewColorScheme }) {
  const { artist, className, colors } = props;

  const genres = artist.genres.length > 0 ? artist.genres : ["No genres available"];

  return (
    <section
      className={cn(
        "flex flex-col sm:flex-row gap-4 sm:gap-6 rounded-2xl p-3",
        "bg-white/5 border border-white/10",
        className
      )}
    >
      <img
        alt={`Image of ${artist.name}`}
        className={cn("aspect-square object-cover rounded-md size-48")}
        src={artist.imageUrl}
      />

      <div className="flex flex-col gap-2">
        <Heading className="text-2xl" level={1}>
          {artist.name}
        </Heading>

        <div className="flex flex-row items-center gap-2">
          <Badge aria-label="Type" className="w-fit">
            <IconMicrophone2 className="text-zinc-400" size={14} /> Artist
          </Badge>
          {genres.slice(0, GENRE_DISPLAY_LIMIT).map((genre, index) => {
            return (
              <Badge aria-label="Artist genre" key={`${genre}-${index}`}>
                <IconCategory2 className="text-zinc-400" size={14} />
                {capitalize(genre)}
              </Badge>
            );
          })}
          {genres.length > GENRE_DISPLAY_LIMIT && <Badge>+{genres.length - GENRE_DISPLAY_LIMIT} more</Badge>}
        </div>

        <div className="flex flex-row items-center gap-2">
          <IconMusic className="text-zinc-400" size={16} />
          <Text>
            {artist.songCount} song{artist.songCount === 1 ? "" : "s"} cataloged
          </Text>
        </div>
        <div className="flex flex-row items-center gap-2">
          {artist.averageRating ? (
            <>
              <IconStarFilled className="text-amber-400" size={16} />
              <Text className={colors.dimmed}>
                <span className={colors.text}>{artist.averageRating.toFixed(1)}</span> of 5 stars
              </Text>
            </>
          ) : (
            <>
              <IconStar className="text-zinc-400" size={16} />
              <Text>No reviews yet</Text>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
