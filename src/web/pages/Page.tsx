import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "urql";
import { type SongFilter } from "../../api/modules/song/song-types.ts";
import { CreateSongModal } from "../components/CreateSongModal.tsx";
import { ArtistCombobox } from "../components/ArtistCombobox.tsx";
import { Button } from "../components/catalyst-ui/Button.tsx";
import { Text } from "../components/catalyst-ui/Text.tsx";
import { SongSearch } from "../components/SongSearch.tsx";
import { SongCard } from "../components/SongCard.tsx";
import { SongSort } from "../components/SongSort.tsx";
import { mutations } from "../client/mutations.ts";
import { queries } from "../client/queries.ts";

function Page() {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState<SongFilter>({});
  const [cursor, setCursor] = useState<null | string>(null);

  const [{ data, error, fetching }] = useQuery(queries.songs(filter, { after: cursor, first: 20 }));

  const [, createSong] = useMutation(mutations.createSong);

  const songs = data?.songs.nodes ?? [];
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
          setCursor(null);

          void navigate(`/song/${songId}`);
        }}
      />

      <div className="flex flex-row gap-3">
        <div className="flex flex-row gap-3 flex-wrap sm:flex-nowrap">
          <SongSearch
            onChange={(values) => {
              setFilter((prev) => {
                return {
                  ...prev,
                  searchTerm: values,
                };
              });

              setCursor(null);
            }}
          />
          <ArtistCombobox
            onChange={(artistId) => {
              setFilter((prev) => {
                return {
                  ...prev,
                  artistIds: artistId ? [artistId] : undefined,
                };
              });

              setCursor(null);
            }}
          />
          <SongSort
            onChange={(orderBy) => {
              setFilter((prev) => {
                return {
                  ...prev,
                  ...orderBy,
                };
              });

              setCursor(null);
            }}
          />
        </div>
        <Button
          className="shrink-0 h-fit mt-auto"
          onClick={() => {
            return setIsOpen(true);
          }}
          plain
        >
          Add song
        </Button>
      </div>

      {data === undefined ? (
        <Text>Loading...</Text>
      ) : error ? (
        <Text>Error: {error.message}</Text>
      ) : songs.length > 0 ? (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {songs.map((song) => {
            return <SongCard fill key={song.id} song={song} />;
          })}
          <div ref={loaderRef} />
        </div>
      ) : (
        <div className="flex flex-col gap-1">
          <Text className="">No songs found.</Text>
          <Text className="text-xs">Try adjusting your search or adding the song you are looking for.</Text>
        </div>
      )}
    </div>
  );
}

export default Page;
