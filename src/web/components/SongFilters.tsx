import { parseAsString, parseAsStringEnum, useQueryState, useQueryStates } from "nuqs";
import { type Dispatch, type SetStateAction, useEffect, useState } from "react";
import { IconX } from "@tabler/icons-react";
import { useSelector } from "react-redux";
import { SongSort, SortDefaultKey, type SortKey, SortKeyLabelMap, SortKeySchema } from "./SongSort.tsx";
import { type SongsQueryInput } from "../../types/client.ts";
import { useSession } from "../session/use-session.ts";
import { ArtistCombobox } from "./ArtistCombobox.tsx";
import { BadgeButton } from "./catalyst-ui/Badge.tsx";
import { Button } from "./catalyst-ui/Button.tsx";
import { MusicSearch } from "./MusicSearch.tsx";
import { type RootState } from "../store.ts";

interface Props {
  setFilter: Dispatch<SetStateAction<SongsQueryInput>>;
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

  const session = useSession();

  const [sort, setSort] = useQueryState(
    "sort",
    parseAsStringEnum<SortKey>(SortKeySchema.options).withDefault(SortDefaultKey)
  );

  const showSearchFilter = search.length > 0;
  const showArtistFilter = artist.artistId && artist.artistName;
  const showSortFilter = sort !== SortDefaultKey;
  const [showFavorites, setShowFavorites] = useQueryState("favorites", {
    parse: (value) => {
      return value === "true";
    },
  });

  const favoriteSongsIds = useSelector((s: RootState) => {
    return s.favorites.ids;
  });

  // Makes sure to update the songs if favorite unselected while filtering
  useEffect(() => {
    if (showFavorites) {
      setFilter((prev) => {
        return {
          ...prev,
          songIds: favoriteSongsIds.map((id) => {
            return id;
          }),
        };
      });
    } else {
      setFilter((prev) => {
        return {
          ...prev,
          songIds: undefined,
        };
      });
    }
  }, [favoriteSongsIds, setFilter, showFavorites]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-row gap-3 flex-wrap sm:flex-nowrap">
        <MusicSearch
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
          type="song"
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
        {session.status === "authenticated" && (
          <Button
            className="shrink-0 h-fit mt-auto ml-auto min-w-[125px]"
            onClick={() => {
              return void setShowFavorites(!showFavorites);
            }}
            outline
          >
            {showFavorites ? "Show all" : "Show favorites"}
          </Button>
        )}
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

        {showFavorites && (
          <BadgeButton
            color="pink"
            onClick={() => {
              void setShowFavorites(null);
            }}
            title="Clear favorites"
          >
            Showing favorites <IconX size={16} />
          </BadgeButton>
        )}

        {(showSearchFilter || showArtistFilter || showSortFilter || showFavorites) && (
          <BadgeButton
            color="red"
            onClick={() => {
              void setSearch("");
              void setArtist(null);
              void setSort(null);
              void setShowFavorites(null);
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
