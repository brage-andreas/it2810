import { vi } from "vitest";
import { type SessionContextValue } from "../../session/SessionContext.tsx";

export const noopAsync: () => Promise<void> = async () => {
  // Intentionally left blank (no-op)
};

export const mockSessionAuthenticated: SessionContextValue = {
  login: vi.fn(noopAsync),
  logout: vi.fn(noopAsync),
  status: "authenticated",
  user: {
    avatarUri: "https://example.com/avatar.png",
    createdAt: new Date().toISOString(),
    displayName: "Test User",
    username: "testuser",
  },
};

export const mockSessionUnauthenticated: SessionContextValue = {
  login: vi.fn(noopAsync),
  logout: vi.fn(noopAsync),
  status: "unauthenticated",
  user: null,
};
