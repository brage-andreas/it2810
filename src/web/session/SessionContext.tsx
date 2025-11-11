import { createContext } from "react";
import { type User } from "../../types/client.ts";

export type SessionStatus = "authenticated" | "loading" | "unauthenticated";

export type SessionUser = Pick<User, "avatarUri" | "createdAt" | "displayName" | "username">;

interface SessionContextValue {
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  status: SessionStatus;
  user: null | SessionUser;
}

export const SessionContext = createContext<null | SessionContextValue>(null);
