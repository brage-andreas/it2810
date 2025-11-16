import { useEffect } from "react";
import z from "zod";
import { Listbox, ListboxLabel, ListboxOption } from "../../components/catalyst-ui/Listbox.tsx";
import { ArtistFilterSchema } from "../../../api/modules/artist/artist-types.ts";

export const ArtistSortSchema = ArtistFilterSchema.pick({
  orderBy: true,
  orderDirection: true,
});

export const SortKeySchema = z.enum(["name_asc", "popularity_desc", "popularity_asc"]);
export type SortKey = z.infer<typeof SortKeySchema>;

export const SortKeyLabelMap: Record<SortKey, string> = {
  name_asc: "Alphabetical",
  popularity_asc: "Least popular",
  popularity_desc: "Most popular",
} as const;

const SortKeyValueMap = {
  name_asc: { orderBy: "name", orderDirection: "asc" } as const,
  popularity_asc: { orderBy: "popularity", orderDirection: "asc" } as const,
  popularity_desc: { orderBy: "popularity", orderDirection: "desc" } as const,
};

export type ArtistSort = z.infer<typeof ArtistSortSchema>;

export const SortDefaultKey: SortKey = SortKeySchema.enum.name_asc;

interface Props {
  onChange: (sort: ArtistSort | null) => void;
  setSort: (sort: null | SortKey) => void;
  sort: null | SortKey;
}

export const ArtistSort = ({ onChange, setSort, sort }: Props) => {
  useEffect(() => {
    onChange(sort ? SortKeyValueMap[sort] : null);
  }, [sort, onChange]);

  return (
    <Listbox
      anchor="bottom"
      defaultValue={SortDefaultKey}
      onChange={(val) => {
        setSort(val);
      }}
      value={sort}
    >
      {SortKeySchema.options.map((option) => {
        return (
          <ListboxOption key={option} value={option}>
            <ListboxLabel>{SortKeyLabelMap[option]}</ListboxLabel>
          </ListboxOption>
        );
      })}
    </Listbox>
  );
};
