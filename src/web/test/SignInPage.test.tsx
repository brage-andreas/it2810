import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, type Mock, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import SignInPage from "../pages/SignInPage/SignInPage.tsx";
import { useSession } from "../session/use-session.ts";
import "@testing-library/jest-dom/vitest";

// Mock useSession
vi.mock("../session/use-session.ts", () => {
  return {
    useSession: vi.fn(),
  };
});

describe("SignInPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the sign-in form", () => {
    (useSession as Mock).mockReturnValue({
      status: "unauthenticated",
    });

    render(
      <MemoryRouter>
        <SignInPage />
      </MemoryRouter>
    );

    expect(screen.getByText("Sign in to RAYS")).toBeInTheDocument();
    expect(screen.getByLabelText("Username")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeInTheDocument();
  });

  it("submits form and calls session.login", async () => {
    const loginMock = vi.fn();

    (useSession as Mock).mockReturnValue({
      login: loginMock,
      status: "unauthenticated",
    });

    render(
      <MemoryRouter>
        <SignInPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText("Username"), { target: { value: "username" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "password" } });

    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

    await waitFor(() => {
      expect(loginMock).toHaveBeenCalledWith("username", "password");
    });
  });
});
