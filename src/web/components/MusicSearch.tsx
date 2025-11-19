import { useDebounce } from "use-debounce";
import { useEffect } from "react";
import { Input } from "./catalyst-ui/Input.tsx";

interface Props {
  onChange: (search: string) => void;
  search: string;
  setSearch: (search: string) => void;
  type: "artist" | "song";
}

export const MusicSearch = ({ onChange, search, setSearch, type = "song" }: Props) => {
  const [debouncedSearch] = useDebounce(search, 300);

  useEffect(() => {
    onChange(debouncedSearch);
  }, [debouncedSearch, onChange]);

  const labels = {
    artist: {
      ariaLabel: "Search artists",
      placeholder: "Search artists…",
    },
    song: {
      ariaLabel: "Search songs",
      placeholder: "Search songs…",
    },
  };

  const { ariaLabel, placeholder } = labels[type];

  return (
    <Input
      aria-label={ariaLabel}
      className="backdrop-blur-md"
      data-testid="music-search-input"
      onChange={(e) => {
        return setSearch(e.target.value);
      }}
      placeholder={placeholder}
      role="search"
      type="text"
      value={search}
    />
  );
};
