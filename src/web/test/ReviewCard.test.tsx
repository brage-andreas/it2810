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
            songId: "123",
            text: "Great song!",
          }}
        />
      </MemoryRouter>
    );

    expect(screen.getByText("5 stars")).toBeInTheDocument();
    expect(screen.getByText("Great song!")).toBeInTheDocument();
  });
});
