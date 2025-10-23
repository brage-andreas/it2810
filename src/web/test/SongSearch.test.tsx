import { act, fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { describe, expect, it, vi } from "vitest";
import { SongSearch } from "../components/SongSearch";

vi.mock("nuqs", async () => {
  const React = await import("react");

  return {
    useQueryState: (_key: string, opts: unknown) => {
      const [value, setValue] = React.useState((opts as { defaultValue?: string }).defaultValue ?? "");

      return [value, setValue] as const;
    },
  };
});

describe("SongSearch", () => {
  it("renders search input", () => {
    render(
      <SongSearch
        onChange={() => {
          /* empty */
        }}
      />
    );

    expect(screen.getByTestId("search-input")).toBeInTheDocument();
  });

  it("calls onChange after debounce delay when typing", () => {
    vi.useFakeTimers();
    const onChange = vi.fn();

    render(<SongSearch onChange={onChange} />);

    const input = screen.getByTestId("search-input");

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
