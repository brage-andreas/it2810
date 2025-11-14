import "@testing-library/jest-dom/vitest";
import { beforeEach, describe, expect, it, type Mock, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { useParams } from "react-router-dom";
import { useQuery } from "urql";
import ArtistPage from "../pages/ArtistPage";

// AI DECLARATION: Mock AI generated
vi.mock("react-router-dom", () => {
  return {
    Link: ({ children }: { children: React.ReactNode }) => {
      return <a>{children}</a>;
    },
    useParams: vi.fn(),
  };
});

vi.mock("urql", () => {
  return {
    useQuery: vi.fn(),
  };
});

vi.mock("../components/SongCard", () => {
  return {
    SongCard: ({ song }: { song: { name: string } }) => {
      return <div>SongCard: {song.name}</div>;
    },
  };
});

vi.mock("../client/queries", () => {
  return {
    queries: {
      artist: (id: string) => {
        return { id, query: "artist" };
      },
      songs: () => {
        return { query: "songs" };
      },
    },
  };
});

const mockedUseParams = useParams as Mock;
const mockedUseQuery = useQuery as Mock;

describe("ArtistPage", () => {
  beforeEach(() => {
    mockedUseParams.mockReturnValue({ id: "123" });
  });

  it("renders loading state", () => {
    mockedUseQuery.mockReturnValue([{ fetching: true }]);

    render(<ArtistPage />);

    expect(screen.getByText("Loading artist...")).toBeInTheDocument();
  });

  it("renders error state", () => {
    mockedUseQuery.mockReturnValueOnce([{ error: { message: "Oops" }, fetching: false }]);

    render(<ArtistPage />);

    expect(screen.getByText("Error loading artist: Oops")).toBeInTheDocument();
  });

  it("renders artist and songs", () => {
    // Artist query
    mockedUseQuery.mockReturnValueOnce([
      {
        data: {
          artist: {
            id: "123",
            imageUrl: "http://img",
            name: "Test Artist",
          },
        },
        fetching: false,
      },
    ]);

    // Songs query
    mockedUseQuery.mockReturnValueOnce([
      {
        data: {
          songs: {
            nodes: [
              { id: "1", name: "Song A" },
              { id: "2", name: "Song B" },
            ],
          },
        },
        fetching: false,
      },
    ]);

    render(<ArtistPage />);

    expect(screen.getByText("Test Artist")).toBeInTheDocument();
    expect(screen.getByText("SongCard: Song A")).toBeInTheDocument();
    expect(screen.getByText("SongCard: Song B")).toBeInTheDocument();
  });

  it("renders 'No songs found' when empty list is returned", () => {
    // Artist query
    mockedUseQuery.mockReturnValueOnce([
      {
        data: {
          artist: {
            id: "123",
            imageUrl: "http://img",
            name: "Test Artist",
          },
        },
        fetching: false,
      },
    ]);

    // Songs query
    mockedUseQuery.mockReturnValueOnce([
      {
        data: {
          songs: {
            nodes: [],
          },
        },
        fetching: false,
      },
    ]);

    render(<ArtistPage />);

    expect(screen.getByText("No songs found.")).toBeInTheDocument();
  });
});
