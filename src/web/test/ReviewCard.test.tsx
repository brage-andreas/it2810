import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ReviewCard from "../components/ReviewCard";
import "@testing-library/jest-dom/vitest";

describe("ReviewCard", () => {
  it("renders a default card", () => {
    render(
      <ReviewCard
        review={{
          id: "1",
          rating: 5,
          songId: "123",
          text: "Great song!",
        }}
      />
    );

    expect(screen.getByText("Rating: 5/5")).toBeInTheDocument();
    expect(screen.getByText("Great song!")).toBeInTheDocument();
  });
});
