import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, type Mock, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { useMutation, useQuery } from "urql";
import RegisterPage from "../pages/RegisterPage/RegisterPage.tsx";
import { useSession } from "../session/use-session.ts";
import "@testing-library/jest-dom/vitest";

vi.mock("../session/use-session.ts", () => {
  return {
    useSession: vi.fn(),
  };
});

vi.mock("urql", () => {
  return {
    useMutation: vi.fn(),
    useQuery: vi.fn(),
  };
});

describe("RegisterPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (useSession as Mock).mockReturnValue({ status: "unauthenticated" });
    (useQuery as Mock).mockReturnValue([{ data: null, fetching: false }]);
  });

  it("renders all inputs", () => {
    (useMutation as Mock).mockReturnValue([null, vi.fn()]);

    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>
    );

    expect(screen.getByTestId("register-username")).toBeInTheDocument();
    expect(screen.getByTestId("register-display-name")).toBeInTheDocument();
    expect(screen.getByTestId("register-password")).toBeInTheDocument();
    expect(screen.getByTestId("register-submit")).toBeInTheDocument();
  });

  it("submits and calls registerUser + session.login", async () => {
    const registerMock = vi.fn().mockResolvedValue({});
    const loginMock = vi.fn();

    (useSession as Mock).mockReturnValue({
      login: loginMock,
      status: "unauthenticated",
    });

    (useMutation as Mock).mockReturnValue([null, registerMock]);

    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByTestId("register-username"), { target: { value: "testuser" } });
    fireEvent.change(screen.getByTestId("register-display-name"), { target: { value: "Test User" } });
    fireEvent.change(screen.getByTestId("register-password"), { target: { value: "password" } });

    fireEvent.click(screen.getByTestId("register-submit"));

    await waitFor(() => {
      expect(registerMock).toHaveBeenCalledWith({
        input: {
          displayName: "Test User",
          password: "password",
          username: "testuser",
        },
      });
    });

    expect(loginMock).toHaveBeenCalledWith("testuser", "password");
  });

  it("shows error if username is taken", async () => {
    (useMutation as Mock).mockReturnValue([null, vi.fn()]);

    // Simulates choosing a username that already exists
    (useQuery as Mock).mockReturnValue([{ data: { usernameExists: true }, fetching: false }]);

    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByTestId("register-username"), { target: { value: "takenname" } });

    await waitFor(() => {
      expect(screen.getByText("Username is not available.")).toBeInTheDocument();
    });
  });
});
