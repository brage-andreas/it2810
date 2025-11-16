import "@testing-library/jest-dom/vitest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CreateSongModal } from "../pages/SongListPage/CreateSongModal.tsx";

const mockCreateSong = vi.fn();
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

const renderCreateSongModal = (props = {}) => {
  return render(<CreateSongModal createSong={mockCreateSong} isOpen onClose={mockOnClose} {...props} />);
};

describe("CreateSongModal", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders a default modal", () => {
    mockUseQuery.mockReturnValue([{ data: { spotifyTrack: mockSpotifyTrack } }]);
    renderCreateSongModal();

    expect(screen.getByText("Add song")).toBeInTheDocument();
  });

  it("displays Spotify track info when a valid URL is entered", async () => {
    mockUseQuery.mockReturnValue([{ data: { spotifyTrack: mockSpotifyTrack } }]);
    renderCreateSongModal();

    const spotifyInput = screen.getByTestId("spotify-url-input");
    await userEvent.type(spotifyInput, "https://open.spotify.com/track/12345");

    expect(screen.getByTitle(/Test song preview/i)).toBeInTheDocument();
  });

  it("calls create and close functions when the form is submitted", async () => {
    mockUseQuery.mockReturnValue([{ data: { spotifyTrack: mockSpotifyTrack } }]);
    renderCreateSongModal();

    const spotifyInput = screen.getByTestId("spotify-url-input");
    const submitButton = screen.getByRole("button", { name: /Add song/i });

    await userEvent.type(spotifyInput, "https://open.spotify.com/track/12345");
    await userEvent.click(submitButton);

    // Verify that form is cleared after submission
    expect(spotifyInput).toHaveValue("");

    // Verify that the create functions and onClose were called
    expect(mockCreateSong).toHaveBeenCalled();
    expect(mockOnClose).toHaveBeenCalled();
  });

  it("shows errors when submitting an empty form", async () => {
    renderCreateSongModal();

    const submitButton = screen.getByRole("button", { name: /Add song/i });
    await userEvent.click(submitButton);

    expect(screen.getByText("Must be a valid URL")).toBeInTheDocument();
  });

  it("shows an error for an invalid Spotify URL", async () => {
    // If query doesn't return a track, the component sets an error
    mockUseQuery.mockReturnValue([{ data: null }]);

    renderCreateSongModal();

    const spotifyInput = screen.getByTestId("spotify-url-input");
    const submitButton = screen.getByRole("button", { name: /Add song/i });

    await userEvent.type(spotifyInput, "https://invalid-url.com/track/12345");
    await userEvent.click(submitButton);

    expect(await screen.findByText("Invalid Spotify URL")).toBeInTheDocument();
  });
});
