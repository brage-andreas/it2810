import "@testing-library/jest-dom/vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useState } from "react";
import { MusicSearch } from "../components/MusicSearch.tsx";

vi.mock("nuqs", async () => {
  const React = await import("react");

  return {
    useQueryState: (_key: string, opts: unknown) => {
      const [value, setValue] = React.useState((opts as { defaultValue?: string }).defaultValue ?? "");

      return [value, setValue] as const;
    },
  };
});

function MusicSearchWrapper({ onChange, type }: { onChange: (search: string) => void; type: "artist" | "song" }) {
  const [search, setSearch] = useState("");

  return <MusicSearch onChange={onChange} search={search} setSearch={setSearch} type={type} />;
}

describe("MusicSearch", () => {
  it("renders search input", () => {
    render(
      <MusicSearchWrapper
        onChange={() => {
          /* empty */
        }}
        type="song"
      />
    );

    const input = screen.getByRole("search");

    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute("placeholder", "Search songs…");
  });

  it("renders correct labels when type is artist", () => {
    render(
      <MusicSearchWrapper
        onChange={() => {
          /* empty */
        }}
        type="artist"
      />
    );

    const input = screen.getByRole("search");

    expect(input).toHaveAttribute("aria-label", "Search artists");
    expect(input).toHaveAttribute("placeholder", "Search artists…");
  });

  it("calls onChange after debounce delay when typing", () => {
    vi.useFakeTimers();
    const onChange = vi.fn();

    render(<MusicSearchWrapper onChange={onChange} type="song" />);

    const input = screen.getByRole("search");

    // onChange is called once before any typing. We clear this.
    onChange.mockClear();

    act(() => {
      fireEvent.change(input, { target: { value: "test" } });
    });

    // Before debounce
    expect(onChange).not.toHaveBeenCalled();

    // Fast-forward time by 300ms to trigger debounce
    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(onChange).toHaveBeenCalledWith("test");

    vi.useRealTimers();
  });
});
