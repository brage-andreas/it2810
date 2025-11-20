import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import ReviewCard from "../components/ReviewCard.tsx";

const mockUseQuery = vi.fn();
const mockExecuteMutation = vi.fn();
const mockUseMutation = vi.fn().mockReturnValue([
  {
    data: null,
    error: null,
    fetching: false,
  },
  mockExecuteMutation,
]);

vi.mock("urql", () => {
  return {
    useMutation: (...args: Array<unknown>) => {
      return mockUseMutation(...args);
    },
    useQuery: (...args: Array<unknown>) => {
      return mockUseQuery(...args);
    },
  };
});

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
