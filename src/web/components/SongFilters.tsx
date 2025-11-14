import { IconArrowDown, IconArrowUp, IconHeart, IconHeartFilled, IconX } from "@tabler/icons-react";
import { parseAsString, parseAsStringEnum, useQueryState, useQueryStates } from "nuqs";
import { type Dispatch, type SetStateAction, useEffect, useState } from "react";
import { useSelector } from "react-redux";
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

  const [sort, setSort] = useQueryStates({
    orderBy: parseAsStringEnum<SongOrderBy>(SongOrderBySchema.options).withDefault(SongDefaultOrderBy),
    orderDirection: parseAsStringEnum<SongOrderByDir>(SongOrderByDirSchema.options).withDefault(SongDefaultSortDir),
  });

  const showSearchFilter = search.length > 0;
  const showArtistFilter = artist.artistId && artist.artistName;
  const showSortFilter = sort.orderBy !== SongDefaultOrderBy || sort.orderDirection !== SongDefaultSortDir;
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
      <div className="flex flex-row gap-4 flex-wrap sm:flex-nowrap">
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
            aria-label={showFavorites ? "Show all songs" : "Show only favorite songs"}
            className="inline-flex items-center"
            onClick={() => {
              return void setShowFavorites(!showFavorites);
            }}
            outline
          >
            {showFavorites ? (
              <IconHeartFilled className="text-red-500" size={16} />
            ) : (
              <IconHeart size={16} stroke={2.25} />
            )}
          </Button>
        )}
      </div>

      <div className="flex flex-row gap-2 flex-wrap min-h-6">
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

        {showFavorites && (
          <BadgeButton
            aria-label="Clear favorites filter"
            color="pink"
            onClick={() => {
              void setShowFavorites(null);
            }}
            title="Clear favorites filter"
          >
            Favorites only <IconX size={16} />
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
