import { useEffect, useMemo, useState } from "react";
import { useQuery } from "urql";
import { type ArtistsQueryInput } from "../../types/client-graphql-types.ts";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { ArtistList } from "../../components/ArtistList.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { queries } from "../../client/queries.ts";
import ArtistFilters from "./ArtistFilters.tsx";

function ArtistListPage() {
  const [filter, setFilter] = useState<ArtistsQueryInput>({});
  const [cursor, setCursor] = useState<null | string>(null);

  // Reset cursor when filter changes to avoid skipping items
  useEffect(() => {
    setCursor(null);
  }, [filter]);

  const [{ data, error, fetching }] = useQuery(queries.artists(filter, { after: cursor, first: 20 }));

  const artists = useMemo(() => {
    return data?.artists.nodes ?? [];
  }, [data]);

  const hasNextPage = data?.artists.pageInfo.hasNextPage ?? false;
  const endCursor = data?.artists.pageInfo.endCursor ?? null;

  return (
    <main className="flex flex-col gap-8">
      <section className="flex flex-col gap-0">
        <Heading className="text-2xl overflow-hidden font-lacquer">Meet the Makers!</Heading>
        <Text>Discover great artists you can brag about before they're mainstream.</Text>
      </section>

      <ArtistFilters setFilter={setFilter} />
      <ArtistList
        artists={artists}
        error={error}
        fetching={fetching}
        hasNextPage={hasNextPage}
        initialFetching={fetching && data === undefined}
        onLoadMore={() => {
          return setCursor(endCursor);
        }}
      />
    </main>
  );
}

export default ArtistListPage;
