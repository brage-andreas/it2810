import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { NuqsAdapter } from "nuqs/adapters/react";
import ArtistFilters from "../pages/ArtistListPage/ArtistFilters.tsx";

vi.mock("../components/MusicSearch.tsx", () => {
  return {
    MusicSearch: ({ onChange, setSearch }: { onChange: (s: string) => void; setSearch: (s: string) => void }) => {
      return (
        <input
          aria-label="mock-search"
          onChange={(e) => {
            onChange(e.target.value);
            setSearch(e.target.value);
          }}
        />
      );
    },
  };
});

vi.mock("../pages/ArtistListPage/ArtistSort.tsx", () => {
  return {
    ArtistSort: ({ onChange, setSort }: { onChange: (v: unknown) => void; setSort: (v: unknown) => void }) => {
      return (
        <button
          aria-label="mock-sort"
          onClick={() => {
            const value = { orderBy: "name", orderDirection: "asc" };
            onChange(value);
            setSort("name");
          }}
        >
          Sort
        </button>
      );
    },
    SortDefaultKey: "popularity",
    SortKeyLabelMap: { name: "Name", popularity: "Popularity" },
    SortKeySchema: { options: ["popularity", "name"] },
  };
});

describe("ArtistFilters", () => {
  it("renders search and sort controls", () => {
    const setFilter = vi.fn();

    render(
      <NuqsAdapter>
        <ArtistFilters setFilter={setFilter} />
      </NuqsAdapter>
    );

    expect(screen.getByLabelText("mock-search")).toBeInTheDocument();
    expect(screen.getByLabelText("mock-sort")).toBeInTheDocument();
  });

  it("shows and clears search filter badge", () => {
    const setFilter = vi.fn();

    render(
      <NuqsAdapter>
        <ArtistFilters setFilter={setFilter} />
      </NuqsAdapter>
    );

    fireEvent.change(screen.getByLabelText("mock-search"), {
      target: { value: "acdc" },
    });

    expect(screen.getByTitle("Clear search")).toBeInTheDocument();

    fireEvent.click(screen.getByTitle("Clear search"));

    expect(setFilter).toHaveBeenCalled();
    expect(screen.queryByTitle("Clear search")).not.toBeInTheDocument();
  });

  it("shows and clears sort filter badge", () => {
    const setFilter = vi.fn();

    render(
      <NuqsAdapter>
        <ArtistFilters setFilter={setFilter} />
      </NuqsAdapter>
    );

    fireEvent.click(screen.getByLabelText("mock-sort"));

    expect(screen.getByTitle("Clear sorting")).toBeInTheDocument();

    fireEvent.click(screen.getByTitle("Clear sorting"));

    expect(setFilter).toHaveBeenCalled();
    expect(screen.queryByTitle("Clear sorting")).not.toBeInTheDocument();
  });

  it("clears all filters when clicking Clear all", () => {
    const setFilter = vi.fn();

    render(
      <NuqsAdapter>
        <ArtistFilters setFilter={setFilter} />
      </NuqsAdapter>
    );

    fireEvent.change(screen.getByLabelText("mock-search"), {
      target: { value: "kiss" },
    });

    fireEvent.click(screen.getByLabelText("mock-sort"));

    const clearAll = screen.getByTitle("Clear all filters");
    expect(clearAll).toBeInTheDocument();

    fireEvent.click(clearAll);

    expect(setFilter).toHaveBeenCalled();
    expect(screen.queryByTitle("Clear search")).not.toBeInTheDocument();
    expect(screen.queryByTitle("Clear sorting")).not.toBeInTheDocument();
  });
});
