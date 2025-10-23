import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { CreateReviewModal } from "../components/CreateReviewModal";

const mockCreateSong = vi.fn();
const mockCreateReview = vi.fn();
const mockOnClose = vi.fn();

const mockSpotifyTrack = vi.hoisted(() => {
  return {
    artists: ["Test Artist"],
    embedUrl: "https://open.spotify.com/embed/track/spotify123",
    id: "spotify123",
    title: "Test Song",
  };
});

const mockUseQuery = vi.fn();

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
    <CreateReviewModal
      createReview={mockCreateReview}
      createSong={mockCreateSong}
      isOpen
      onClose={mockOnClose}
      {...props}
    />
  );
};

describe("CreateReviewModal", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders a default modal", () => {
    mockUseQuery.mockReturnValue([{ data: { spotifyTrack: mockSpotifyTrack } }]);
    renderCreateReviewModal();

    expect(screen.getByText("Create a review")).toBeInTheDocument();
  });

  it("displays Spotify track info when a valid URL is entered", async () => {
    mockUseQuery.mockReturnValue([{ data: { spotifyTrack: mockSpotifyTrack } }]);
    renderCreateReviewModal();

    const spotifyInput = screen.getByTestId("spotify-url-input");
    await userEvent.type(spotifyInput, "https://open.spotify.com/track/12345");

    expect(screen.getByTitle(/Test song preview/i)).toBeInTheDocument();
  });

  it("calls create and close functions when the form is submitted", async () => {
    mockUseQuery.mockReturnValue([{ data: { spotifyTrack: mockSpotifyTrack } }]);
    renderCreateReviewModal();

    const spotifyInput = screen.getByTestId("spotify-url-input");
    const reviewTextArea = screen.getByTestId("review-textarea");
    const ratingInput = screen.getByTestId("rating-input");
    const submitButton = screen.getByRole("button", { name: /submit/i });

    await userEvent.type(spotifyInput, "https://open.spotify.com/track/12345");
    await userEvent.type(reviewTextArea, "Great song!");
    await userEvent.type(ratingInput, "5");
    await userEvent.click(submitButton);

    // Verify that form is cleared after submission
    expect(spotifyInput).toHaveValue("");
    expect(reviewTextArea).toHaveValue("");
    expect(ratingInput).toHaveValue(null);

    // Verify that the create functions and onClose were called
    expect(mockCreateSong).toHaveBeenCalled();
    expect(mockCreateReview).toHaveBeenCalled();
    expect(mockOnClose).toHaveBeenCalled();
  });

  it("shows errors when submitting an empty form", async () => {
    renderCreateReviewModal();

    const submitButton = screen.getByRole("button", { name: /submit/i });
    await userEvent.click(submitButton);

    expect(screen.getByText("Must be a valid URL")).toBeInTheDocument();
    expect(screen.getByText("Rating is required")).toBeInTheDocument();
  });

  it("shows an error for an invalid Spotify URL", async () => {
    // If query doesn't return a track, the component sets an error
    mockUseQuery.mockReturnValue([{ data: null }]);

    renderCreateReviewModal();

    const spotifyInput = screen.getByTestId("spotify-url-input");
    const ratingInput = screen.getByTestId("rating-input");
    const submitButton = screen.getByRole("button", { name: /submit/i });

    await userEvent.type(spotifyInput, "https://invalid-url.com/track/12345");
    await userEvent.type(ratingInput, "4");
    await userEvent.click(submitButton);

    expect(await screen.findByText("Invalid Spotify URL")).toBeInTheDocument();
  });
});
