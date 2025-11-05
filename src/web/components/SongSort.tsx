import { useEffect } from "react";
import z from "zod";
import { Listbox, ListboxLabel, ListboxOption } from "./catalyst-ui/Listbox";
import { SongFilterSchema } from "../../api/modules/song/song-types";

export const SongSortSchema = SongFilterSchema.pick({
  orderBy: true,
  orderDirection: true,
});

export const SortKeySchema = z.enum(["date_desc", "date_asc", "reviewCount_desc", "reviewCount_asc"]);
export type SortKey = z.infer<typeof SortKeySchema>;

export const SortKeyLabelMap: Record<SortKey, string> = {
  date_asc: "Oldest",
  date_desc: "Newest",
  reviewCount_asc: "Least Reviewed",
  reviewCount_desc: "Most Reviewed",
} as const;

const SortKeyValueMap = {
  date_asc: { orderBy: "date", orderDirection: "asc" } as const,
  date_desc: { orderBy: "date", orderDirection: "desc" } as const,
  reviewCount_asc: { orderBy: "reviewCount", orderDirection: "asc" } as const,
  reviewCount_desc: { orderBy: "reviewCount", orderDirection: "desc" } as const,
};

export type SongSort = z.infer<typeof SongSortSchema>;

export const SortDefaultKey: SortKey = SortKeySchema.enum.date_desc;

interface Props {
  onChange: (sort: null | SongSort) => void;
  setSort: (sort: null | SortKey) => void;
  sort: null | SortKey;
}

export const SongSort = ({ onChange, setSort, sort }: Props) => {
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
