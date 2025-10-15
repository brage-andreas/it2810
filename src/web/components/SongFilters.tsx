import { useDebounce } from "use-debounce";
import { useQueryState } from "nuqs";
import { useEffect } from "react";
import { Input } from "./catalyst-ui/Input";

interface Props {
  onChange: (search: string) => void;
}

export const SongFilters = ({ onChange }: Props) => {
  const [search, setSearch] = useQueryState("search", {
    defaultValue: "",
  });

  const [debouncedSearch] = useDebounce(search, 300);
  useEffect(() => {
    onChange(debouncedSearch);
  }, [debouncedSearch, onChange]);

  return (
    <Input
      onChange={(e) => {
        void setSearch(e.target.value);
      }}
      placeholder="Search songs..."
      type="text"
      value={search}
    />
  );
};
