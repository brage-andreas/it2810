import "@testing-library/jest-dom/vitest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CreateReviewModal } from "../pages/SongPage/CreateReviewModal.tsx";
import { type Song } from "../types/client-graphql-types.ts";

const mockCreateReview = vi.fn();
const mockOnClose = vi.fn();

const mockUseQuery = vi.fn();

const mockSong: Song = {
  artists: [],
  averageRating: 4.5,
  createdAt: "2023-01-01",
  id: "1",
  imageUrl: "https://example.com/thumbnail.jpg",
  popularity: 50,
  releasedAt: "2023-01-01",
  reviewCount: 0,
  reviews: [],
  title: "Test Song",
};

vi.mock("urql", () => {
  return {
    useQuery: (...args: Array<unknown>) => {
      return mockUseQuery(...args);
    },
  };
});

// --- Mock useDebounce so it returns immediately
vi.mock("use-debounce", () => {
  return {
    useDebounce: (value: unknown) => {
      return [value];
    },
  };
});

const renderCreateReviewModal = (props = {}) => {
  return render(
    <CreateReviewModal createReview={mockCreateReview} isOpen onClose={mockOnClose} {...props} song={mockSong} />
  );
};

describe("CreateReviewModal", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders a default modal", () => {
    renderCreateReviewModal();

    expect(screen.getByText(`Review ${mockSong.title}`)).toBeInTheDocument();
  });

  it("calls create and close functions when the form is submitted", async () => {
    renderCreateReviewModal();

    const reviewTextArea = screen.getByTestId("review-textarea");
    const ratingInput = screen.getByTestId("rating-input");
    const submitButton = screen.getByRole("button", { name: /submit/i });

    await userEvent.type(reviewTextArea, "Great song!");
    await userEvent.type(ratingInput, "5");
    await userEvent.click(submitButton);

    // Verify that form is cleared after submission
    expect(reviewTextArea).toHaveValue("");
    expect(ratingInput).toHaveValue(null);

    // Verify that the create functions and onClose were called
    expect(mockCreateReview).toHaveBeenCalled();
    expect(mockOnClose).toHaveBeenCalled();
  });

  it("shows errors when submitting an empty form", async () => {
    renderCreateReviewModal();

    const submitButton = screen.getByRole("button", { name: /submit/i });
    await userEvent.click(submitButton);

    expect(screen.getByText("Rating is required")).toBeInTheDocument();
  });
});
