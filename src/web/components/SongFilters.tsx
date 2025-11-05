import { parseAsString, parseAsStringEnum, useQueryState, useQueryStates } from "nuqs";
import { type Dispatch, type SetStateAction, useState } from "react";
import { IconX } from "@tabler/icons-react";
import { SongSort, SortDefaultKey, type SortKey, SortKeyLabelMap, SortKeySchema } from "./SongSort.tsx";
import { type SongFilter } from "../../api/modules/song/song-types.ts";
import { ArtistCombobox } from "./ArtistCombobox.tsx";
import { BadgeButton } from "./catalyst-ui/Badge.tsx";
import { SongSearch } from "./SongSearch.tsx";

interface Props {
  setFilter: Dispatch<SetStateAction<SongFilter>>;
}

function SongFilters({ setFilter }: Props) {
  // SongFilters owns the filter states to allow clearing them from the badges
  const [search, setSearch] = useQueryState("search", {
    defaultValue: "",
  });

  const [artistSearch, setArtistSearch] = useState<string>("");
  const [artist, setArtist] = useQueryStates({
    artistId: parseAsString,
    artistName: parseAsString,
  });

  const [sort, setSort] = useQueryState(
    "sort",
    parseAsStringEnum<SortKey>(SortKeySchema.options).withDefault(SortDefaultKey)
  );

  const showSearchFilter = search.length > 0;
  const showArtistFilter = artist.artistId && artist.artistName;
  const showSortFilter = sort !== SortDefaultKey;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-row gap-3 flex-wrap sm:flex-nowrap">
        <SongSearch
          onChange={(values) => {
            setFilter((prev) => {
              return {
                ...prev,
                searchTerm: values,
              };
            });
          }}
          search={search}
          // eslint-disable-next-line @typescript-eslint/no-misused-promises
          setSearch={setSearch}
        />
        <ArtistCombobox
          artist={artist}
          onChange={(artistId) => {
            setFilter((prev) => {
              return {
                ...prev,
                artistIds: artistId ? [artistId] : undefined,
              };
            });
          }}
          search={artistSearch}
          // eslint-disable-next-line @typescript-eslint/no-misused-promises
          setArtist={setArtist}
          setSearch={setArtistSearch}
        />
        <SongSort
          onChange={(orderBy) => {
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
          }}
          // eslint-disable-next-line @typescript-eslint/no-misused-promises
          setSort={setSort}
          sort={sort}
        />
      </div>

      <div className="flex flex-row gap-2 flex-wrap">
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

        {showArtistFilter && (
          <BadgeButton
            color="yellow"
            onClick={() => {
              void setArtist(null);
            }}
            title="Clear artist filter"
          >
            Artist: {artist.artistName} <IconX size={16} />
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

        {(showSearchFilter || showArtistFilter || showSortFilter) && (
          <BadgeButton
            color="red"
            onClick={() => {
              void setSearch("");
              void setArtist(null);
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

export default SongFilters;
