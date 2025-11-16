import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FavoriteButton } from "../components/FavoriteButton.tsx";
import "@testing-library/jest-dom/vitest";

vi.mock("@tabler/icons-react", () => {
  return {
    IconHeart: () => {
      return <svg data-testid="heart-outline" />;
    },
    IconHeartFilled: () => {
      return <svg data-testid="heart-filled" />;
    },
  };
});

describe("FavoriteButton", () => {
  it("renders an outlined heart when not favorite", () => {
    render(
      <FavoriteButton
        isFavorite={false}
        onClick={() => {
          /* empty */
        }}
      />
    );

    expect(screen.getByTestId("heart-outline")).toBeInTheDocument();
    expect(screen.queryByTestId("heart-filled")).not.toBeInTheDocument();
    expect(screen.getByTitle("Add to favorites")).toBeInTheDocument();
  });

  it("renders a filled heart when favorite", () => {
    render(
      <FavoriteButton
        isFavorite={true}
        onClick={() => {
          /* empty */
        }}
      />
    );

    expect(screen.getByTestId("heart-filled")).toBeInTheDocument();
    expect(screen.queryByTestId("heart-outline")).not.toBeInTheDocument();
    expect(screen.getByTitle("Remove from favorites")).toBeInTheDocument();
  });

  it("calls toggle when clicked", () => {
    const toggleMock = vi.fn();
    render(<FavoriteButton isFavorite={false} onClick={toggleMock} />);

    const button = screen.getByRole("button", { name: /add to favorites/i });
    fireEvent.click(button);

    expect(toggleMock).toHaveBeenCalledTimes(1);
  });
});
