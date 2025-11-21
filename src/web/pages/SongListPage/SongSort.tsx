import { IconArrowDown, IconArrowUp } from "@tabler/icons-react";
import { useEffect } from "react";
import z from "zod";
import { Listbox, ListboxLabel, ListboxOption } from "../../components/catalyst-ui/Listbox.tsx";
import { Button } from "../../components/catalyst-ui/Button.tsx";

export const SongOrderBySchema = z.enum(["popularity", "reviewCount", "createdAt", "releasedAt"]);

export type SongOrderBy = z.infer<typeof SongOrderBySchema>;

export const SongOrderByDirSchema = z.enum(["asc", "desc"]);

export const SongOrderByToLabel = {
  createdAt: "Date added",
  popularity: "Popularity",
  releasedAt: "Release date",
  reviewCount: "Number of reviews",
} as const satisfies Record<SongOrderBy, string>;

export type SongOrderByDir = z.infer<typeof SongOrderByDirSchema>;

interface SongSort {
  orderBy: SongOrderBy;
  orderDirection: SongOrderByDir;
}

export const SongDefaultOrderBy = SongOrderBySchema.enum.releasedAt;
export const SongDefaultSortDir = SongOrderByDirSchema.enum.desc;

interface Props {
  onChange: (sort: null | SongSort) => void;
  setSort: (sort: SongSort) => void;
  sort: SongSort;
}

export const SongSort = ({ onChange, setSort, sort }: Props) => {
  useEffect(() => {
    onChange({
      orderBy: sort.orderBy,
      orderDirection: sort.orderDirection,
    });
  }, [sort, onChange]);

  return (
    <div className="flex flex-row gap-2">
      <Listbox
        anchor="bottom"
        aria-label="Sort songs by"
        defaultValue={SongDefaultOrderBy}
        onChange={(val) => {
          setSort({
            orderBy: val,
            orderDirection: sort.orderDirection,
          });
        }}
        value={sort.orderBy}
      >
        {SongOrderBySchema.options.map((option) => {
          return (
            <ListboxOption key={option} value={option}>
              <ListboxLabel>{SongOrderByToLabel[option]}</ListboxLabel>
            </ListboxOption>
          );
        })}
      </Listbox>
      <Button
        aria-label={`Sort songs ${sort.orderDirection}`}
        className="inline-flex items-center"
        data-testid="song-sort-direction-toggle"
        onClick={() => {
          const newDir = sort.orderDirection === "asc" ? "desc" : "asc";
          setSort({
            orderBy: sort.orderBy,
            orderDirection: newDir,
          });
        }}
        outline
        title={`Sort songs ${sort.orderDirection}`}
      >
        {sort.orderDirection === "desc" ? <IconArrowDown size={16} /> : <IconArrowUp size={16} />}
      </Button>
    </div>
  );
};
