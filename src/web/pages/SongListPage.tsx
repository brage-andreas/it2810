import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "urql";
import { CreateSongModal } from "../components/CreateSongModal.tsx";
import { Text, TextLink } from "../components/catalyst-ui/Text.tsx";
import { Button } from "../components/catalyst-ui/Button.tsx";
import { type SongsQueryInput } from "../../types/client.ts";
import { Hero } from "../components/LandingPageHero.tsx";
import SongFilters from "../components/SongFilters.tsx";
import { useSession } from "../session/use-session.ts";
import { getRandomTagline } from "../utils/tagline.ts";
import { SongList } from "../components/SongList.tsx";
import { mutations } from "../client/mutations.ts";
import { queries } from "../client/queries.ts";

function Page() {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState<SongsQueryInput>({});
  const [cursor, setCursor] = useState<null | string>(null);
  const session = useSession();

  const tagline = getRandomTagline();

  // Reset cursor when filter changes to avoid skipping items
  useEffect(() => {
    setCursor(null);
  }, [filter]);

  const [{ data, error, fetching }] = useQuery(queries.songs(filter, { after: cursor, first: 20 }));

  const [, createSong] = useMutation(mutations.createSong);

  const songs = useMemo(() => {
    return data?.songs.nodes ?? [];
  }, [data]);

  const hasNextPage = data?.songs.pageInfo.hasNextPage ?? false;
  const endCursor = data?.songs.pageInfo.endCursor ?? null;

  const loaderRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        return;
      }

      if (fetching || !hasNextPage) {
        return;
      }

      setCursor(endCursor);
    });

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      return observer.disconnect();
    };
  }, [fetching, hasNextPage, endCursor]);

  return (
    <div className="flex flex-col gap-8">
      <CreateSongModal
        createSong={createSong}
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
        }}
        onSuccess={(songId) => {
          void navigate(`/song/${songId}`);
        }}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <section className="flex flex-col gap-0">
          <Hero />
          <Text suppressHydrationWarning>{tagline}</Text>
        </section>

        {session.status === "authenticated" ? (
          <Button
            className="w-fit"
            color="violet"
            data-testid="open-add-song-modal-button"
            onClick={() => {
              return setIsOpen(true);
            }}
          >
            Add song
          </Button>
        ) : (
          <Text>
            <TextLink to="/sign-in">Sign in</TextLink> to add more songs!
          </Text>
        )}
      </div>

      <div className="flex flex-col gap-4">
        <SongFilters setFilter={setFilter} />

        <SongList error={error} fetching={fetching} initialFetching={fetching && data === undefined} songs={songs} />
        <div ref={loaderRef} />
      </div>
    </div>
  );
}

export default Page;
