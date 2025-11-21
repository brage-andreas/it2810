import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ArtistCombobox } from "../components/ArtistCombobox.tsx";
import "@testing-library/jest-dom/vitest";

const mockUseQuery = vi.fn();

vi.mock("urql", () => {
  return {
    useQuery: (...args: Array<unknown>) => {
      return mockUseQuery(...args);
    },
  };
});

vi.mock("use-debounce", () => {
  return {
    useDebounce: (value: string) => {
      return [value];
    },
  };
});

describe("ArtistCombobox", () => {
  beforeEach(() => {
    mockUseQuery.mockReset();
  });

  it("renders default Artist combo box", () => {
    mockUseQuery.mockReturnValue([
      {
        data: {
          artists: {
            nodes: [],
          },
        },
        error: undefined,
        fetching: false,
      },
    ]);

    const onChange = vi.fn();
    const setArtist = vi.fn();
    const setSearch = vi.fn();

    render(
      <ArtistCombobox
        artist={{ artistId: "1", artistName: "Taylor Swift" }}
        onChange={onChange}
        search=""
        setArtist={setArtist}
        setSearch={setSearch}
      />
    );

    const input = screen.getByPlaceholderText("Filter by artist");

    expect(input).toBeInTheDocument();
    expect(screen.getAllByDisplayValue("Taylor Swift").at(0)).toBeInTheDocument();
  });

  it("calls setSearch when typing", () => {
    mockUseQuery.mockReturnValue([
      {
        data: {
          artists: {
            nodes: [],
          },
        },
        error: undefined,
        fetching: false,
      },
    ]);

    const onChange = vi.fn();
    const setArtist = vi.fn();
    const setSearch = vi.fn();

    render(<ArtistCombobox artist={null} onChange={onChange} search="" setArtist={setArtist} setSearch={setSearch} />);

    const input = screen.getByPlaceholderText("Filter by artist");

    act(() => {
      fireEvent.change(input, { target: { value: "tay" } });
    });

    expect(setSearch).toHaveBeenCalledWith("tay");
  });
});
