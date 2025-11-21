import { useEffect, useMemo } from "react";
import { useDebounce } from "use-debounce";
import { useQuery } from "urql";
import { Combobox, ComboboxLabel, ComboboxOption } from "./catalyst-ui/Combobox.tsx";
import { queries } from "../client/queries.ts";

interface ArtistOption {
  artistId: null | string;
  artistName: null | string;
}

interface Props {
  artist: ArtistOption | null;
  hasFavoritedSong?: boolean;
  onChange: (artistId: null | string) => void;
  search: string;
  setArtist: (artist: ArtistOption | null) => void;
  setSearch: (search: string) => void;
  songSearchTerm?: string;
}

export const ArtistCombobox = ({
  artist,
  hasFavoritedSong,
  onChange,
  search,
  setArtist,
  setSearch,
  songSearchTerm,
}: Props) => {
  const [debouncedSearch] = useDebounce(search, 300);

  useEffect(() => {
    onChange(artist?.artistId ?? null);
  }, [artist, onChange]);

  const [{ data }] = useQuery(
    queries.artists(
      {
        hasFavoritedSong,
        searchTerm: debouncedSearch,
        songSearchTerm,
      },
      { after: null, first: 10 }
    )
  );

  const artists = useMemo(() => {
    return (
      data?.artists.nodes.map((node) => {
        return {
          artistId: node.id,
          artistName: node.name,
        };
      }) ?? []
    );
  }, [data]);

  return (
    <Combobox
      controlledQuery={search}
      displayValue={(artist) => {
        return artist?.artistName ?? "";
      }}
      immediate
      name="artist"
      onChange={(value) => {
        setArtist(value);
      }}
      onQueryChange={setSearch}
      options={artists}
      placeholder="Filter by artist"
      value={artist}
    >
      {(artist) => {
        return (
          <ComboboxOption value={artist}>
            <ComboboxLabel>{artist.artistName}</ComboboxLabel>
          </ComboboxOption>
        );
      }}
    </Combobox>
  );
};
