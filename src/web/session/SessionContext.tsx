import { createContext } from "react";
import { type User } from "../types/client-graphql-types.ts";

export interface SessionContextValue {
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  status: SessionStatus;
  user: null | SessionUser;
}

export type SessionStatus = "authenticated" | "loading" | "unauthenticated";

export type SessionUser = Pick<User, "avatarUri" | "createdAt" | "displayName" | "username">;

export const SessionContext = createContext<null | SessionContextValue>(null);
