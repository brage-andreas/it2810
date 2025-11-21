import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { LeaderboardPage } from "../pages/Leaderboard/Leaderboard.tsx";
import { createMockLeaderboardUser } from "./test-helpers.ts";

const mockUseQuery = vi.fn();
vi.mock("urql", () => {
  return {
    useQuery: (...args: Array<unknown>) => {
      return mockUseQuery(...args);
    },
  };
});

describe("LeaderboardPage", () => {
  it("renders podium and user list with users with most reviews in podium", () => {
    const mockUserMostReviews = createMockLeaderboardUser({}, 50);
    const mockUserSecondMostReviews = createMockLeaderboardUser({}, 30);
    const mockUserThirdMostReviews = createMockLeaderboardUser({}, 20);
    const mockUserFewReviews = createMockLeaderboardUser({}, 5);
    const mockUserNoReviews = createMockLeaderboardUser({}, 0);
    const mockUsers = [
      mockUserMostReviews,
      mockUserSecondMostReviews,
      mockUserThirdMostReviews,
      mockUserFewReviews,
      mockUserNoReviews,
    ];

    mockUseQuery.mockReturnValue([
      {
        data: {
          users: {
            nodes: mockUsers,
            pageInfo: { endCursor: null, hasNextPage: false },
          },
        },
        error: undefined,
        fetching: false,
      },
    ]);

    render(
      <MemoryRouter>
        <LeaderboardPage />
      </MemoryRouter>
    );

    const podiumSection = screen.getByTestId("leaderboard-podium");

    expect(podiumSection).toBeInTheDocument();

    expect(
      within(podiumSection).getByRole("link", { name: new RegExp(mockUserMostReviews.username, "i") })
    ).toBeInTheDocument();

    expect(
      within(podiumSection).getByRole("link", { name: new RegExp(mockUserSecondMostReviews.username, "i") })
    ).toBeInTheDocument();

    expect(
      within(podiumSection).getByRole("link", { name: new RegExp(mockUserThirdMostReviews.username, "i") })
    ).toBeInTheDocument();

    expect(
      within(podiumSection).queryByRole("link", { name: new RegExp(mockUserFewReviews.username, "i") })
    ).not.toBeInTheDocument();

    expect(
      within(podiumSection).queryByRole("link", { name: new RegExp(mockUserNoReviews.username, "i") })
    ).not.toBeInTheDocument();

    const userListSection = screen.getByTestId("leaderboard-userlist");

    expect(
      within(userListSection).getByRole("link", { name: new RegExp(mockUserFewReviews.username, "i") })
    ).toBeInTheDocument();

    expect(
      within(userListSection).getByRole("link", { name: new RegExp(mockUserNoReviews.username, "i") })
    ).toBeInTheDocument();

    expect(
      within(userListSection).queryByRole("link", { name: new RegExp(mockUserMostReviews.username, "i") })
    ).not.toBeInTheDocument();

    expect(
      within(userListSection).queryByRole("link", { name: new RegExp(mockUserSecondMostReviews.username, "i") })
    ).not.toBeInTheDocument();

    expect(
      within(userListSection).queryByRole("link", { name: new RegExp(mockUserThirdMostReviews.username, "i") })
    ).not.toBeInTheDocument();
  });
});
