import { cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { beforeEach, describe, expect, it } from "vitest";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { ReviewColors } from "../utils/review-colors.ts";
import { SongCard } from "../components/SongCard.tsx";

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
    expect(card).toHaveClass(ReviewColors.None.bg);
    const ratingElement = screen.getByText("4.5");
    expect(ratingElement).toHaveClass(ReviewColors.None.text);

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
                  song: {
                    id: "123",
                  },
                  text: "Great song!",
                  user: {
                    avatarUri: "",
                    createdAt: new Date().toISOString(),
                    displayName: "Test User",
                    username: "testuser",
                  },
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
    expect(cardWithOneReview).toHaveClass(ReviewColors.None.bg);
    const ratingElementWithOneReview = screen.getByText("5.0");
    expect(ratingElementWithOneReview).toHaveClass(ReviewColors.None.text);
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
                  song: {
                    id: "123",
                  },
                  text: "Good song!",
                  user: {
                    avatarUri: "",
                    createdAt: new Date().toISOString(),
                    displayName: "Test User",
                    username: "testuser",
                  },
                },
                {
                  id: "2",
                  rating: 4,
                  song: {
                    id: "123",
                  },
                  text: "Nice beat!",
                  user: {
                    avatarUri: "",
                    createdAt: new Date().toISOString(),
                    displayName: "Test User",
                    username: "testuser",
                  },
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
    expect(cardWithMultipleReviews).toHaveClass(ReviewColors.MostlyPositive.bg);
    const ratingElementWithMultipleReviews = screen.getByText("4.0");
    expect(ratingElementWithMultipleReviews).toHaveClass(ReviewColors.MostlyPositive.text);
  });
});
