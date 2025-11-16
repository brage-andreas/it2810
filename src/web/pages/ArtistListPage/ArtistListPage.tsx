import { useEffect, useMemo, useState } from "react";
import { useQuery } from "urql";
import { type ArtistsQueryInput } from "../../types/client-graphql-types.ts";
import { ArtistList } from "../../components/ArtistList.tsx";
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
    <div className="flex flex-col gap-4">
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
    </div>
  );
}

export default ArtistListPage;
