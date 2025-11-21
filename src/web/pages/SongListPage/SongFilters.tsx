import { IconArrowDown, IconArrowUp, IconHeart, IconHeartFilled, IconX } from "@tabler/icons-react";
import { parseAsString, parseAsStringEnum, useQueryState, useQueryStates } from "nuqs";
import { type Dispatch, type SetStateAction, useEffect, useState } from "react";
import {
  SongDefaultOrderBy,
  SongDefaultSortDir,
  type SongOrderBy,
  type SongOrderByDir,
  SongOrderByDirSchema,
  SongOrderBySchema,
  SongOrderByToLabel,
  SongSort,
} from "./SongSort.tsx";
import { type SongsQueryInput } from "../../types/client-graphql-types.ts";
import { ArtistCombobox } from "../../components/ArtistCombobox.tsx";
import { BadgeButton } from "../../components/catalyst-ui/Badge.tsx";
import { Button } from "../../components/catalyst-ui/Button.tsx";
import { MusicSearch } from "../../components/MusicSearch.tsx";
import { useSession } from "../../session/use-session.ts";

interface Props {
  filter: SongsQueryInput;
  setFilter: Dispatch<SetStateAction<SongsQueryInput>>;
}

function SongFilters({ filter, setFilter }: Props) {
  const session = useSession();

  // SongFilters owns the filter states to allow clearing them from the badges
  const [search, setSearch] = useQueryState("search", {
    defaultValue: "",
  });

  const [artistSearch, setArtistSearch] = useState<string>("");
  const [artist, setArtist] = useQueryStates({
    artistId: parseAsString,
    artistName: parseAsString,
  });

  const [sort, setSort] = useQueryStates({
    orderBy: parseAsStringEnum<SongOrderBy>(SongOrderBySchema.options).withDefault(SongDefaultOrderBy),
    orderDirection: parseAsStringEnum<SongOrderByDir>(SongOrderByDirSchema.options).withDefault(SongDefaultSortDir),
  });

  const showSearchFilter = search.length > 0;
  const showArtistFilter = artist.artistId && artist.artistName;
  const showSortFilter = sort.orderBy !== SongDefaultOrderBy || sort.orderDirection !== SongDefaultSortDir;
  const [isFavorite, setIsFavorite] = useQueryState("favorites", {
    defaultValue: false,
    parse: (value) => {
      return value === "true";
    },
  });

  useEffect(() => {
    setFilter((prev) => {
      return {
        ...prev,
        isFavorite,
      };
    });
  }, [setFilter, isFavorite]);

  return (
    <div className="flex flex-col gap-6">
      <section aria-label="search and sorting" className="flex flex-row gap-4 flex-wrap sm:flex-nowrap">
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
          hasFavoritedSong={filter.isFavorite ?? undefined}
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
          songSearchTerm={filter.searchTerm ?? undefined}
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
            aria-label={isFavorite ? "Show all songs" : "Show only favorite songs"}
            className="inline-flex items-center"
            data-testid="toggle-favorite-filter-button"
            onClick={() => {
              return void setIsFavorite(!isFavorite);
            }}
            outline
            title={isFavorite ? "Show all songs" : "Show only favorite songs"}
          >
            {isFavorite ? (
              <IconHeartFilled className="text-red-500" size={16} />
            ) : (
              <IconHeart size={16} stroke={2.25} />
            )}
          </Button>
        )}
      </section>

      <section aria-label="badges" className="flex flex-row gap-2 flex-wrap min-h-6">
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
            Sort:
            <span className="inline-flex flex-row items-center gap-0.5">
              {sort.orderDirection === "desc" ? <IconArrowDown size={16} /> : <IconArrowUp size={16} />}
              {SongOrderByToLabel[sort.orderBy as keyof typeof SongOrderByToLabel]}
            </span>
            <IconX size={16} />
          </BadgeButton>
        )}

        {isFavorite && (
          <BadgeButton
            aria-label="Clear favorites filter"
            color="pink"
            onClick={() => {
              void setIsFavorite(null);
            }}
            title="Clear favorites filter"
          >
            Favorites only <IconX size={16} />
          </BadgeButton>
        )}

        {(showSearchFilter || showArtistFilter || showSortFilter || isFavorite) && (
          <BadgeButton
            aria-label="Clear all filters"
            color="red"
            onClick={() => {
              void setSearch("");
              void setArtist(null);
              void setSort(null);
              void setIsFavorite(null);
            }}
            title="Clear all filters"
          >
            Clear all
            <IconX size={16} />
          </BadgeButton>
        )}
      </section>
    </div>
  );
}

export default SongFilters;
