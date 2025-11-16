import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import * as SessionHook from "../session/use-session.ts";
import Navbar from "../components/Navbar.tsx";
import "@testing-library/jest-dom/vitest";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mockSession(value: any) {
  vi.spyOn(SessionHook, "useSession").mockReturnValue(value);
}

// This is to avoid error "ResizeObserver is not defined".
// Gotten from https://www.abdmmar.com/blog/integration-test-in-react/
const ResizeObserverMock = vi.fn(() => {
  return {
    disconnect: vi.fn(),
    observe: vi.fn(),
    unobserve: vi.fn(),
  };
});

vi.stubGlobal("ResizeObserver", ResizeObserverMock);

describe("Navbar", () => {
  beforeEach(() => {
    mockSession("");
  });

  const renderNavbar = (path = "/") => {
    return render(
      <MemoryRouter initialEntries={[path]}>
        <Navbar />
      </MemoryRouter>
    );
  };

  it("renders default navbar", () => {
    renderNavbar();

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Songs")).toBeInTheDocument();
    expect(screen.getByText("Artists")).toBeInTheDocument();
    expect(screen.getByText("Leaderboard")).toBeInTheDocument();
  });

  it("shows Sign in and Register when unauthenticated", () => {
    mockSession({ status: "unauthenticated" });

    renderNavbar();

    expect(screen.getByText("Sign in")).toBeInTheDocument();
    expect(screen.getByText("Register")).toBeInTheDocument();
  });

  it("shows user menu when authenticated", () => {
    mockSession({
      logout: vi.fn(),
      status: "authenticated",
      user: {
        avatarUri: "test.png",
        displayName: "Test User",
        username: "testuser",
      },
    });

    renderNavbar();

    expect(screen.getByTestId("user-menu")).toBeInTheDocument();
  });

  it("calls logout when clicking Sign out", async () => {
    const logout = vi.fn();

    mockSession({
      logout,
      status: "authenticated",
      user: {
        avatarUri: "test.png",
        displayName: "Test User",
        username: "testuser",
      },
    });

    renderNavbar();

    fireEvent.click(screen.getByTestId("user-menu"));

    const signOutItem = await screen.findByText("Sign out");
    fireEvent.click(signOutItem);

    expect(logout).toHaveBeenCalled();
  });
});
