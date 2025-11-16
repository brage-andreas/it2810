import { type ReactNode, useEffect, useState } from "react";
import { useMutation, useQuery } from "urql";
import { SessionContext, type SessionStatus, type SessionUser } from "./SessionContext.tsx";
import { type MeQuery } from "../types/client-graphql-types.ts";
import { setFavorites } from "../state/favorites-slice.ts";
import { mutations } from "../client/mutations.ts";
import { useAppDispatch } from "../state/hooks.ts";
import { queries } from "../client/queries.ts";

type RelaxedMeResult = Omit<NonNullable<MeQuery["me"]>, "__typename" | "favoriteSongIds">;

const mapMeResultToSessionUser = (user: RelaxedMeResult): SessionUser => {
  return {
    avatarUri: user.avatarUri,
    createdAt: user.createdAt,
    displayName: user.displayName,
    username: user.username,
  };
};

export function SessionProvider({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();

  const [status, setStatus] = useState<SessionStatus>("loading");
  const [user, setUser] = useState<null | SessionUser>(null);

  const [, loginMutation] = useMutation(mutations.login);
  const [, logoutMutation] = useMutation(mutations.logout);

  const [meResult] = useQuery(queries.me());

  useEffect(() => {
    if (meResult.fetching) {
      return;
    }

    if (meResult.error || !meResult.data?.me) {
      dispatch(setFavorites([]));

      setUser(null);
      setStatus("unauthenticated");

      return;
    }

    setUser(mapMeResultToSessionUser(meResult.data.me));
    dispatch(setFavorites(meResult.data.me.favoriteSongIds));
    setStatus("authenticated");
  }, [meResult.fetching, meResult.error, meResult.data, dispatch]);

  const login = async (username: string, password: string) => {
    const loginResult = await loginMutation({ input: { password, username } });

    if (loginResult.error || !loginResult.data?.login) {
      throw new Error(loginResult.error?.message ?? "Login failed");
    }

    setUser(mapMeResultToSessionUser(loginResult.data.login));
    dispatch(setFavorites(loginResult.data.login.favoriteSongIds));
    setStatus("authenticated");
  };

  const logout = async () => {
    const logoutResult = await logoutMutation({});

    if (logoutResult.error || !logoutResult.data?.logout) {
      throw new Error(logoutResult.error?.message ?? "Logout failed");
    }

    setUser(null);
    dispatch(setFavorites([]));
    setStatus("unauthenticated");
  };

  return (
    <SessionContext.Provider
      value={{
        login,
        logout,
        status,
        user,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}
