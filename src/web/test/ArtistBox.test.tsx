import { cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { getReviewColorScheme, ReviewColors } from "../utils/review-colors.ts";
import { ArtistBox } from "../pages/ArtistPage/ArtistBox.tsx";
import { makeTestArtist } from "./test-helpers.ts";

describe("ArtistBox", () => {
  it("renders a default artistbox", () => {
    const testArtist = makeTestArtist();

    render(
      <ArtistBox artist={testArtist} colors={getReviewColorScheme(testArtist.averageRating, testArtist.songCount)} />
    );

    expect(screen.getByText("Test Artist")).toBeInTheDocument();
    expect(screen.getByText("4 songs cataloged")).toBeInTheDocument();
    expect(screen.getByText("4.5")).toBeInTheDocument();
    expect(screen.getByText("Pop")).toBeInTheDocument();
    expect(screen.getByText(/of 5 stars/i)).toHaveClass(ReviewColors.Positive.dimmed);
    expect(screen.getByAltText(`Image of ${testArtist.name}`)).toBeInTheDocument();
  });

  it("display correctly for artist without average rating", () => {
    const testArtist = makeTestArtist({ averageRating: null, songCount: 0 });

    render(
      <ArtistBox artist={testArtist} colors={getReviewColorScheme(testArtist.averageRating, testArtist.songCount)} />
    );

    const reviewText = screen.getByText(/No reviews yet/i);

    expect(reviewText).toBeInTheDocument();
    expect(reviewText).toHaveClass(ReviewColors.None.dimmed);
  });

  it("shows more genres badge when more than 4 genres", () => {
    const sixGenreArtist = makeTestArtist({ genres: ["pop", "rock", "ska", "metal", "rnb", "drumnbass"] });

    render(
      <ArtistBox
        artist={sixGenreArtist}
        colors={getReviewColorScheme(sixGenreArtist.averageRating, sixGenreArtist.songCount)}
      />
    );

    expect(screen.getByText("Rnb")).toBeInTheDocument();
    expect(screen.queryByText("Drumnbass")).not.toBeInTheDocument();
    expect(screen.getByText("+1 more")).toBeInTheDocument();

    cleanup();

    const fiveGenreArtist = makeTestArtist({ genres: ["pop", "rock", "ska", "metal", "rnb"] });

    render(
      <ArtistBox
        artist={fiveGenreArtist}
        colors={getReviewColorScheme(fiveGenreArtist.averageRating, fiveGenreArtist.songCount)}
      />
    );

    expect(screen.getByText("Rnb")).toBeInTheDocument();
    expect(screen.queryByText("more")).not.toBeInTheDocument();
  });
});
