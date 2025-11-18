import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import "@testing-library/jest-dom/vitest";
import ReviewCard from "../components/ReviewCard.tsx";

describe("ReviewCard", () => {
  it("renders a default card", () => {
    render(
      <MemoryRouter>
        <ReviewCard
          review={{
            createdAt: new Date().toISOString(),
            id: "1",
            rating: 5,
            song: {
              artists: [
                {
                  createdAt: new Date().toISOString(),
                  genres: [],
                  id: "artist1",
                  imageUrl: "",
                  name: "Artist 1",
                  popularity: 0,
                },
              ],
              averageRating: 3,
              createdAt: new Date().toISOString(),
              id: "123",
              imageUrl: "",
              popularity: 20,
              previewUrl: null,
              releasedAt: new Date().toISOString(),
              reviewCount: 1,
              title: "",
            },
            text: "Great song!",
            user: {
              avatarUri: "",
              createdAt: new Date().toISOString(),
              displayName: "Test User",
              username: "testuser",
            },
          }}
        />
      </MemoryRouter>
    );

    expect(screen.getByText("5 stars")).toBeInTheDocument();
    expect(screen.getByText("Great song!")).toBeInTheDocument();
  });
});
