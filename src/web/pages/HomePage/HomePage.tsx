import { useDraggable } from "react-use-draggable-scroll";
import { type ReactNode, useRef } from "react";
import { useQuery } from "urql";
import { SongCard, SongCardSkeleton } from "../../components/SongCard.tsx";
import { type SongFragment } from "../../types/client-graphql-types.ts";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { Link } from "../../components/catalyst-ui/Link.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { HeroTitle } from "../../components/HeroTitle.tsx";
import { getRandomTagline } from "../../utils/tagline.ts";
import { queries } from "../../client/queries.ts";
import { cn } from "../../utils/cn.ts";

interface CarouselSectionProps {
  fallback: ReactNode;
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
        <HeroTitle />
        <Text suppressHydrationWarning>{tagline}</Text>
      </section>

      <div className="flex flex-col gap-12">
        <CarouselSection
          fallback={<NoSongsFallback text="Maybe your masterpiece will be the first?" title="No popular songs yet." />}
          fetching={popularFetching}
          link="/songs?orderBy=popularity"
          songs={popularSongs?.songs.nodes ?? []}
          title="Popular"
        />
        <CarouselSection
          fallback={<NoSongsFallback text="Be the first to judge. Harshly, preferably." title="No reviews yet." />}
          fetching={mostReviewedFetching}
          link="/songs?orderBy=reviewCount"
          songs={mostReviewedSongs?.songs.nodes ?? []}
          title="Most reviewed"
        />
        <CarouselSection
          fallback={<NoSongsFallback text="Someone should add a banger. Just saying." title="Nothing new here." />}
          fetching={newlyAddedFetching}
          link="/songs?orderBy=createdAt"
          songs={newlyAddedSongs?.songs.nodes ?? []}
          title="Newly added"
        />
        <CarouselSection
          fallback={<NoSongsFallback text="The music industry is sleeping on you." title="No fresh releases." />}
          fetching={newlyReleasedFetching}
          link="/songs?orderBy=releasedAt"
          songs={newlyReleasedSongs?.songs.nodes ?? []}
          title="Newly released"
        />
      </div>
    </div>
  );
}

const CarouselSection = ({ fallback, fetching, link, songs, title }: CarouselSectionProps) => {
  const noSongs = songs.length === 0 && !fetching;

  return (
    <section className={cn("flex flex-col", noSongs ? "gap-2" : "gap-4")}>
      <div className="flex items-center justify-between">
        <Heading className="dark:text-zinc-400 text-2xl font-black uppercase font-inconsolata">{title}</Heading>
        <Link aria-label={`See more ${title.toLowerCase()} songs`} className="dark:text-white" to={link}>
          See more
        </Link>
      </div>

      {noSongs ? fallback : <Carousel fetching={fetching} songs={songs} />}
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
    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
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
            return <SongCard className="flex-none w-64" key={song.id} song={song} />;
          })
        )}
      </div>
    </div>
  );
};

const SongCarouselSkeleton = () => {
  return Array.from({ length: 5 }).map((_, i) => {
    return <SongCardSkeleton className="flex-none w-64" key={i} />;
  });
};

interface NoSongsFallbackProps {
  text: string;
  title: string;
}

const NoSongsFallback = ({ text, title }: NoSongsFallbackProps) => {
  return (
    <div className="flex flex-col gap-1">
      <Text>{title}</Text>
      <Text className="text-xs">{text}</Text>
    </div>
  );
};

export default HomePage;
