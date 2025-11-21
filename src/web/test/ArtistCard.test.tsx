import { cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { beforeEach, describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { PopularityColors } from "../utils/artist-colors.ts";
import { ArtistCard } from "../components/ArtistCard.tsx";
import { makeTestArtist } from "./test-helpers.ts";

describe("ArtistCard", () => {
  beforeEach(() => {
    render(
      <MemoryRouter>
        <ArtistCard artist={makeTestArtist()} />
      </MemoryRouter>
    );
  });

  it("renders a default card", () => {
    expect(screen.getByText("Test Artist")).toBeInTheDocument();
  });

  it("Links to the correct artist page", () => {
    expect(screen.getByRole("link")).toHaveAttribute("href", "/artist/1");
  });

  it("Displays correct color and label", () => {
    let bottomSection = screen.getByTestId("artist-card-bottom-section");
    expect(bottomSection).toHaveClass(PopularityColors.WorldKnown.bg);
    expect(bottomSection).toHaveTextContent("World known");

    cleanup();

    render(
      <MemoryRouter>
        <ArtistCard artist={makeTestArtist({ popularity: 74 })} />
      </MemoryRouter>
    );

    bottomSection = screen.getByTestId("artist-card-bottom-section");
    expect(bottomSection).toHaveClass(PopularityColors.Mainstream.bg);
    expect(bottomSection).toHaveTextContent("Mainstream");
  });

  it("Displays default color when no popularity", () => {
    cleanup();

    render(
      <MemoryRouter>
        <ArtistCard artist={makeTestArtist({ popularity: undefined })} />
      </MemoryRouter>
    );

    const bottomSection = screen.getByTestId("artist-card-bottom-section");
    expect(bottomSection).toHaveClass(PopularityColors.None.bg);
    expect(bottomSection).toHaveTextContent("");
  });
});
