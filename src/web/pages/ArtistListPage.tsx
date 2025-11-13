import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "urql";
import { type ArtistsQueryInput } from "../../types/client.ts";
import ArtistFilters from "../components/ArtistFilters.tsx";
import { ArtistList } from "../components/ArtistList.tsx";
import { queries } from "../client/queries.ts";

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
    <div className="flex flex-col gap-4">
      <ArtistFilters setFilter={setFilter} />
      <ArtistList artists={artists} error={error} fetching={fetching && data === undefined} />
      <div ref={loaderRef} />
    </div>
  );
}

export default ArtistListPage;
