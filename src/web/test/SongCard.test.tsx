import { cleanup, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { configureStore } from "@reduxjs/toolkit";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { SongCard } from "../components/SongCard";

export const mockStore = configureStore({
  reducer: {
    favorites: () => {
      return { ids: [] };
    },
  },
});

describe("SongCard", () => {
  beforeEach(() => {
    render(
      <MemoryRouter>
        <Provider store={mockStore}>
          <SongCard
            song={{
              artists: [],
              averageRating: 4.5,
              date: "2023-01-01",
              embedUrl: "https://example.com/embed",
              id: "1",
              reviews: [],
              thumbnailUrl: "https://example.com/thumbnail.jpg",
              title: "Test Song",
            }}
          />
        </Provider>
      </MemoryRouter>
    );
  });

  it("renders a default card", () => {
    expect(screen.getByText("Test Song")).toBeInTheDocument();
  });

  it("Links to the correct song page", () => {
    expect(screen.getByRole("link")).toHaveAttribute("href", "/song/1");
  });

  it("displays the correct average rating", () => {
    expect(screen.getByText("4.5")).toBeInTheDocument();
  });

  it("cards with one or less review has default color", () => {
    const card = screen.getByTestId("song-card-bottom-section");
    expect(card).toHaveClass("bg-zinc-600/10");
    const ratingElement = screen.getByText("4.5");
    expect(ratingElement).toHaveClass("text-zinc-700");

    cleanup();

    render(
      <MemoryRouter>
        <Provider store={mockStore}>
          <SongCard
            song={{
              artists: [],
              averageRating: 5,
              date: "2023-01-01",
              embedUrl: "https://example.com/embed",
              id: "1",
              reviews: [
                {
                  id: "1",
                  rating: 5,
                  songId: "123",
                  text: "Great song!",
                },
              ],
              thumbnailUrl: "https://example.com/thumbnail.jpg",
              title: "Test Song 2",
            }}
          />
        </Provider>
      </MemoryRouter>
    );

    const cardWithOneReview = screen.getByTestId("song-card-bottom-section");
    expect(cardWithOneReview).toHaveClass("bg-zinc-600/10");
    const ratingElementWithOneReview = screen.getByText("5.0");
    expect(ratingElementWithOneReview).toHaveClass("text-zinc-700");
  });

  it("cards with multiple reviews has highlighted color", () => {
    cleanup();

    render(
      <MemoryRouter>
        <Provider store={mockStore}>
          <SongCard
            song={{
              artists: [],
              averageRating: 4,
              date: "2023-01-01",
              embedUrl: "https://example.com/embed",
              id: "1",
              reviews: [
                {
                  id: "1",
                  rating: 4,
                  songId: "123",
                  text: "Good song!",
                },
                {
                  id: "2",
                  rating: 4,
                  songId: "123",
                  text: "Nice beat!",
                },
              ],
              thumbnailUrl: "https://example.com/thumbnail.jpg",
              title: "Test Song 3",
            }}
          />
        </Provider>
      </MemoryRouter>
    );

    const cardWithMultipleReviews = screen.getByTestId("song-card-bottom-section");
    expect(cardWithMultipleReviews).toHaveClass("bg-emerald-500/5");
    const ratingElementWithMultipleReviews = screen.getByText("4.0");
    expect(ratingElementWithMultipleReviews).toHaveClass("text-emerald-700");
  });
});
