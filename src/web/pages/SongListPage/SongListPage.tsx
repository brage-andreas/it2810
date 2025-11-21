import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "urql";
import { type SongsQueryInput } from "../../types/client-graphql-types.ts";
import { Text, TextLink } from "../../components/catalyst-ui/Text.tsx";
import { Button } from "../../components/catalyst-ui/Button.tsx";
import { HeroTitle } from "../../components/HeroTitle.tsx";
import { useSession } from "../../session/use-session.ts";
import { getRandomTagline } from "../../utils/tagline.ts";
import { SongList } from "../../components/SongList.tsx";
import { CreateSongModal } from "./CreateSongModal.tsx";
import { mutations } from "../../client/mutations.ts";
import { queries } from "../../client/queries.ts";
import SongFilters from "./SongFilters.tsx";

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
          <HeroTitle />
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
        <SongFilters filter={filter} setFilter={setFilter} />

        <SongList
          error={error}
          fetching={fetching}
          hasNextPage={hasNextPage}
          initialFetching={fetching && data === undefined}
          onLoadMore={() => {
            return setCursor(endCursor);
          }}
          songs={songs}
        />
      </div>
    </div>
  );
}

export default Page;
