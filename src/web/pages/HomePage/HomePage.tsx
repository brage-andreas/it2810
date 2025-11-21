import { useDraggable } from "react-use-draggable-scroll";
import { IconArrowRight } from "@tabler/icons-react";
import { type CombinedError, useQuery } from "urql";
import { type ReactNode, useRef } from "react";
import { ImageCardSkeleton } from "../../components/ImageCardSkeleton.tsx";
import { type SongFragment } from "../../types/client-graphql-types.ts";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { Link } from "../../components/catalyst-ui/Link.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { HeroTitle } from "../../components/HeroTitle.tsx";
import { useSession } from "../../session/use-session.ts";
import { getRandomTagline } from "../../utils/tagline.ts";
import { SongCard } from "../../components/SongCard.tsx";
import { ErrorCard } from "../../components/Error.tsx";
import { queries } from "../../client/queries.ts";
import { Statistics } from "./Statistics.tsx";
import { cn } from "../../utils/cn.ts";

interface CarouselSectionProps {
  error: CombinedError | undefined;
  fallback: ReactNode;
  fetching: boolean;
  link: string;
  songs: Array<SongFragment>;
  title: string;
}

function HomePage() {
  const tagline = getRandomTagline();
  const session = useSession();

  return (
    <div className="flex flex-col gap-8">
      <section>
        <HeroTitle />
        <Text suppressHydrationWarning>{tagline}</Text>
      </section>

      <section className="flex flex-col gap-4">
        {session.status === "authenticated" ? (
          <SectionHeading>Your statistics</SectionHeading>
        ) : (
          <SectionHeading>Global statistics</SectionHeading>
        )}
        <Statistics />
      </section>

      <Carousels />
    </div>
  );
}

const Carousels = () => {
  const [{ data: popularSongs, error: popularError, fetching: popularFetching }] = useQuery(
    queries.songs(
      {
        orderBy: "popularity",
        orderDirection: "desc",
      },
      { after: null, first: 8 }
    )
  );

  const [{ data: newlyReleasedSongs, error: newlyReleasedError, fetching: newlyReleasedFetching }] = useQuery(
    queries.songs(
      {
        orderBy: "releasedAt",
        orderDirection: "desc",
      },
      { after: null, first: 8 }
    )
  );

  const [{ data: newlyAddedSongs, error: newlyAddedError, fetching: newlyAddedFetching }] = useQuery(
    queries.songs(
      {
        orderBy: "createdAt",
        orderDirection: "desc",
      },
      { after: null, first: 8 }
    )
  );

  const [{ data: mostReviewedSongs, error: mostReviewedError, fetching: mostReviewedFetching }] = useQuery(
    queries.songs(
      {
        orderBy: "reviewCount",
        orderDirection: "desc",
      },
      { after: null, first: 8 }
    )
  );

  return (
    <div className="flex flex-col gap-12">
      <CarouselSection
        error={popularError}
        fallback={<NoSongsFallback text="Maybe your masterpiece will be the first?" title="No popular songs yet." />}
        fetching={popularFetching}
        link="/songs?orderBy=popularity"
        songs={popularSongs?.songs.nodes ?? []}
        title="Popular"
      />
      <CarouselSection
        error={mostReviewedError}
        fallback={<NoSongsFallback text="Be the first to judge. Harshly, preferably." title="No reviews yet." />}
        fetching={mostReviewedFetching}
        link="/songs?orderBy=reviewCount"
        songs={mostReviewedSongs?.songs.nodes ?? []}
        title="Most reviewed"
      />
      <CarouselSection
        error={newlyAddedError}
        fallback={<NoSongsFallback text="Someone should add a banger. Just saying." title="Nothing new here." />}
        fetching={newlyAddedFetching}
        link="/songs?orderBy=createdAt"
        songs={newlyAddedSongs?.songs.nodes ?? []}
        title="Newly added"
      />
      <CarouselSection
        error={newlyReleasedError}
        fallback={<NoSongsFallback text="The music industry is sleeping on you." title="No fresh releases." />}
        fetching={newlyReleasedFetching}
        link="/songs?orderBy=releasedAt"
        songs={newlyReleasedSongs?.songs.nodes ?? []}
        title="Newly released"
      />
    </div>
  );
};

const CarouselSection = ({ error, fallback, fetching, link, songs, title }: CarouselSectionProps) => {
  const noSongs = songs.length === 0 && !fetching;

  return (
    <section className={cn("flex flex-col", noSongs ? "gap-2" : "gap-4")}>
      <div className="flex items-center justify-between">
        <SectionHeading>{title}</SectionHeading>

        <Link aria-label={`See more ${title.toLowerCase()} songs`} className="dark:text-white" to={link}>
          See more
        </Link>
      </div>

      {error ? (
        <ErrorCard error={error} />
      ) : noSongs ? (
        fallback
      ) : (
        <Carousel fetching={fetching} link={link} songs={songs} title={title} />
      )}
    </section>
  );
};

const SectionHeading = ({ children }: { children: ReactNode }) => {
  return <Heading className="dark:text-zinc-400">{children}</Heading>;
};

interface CarouselProps {
  fetching: boolean;
  link: string;
  songs: Array<SongFragment>;
  title: string;
}

const Carousel = ({ fetching, link, songs, title }: CarouselProps) => {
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
          <>
            {songs.map((song) => {
              return <SongCard className="flex-none w-64" key={song.id} song={song} />;
            })}

            <SeeMoreCard link={link} title={title} />
          </>
        )}
      </div>
    </div>
  );
};

const SongCarouselSkeleton = () => {
  return Array.from({ length: 5 }).map((_, i) => {
    return <ImageCardSkeleton className="flex-none w-64" key={i} />;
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

interface SeeMoreCardProps {
  link: string;
  title: string;
}

const SeeMoreCard = ({ link, title }: SeeMoreCardProps) => {
  return (
    <Link
      aria-label={`See more ${title.toLowerCase()} songs`}
      className={cn(
        "flex-none w-64",
        "rounded-lg border border-dashed border-white/25 bg-white/5",
        "flex flex-col items-center justify-center gap-2 text-center",
        "hover:bg-white/10 hover:border-white/50 transition-colors",
        "backdrop-blur-md"
      )}
      draggable={false}
      to={link}
    >
      <Text className="font-semibold">See more</Text>
      <Text>Browse all {title.toLowerCase()}</Text>
      <IconArrowRight />
    </Link>
  );
};
