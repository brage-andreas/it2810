import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import "@testing-library/jest-dom/vitest";
import ReviewCard from "../components/ReviewCard";

describe("ReviewCard", () => {
  it("renders a default card", () => {
    render(
      <MemoryRouter>
        <ReviewCard
          review={{
            id: "1",
            rating: 5,
            song: {
              audioPreviewUrl: null,
              averageRating: 3,
              date: new Date().toISOString(),
              embedUrl: "",
              id: "123",
              thumbnailUrl: "",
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
