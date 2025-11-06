import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "urql";
import { type SongFilter } from "../../api/modules/song/song-types.ts";
import { CreateSongModal } from "../components/CreateSongModal.tsx";
import { Button } from "../components/catalyst-ui/Button.tsx";
import SongFilters from "../components/SongFilters.tsx";
import { SongList } from "../components/SongList.tsx";
import { mutations } from "../client/mutations.ts";
import { queries } from "../client/queries.ts";

function Page() {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState<SongFilter>({});
  const [cursor, setCursor] = useState<null | string>(null);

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

      <Button
        className="shrink-0 h-fit mt-auto ml-auto"
        onClick={() => {
          return setIsOpen(true);
        }}
        plain
      >
        Add song
      </Button>

      <div className="flex flex-col gap-4">
        <SongFilters setFilter={setFilter} />

        <SongList error={error} fetching={fetching && data === undefined} songs={songs} />
        <div ref={loaderRef} />
      </div>
    </div>
  );
}

export default Page;
