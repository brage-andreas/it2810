import { useEffect, useMemo } from "react";
import { useDebounce } from "use-debounce";
import { useQuery } from "urql";
import { type ArtistId, ArtistIdSchema } from "../../api/modules/artist/artist-types";
import { Combobox, ComboboxLabel, ComboboxOption } from "./catalyst-ui/Combobox";
import { queries } from "../client/queries";

interface ArtistOption {
  artistId: null | string;
  artistName: null | string;
}

interface Props {
  artist: ArtistOption | null;
  onChange: (artist: ArtistId | null) => void;
  search: string;
  setArtist: (artist: ArtistOption | null) => void;
  setSearch: (search: string) => void;
}

export const ArtistCombobox = ({ artist, onChange, search, setArtist, setSearch }: Props) => {
  const [debouncedSearch] = useDebounce(search, 300);

  useEffect(() => {
    onChange(ArtistIdSchema.nullable().parse(artist?.artistId ?? null));
  }, [artist, onChange]);

  const [{ data }] = useQuery(queries.artists({ searchTerm: debouncedSearch }, { after: null, first: 10 }));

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
