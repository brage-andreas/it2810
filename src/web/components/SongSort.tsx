import { useQueryState } from "nuqs";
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

const SortKeyLabelMap: Record<SortKey, string> = {
  date_asc: "Oldest",
  date_desc: "Newest",
  reviewCount_asc: "Least Reviewed",
  reviewCount_desc: "Most Reviewed",
};

const SortKeyValueMap = {
  date_asc: { orderBy: "date", orderDirection: "asc" } as const,
  date_desc: { orderBy: "date", orderDirection: "desc" } as const,
  reviewCount_asc: { orderBy: "reviewCount", orderDirection: "asc" } as const,
  reviewCount_desc: { orderBy: "reviewCount", orderDirection: "desc" } as const,
};

export type SongSort = z.infer<typeof SongSortSchema>;

interface Props {
  onChange: (orderBy: SongSort) => void;
}

export const SongSort = ({ onChange }: Props) => {
  const [sort, setSort] = useQueryState("sort", {
    defaultValue: "date_desc",
  });

  useEffect(() => {
    onChange(SortKeyValueMap[sort as SortKey]);
  }, [sort, onChange]);

  return (
    <Listbox
      anchor="bottom"
      defaultValue="date_desc"
      name="status"
      onChange={(val) => {
        void setSort(val);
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
