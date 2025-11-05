import { useDebounce } from "use-debounce";
import { useEffect } from "react";
import { Input } from "./catalyst-ui/Input";

interface Props {
  onChange: (search: string) => void;
  search: string;
  setSearch: (search: string) => void;
}

export const SongSearch = ({ onChange, search, setSearch }: Props) => {
  const [debouncedSearch] = useDebounce(search, 300);
  useEffect(() => {
    onChange(debouncedSearch);
  }, [debouncedSearch, onChange]);

  return (
    <Input
      aria-label="Search songs"
      onChange={(e) => {
        setSearch(e.target.value);
      }}
      placeholder="Search songs&hellip;"
      role="search"
      type="text"
      value={search}
    />
  );
};
