import { type Dispatch, type SetStateAction } from "react";
import { parseAsStringEnum, useQueryState } from "nuqs";
import { IconX } from "@tabler/icons-react";
import { ArtistSort, SortDefaultKey, type SortKey, SortKeyLabelMap, SortKeySchema } from "./ArtistSort.tsx";
import { type ArtistsQueryInput } from "../../types/client-graphql-types.ts";
import { BadgeButton } from "../../components/catalyst-ui/Badge.tsx";
import { MusicSearch } from "../../components/MusicSearch.tsx";

interface Props {
  setFilter: Dispatch<SetStateAction<ArtistsQueryInput>>;
}

function ArtistFilters({ setFilter }: Props) {
  // ArtistFilters owns the filter states to allow clearing them from the badges
  const [search, setSearch] = useQueryState("search", {
    defaultValue: "",
  });

  const showSearchFilter = search.length > 0;

  const [sort, setSort] = useQueryState(
    "sort",
    parseAsStringEnum<SortKey>(SortKeySchema.options).withDefault(SortDefaultKey)
  );

  const showSortFilter = sort !== SortDefaultKey;

  const handleSearchChange = (values: string) => {
    setFilter((prev) => {
      return {
        ...prev,
        searchTerm: values,
      };
    });
  };

  const handleOrderChange = (orderBy: ArtistsQueryInput | null) => {
    setFilter((prev) => {
      if (orderBy === null) {
        return {
          ...prev,
          orderBy: undefined,
          orderDirection: undefined,
        };
      }

      return {
        ...prev,
        ...orderBy,
      };
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div aria-label="search and sorting" className="flex flex-row gap-3 flex-wrap sm:flex-nowrap">
        <MusicSearch
          onChange={handleSearchChange}
          search={search}
          // eslint-disable-next-line @typescript-eslint/no-misused-promises
          setSearch={setSearch}
          type="artist"
        />
        <ArtistSort
          onChange={handleOrderChange}
          // eslint-disable-next-line @typescript-eslint/no-misused-promises
          setSort={setSort}
          sort={sort}
        />
      </div>

      <div aria-label="badges" className="flex flex-row gap-2 flex-wrap">
        {showSearchFilter && (
          <BadgeButton
            color="cyan"
            onClick={() => {
              void setSearch("");
            }}
            title="Clear search"
          >
            Search: {search} <IconX size={16} />
          </BadgeButton>
        )}

        {showSortFilter && (
          <BadgeButton
            color="green"
            onClick={() => {
              void setSort(null);
            }}
            title="Clear sorting"
          >
            Sort: {SortKeyLabelMap[sort]} <IconX size={16} />
          </BadgeButton>
        )}

        {(showSearchFilter || showSortFilter) && (
          <BadgeButton
            color="red"
            onClick={() => {
              void setSearch("");
              void setSort(null);
            }}
            title="Clear all filters"
          >
            Clear all
            <IconX size={16} />
          </BadgeButton>
        )}
      </div>
    </div>
  );
}

export default ArtistFilters;
