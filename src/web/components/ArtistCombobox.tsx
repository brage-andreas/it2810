import { parseAsString, useQueryStates } from "nuqs";
import { useEffect, useMemo, useState } from "react";
import { useDebounce } from "use-debounce";
import { useQuery } from "urql";
import { type ArtistId, ArtistIdSchema } from "../../api/modules/artist/artist-types";
import { Combobox, ComboboxLabel, ComboboxOption } from "./catalyst-ui/Combobox";
import { queries } from "../client/queries";

interface Props {
  onChange: (artist: ArtistId | null) => void;
}

export const ArtistCombobox = ({ onChange }: Props) => {
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch] = useDebounce(search, 300);

  const [artist, setArtist] = useQueryStates({
    artistId: parseAsString,
    artistName: parseAsString,
  });

  useEffect(() => {
    onChange(ArtistIdSchema.nullable().parse(artist.artistId ?? null));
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
        void setArtist(value);
      }}
      onQueryChange={setSearch}
      options={artists}
      placeholder="Search artists..."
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
