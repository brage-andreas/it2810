import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CombinedError } from "urql";
import { ArtistList } from "../components/ArtistList.tsx";
import { makeTestArtist } from "./test-helpers.ts";

// Mock ArtistCard to avoid rendering full component
vi.mock("../components/ArtistCard.tsx", () => {
  return {
    ArtistCard: ({ artist }: { artist: { id: string } }) => {
      return <div data-testid={`artist-card-${artist.id}`}>{artist.id}</div>;
    },
  };
});

vi.mock("../components/SongCard.tsx", () => {
  return {
    SongCardSkeleton: () => {
      return <div data-testid="skeleton" />;
    },
  };
});

describe("ArtistList", () => {
  const mockArtist = makeTestArtist();

  it("renders network error state", () => {
    const error = new CombinedError({
      graphQLErrors: [],
      networkError: new Error("Error"),
      response: null,
    });

    render(
      <ArtistList
        artists={[]}
        error={error}
        fetching={false}
        hasNextPage={false}
        initialFetching={false}
        onLoadMore={() => {
          /* empty */
        }}
      />
    );

    expect(screen.getByText("Failed to connect to our outstandingly awesome server.")).toBeInTheDocument();
    expect(screen.getByText("Check your internet connection and try again.")).toBeInTheDocument();
  });

  it("renders generic error state", () => {
    const error = new CombinedError({
      graphQLErrors: [new Error("Error")],
      networkError: undefined,
      response: null,
    });

    render(
      <ArtistList
        artists={[]}
        error={error}
        fetching={false}
        hasNextPage={false}
        initialFetching={false}
        onLoadMore={() => {
          /* empty */
        }}
      />
    );

    expect(screen.getByText("Something went wrong...")).toBeInTheDocument();
    expect(screen.getByText("Oopsie. Try again later.")).toBeInTheDocument();
  });

  it("renders empty state when no artists and not fetching", () => {
    render(
      <ArtistList
        artists={[]}
        error={undefined}
        fetching={false}
        hasNextPage={false}
        initialFetching={false}
        onLoadMore={() => {
          /* empty */
        }}
      />
    );

    expect(screen.getByText("No artists found.")).toBeInTheDocument();
    expect(screen.getByText("Try adjusting your search.")).toBeInTheDocument();
  });

  it("renders artist cards when artists exist", () => {
    render(
      <ArtistList
        artists={[mockArtist]}
        error={undefined}
        fetching={false}
        hasNextPage={false}
        initialFetching={false}
        onLoadMore={() => {
          /* empty */
        }}
      />
    );

    expect(screen.getByTestId("artist-card-1")).toBeInTheDocument();
  });

  it("renders the correct amount skeletons when fetching", () => {
    render(
      <ArtistList
        artists={[]}
        error={undefined}
        fetching={true}
        hasNextPage={false}
        initialFetching={false}
        onLoadMore={() => {
          /* empty */
        }}
      />
    );

    const skeletons = screen.queryAllByTestId("skeleton");

    expect(skeletons[0]).toBeInTheDocument();
    expect(skeletons).toHaveLength(9);
  });
});
