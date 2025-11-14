import { useDraggable } from "react-use-draggable-scroll";
import { useQuery } from "urql";
import { useRef } from "react";
import { SongCardSkeleton } from "../components/SongCardSkeleton";
import { Heading } from "../components/catalyst-ui/Heading";
import { type SongFragment } from "../../types/client";
import { Link } from "../components/catalyst-ui/Link";
import { Text } from "../components/catalyst-ui/Text";
import { Hero } from "../components/LandingPageHero";
import { getRandomTagline } from "../utils/tagline";
import { SongCard } from "../components/SongCard";
import { queries } from "../client/queries";
import { cn } from "../utils/cn";

interface CarouselSectionProps {
  fetching: boolean;
  link: string;
  songs: Array<SongFragment>;
  title: string;
}

function HomePage() {
  const [{ data: popularSongs, fetching: popularFetching }] = useQuery(
    queries.songs(
      {
        orderBy: "popularity",
        orderDirection: "desc",
      },
      { after: null, first: 5 }
    )
  );

  const [{ data: newlyReleasedSongs, fetching: newlyReleasedFetching }] = useQuery(
    queries.songs(
      {
        orderBy: "releasedAt",
        orderDirection: "desc",
      },
      { after: null, first: 5 }
    )
  );

  const [{ data: newlyAddedSongs, fetching: newlyAddedFetching }] = useQuery(
    queries.songs(
      {
        orderBy: "createdAt",
        orderDirection: "desc",
      },
      { after: null, first: 5 }
    )
  );

  const [{ data: mostReviewedSongs, fetching: mostReviewedFetching }] = useQuery(
    queries.songs(
      {
        orderBy: "reviewCount",
        orderDirection: "desc",
      },
      { after: null, first: 5 }
    )
  );

  const tagline = getRandomTagline();

  return (
    <div className="flex flex-col gap-8">
      <section>
        <Hero />
        <Text suppressHydrationWarning>{tagline}</Text>
      </section>

      <section className="flex flex-col gap-12">
        <CarouselSection
          fetching={popularFetching}
          link="/songs?orderBy=popularity"
          songs={popularSongs?.songs.nodes ?? []}
          title="Popular"
        />
        <CarouselSection
          fetching={mostReviewedFetching}
          link="/songs?orderBy=reviewCount"
          songs={mostReviewedSongs?.songs.nodes ?? []}
          title="Most reviewed"
        />
        <CarouselSection
          fetching={newlyAddedFetching}
          link="/songs?orderBy=createdAt"
          songs={newlyAddedSongs?.songs.nodes ?? []}
          title="Newly added"
        />
        <CarouselSection
          fetching={newlyReleasedFetching}
          link="/songs?orderBy=releasedAt"
          songs={newlyReleasedSongs?.songs.nodes ?? []}
          title="Newly released"
        />
      </section>
    </div>
  );
}

const CarouselSection = ({ fetching, link, songs, title }: CarouselSectionProps) => {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <Heading className="dark:text-white text-2xl font-black uppercase dark:text-zinc-400 font-inconsolata">
          {title}
        </Heading>
        <Link aria-label={`See more ${title.toLowerCase()} songs`} className="dark:text-white" to={link}>
          See more
        </Link>
      </div>
      <Carousel fetching={fetching} songs={songs} />
    </section>
  );
};

interface CarouselProps {
  fetching: boolean;
  songs: Array<SongFragment>;
}

const Carousel = ({ fetching, songs }: CarouselProps) => {
  const ref = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;

  const { events } = useDraggable(ref, { applyRubberBandEffect: true });

  return (
    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
      <div
        className={cn("overflow-x-auto select-none flex flex-row gap-8 no-scrollbar")}
        ref={ref}
        {...events}
        role="list"
      >
        {fetching ? (
          <SongCarouselSkeleton />
        ) : (
          songs.map((song) => {
            return <SongCard height="h-64" key={song.id} song={song} width="w-64" />;
          })
        )}
      </div>
    </div>
  );
};

const SongCarouselSkeleton = () => {
  return Array.from({ length: 5 }).map((_, i) => {
    return <SongCardSkeleton height="h-64" key={i} width="w-64" />;
  });
};

export default HomePage;
