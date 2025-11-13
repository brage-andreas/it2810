import "@testing-library/jest-dom/vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useState } from "react";
import { MusicSearch } from "../components/MusicSearch";

vi.mock("nuqs", async () => {
  const React = await import("react");

  return {
    useQueryState: (_key: string, opts: unknown) => {
      const [value, setValue] = React.useState((opts as { defaultValue?: string }).defaultValue ?? "");

      return [value, setValue] as const;
    },
  };
});

function SongSearchWrapper({ onChange }: { onChange: (search: string) => void }) {
  const [search, setSearch] = useState("");

  return <MusicSearch onChange={onChange} search={search} setSearch={setSearch} type="song" />;
}

describe("SongSearch", () => {
  it("renders search input", () => {
    render(
      <SongSearchWrapper
        onChange={() => {
          /* empty */
        }}
      />
    );

    expect(screen.getByRole("search")).toBeInTheDocument();
  });

  it("calls onChange after debounce delay when typing", () => {
    vi.useFakeTimers();
    const onChange = vi.fn();

    render(<SongSearchWrapper onChange={onChange} />);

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
