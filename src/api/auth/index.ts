import { type JWTPayload, jwtVerify, SignJWT } from "jose";
import { type Request } from "express";
import { serialize } from "cookie";
import z from "zod";
import { UserWithFavoritesSchema } from "../modules/user/user-types.ts";
import { JWT_SECRET } from "../env.ts";

const ENCODED_JWT_SECRET = new TextEncoder().encode(JWT_SECRET);
const EXPIRATION_TIME = "1d";
const ALGORITHM = "HS256";
const COOKIE_ACCESS_TOKEN_REGEX = /access_token=(?<token>[^;]+)/;
const ONE_DAY_IN_SECONDS = 60 * 60 * 24;

export const createAccessToken = async (sub: string) => {
  return await new SignJWT({ sub })
    .setProtectedHeader({ alg: ALGORITHM, typ: "JWT" })
    .setIssuedAt()
    .setExpirationTime(EXPIRATION_TIME)
    .sign(ENCODED_JWT_SECRET);
};

type AccessTokenPayload = JWTPayload & Required<Pick<JWTPayload, "exp" | "iat" | "sub">>;

export const verifyAccessToken = async (accessToken: string) => {
  const { payload } = await jwtVerify<AccessTokenPayload>(accessToken, ENCODED_JWT_SECRET);

  return payload;
};

export const AuthResponseSchema = z.object({
  token: z.string(),
  user: UserWithFavoritesSchema,
});

export type AuthResponse = z.infer<typeof AuthResponseSchema>;

export const extractAccessToken = (req: Request) => {
  const authHeader = req.headers.authorization;

  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.split(" ")[1];

    return token || null;
  }

  const cookie = req.headers.cookie;

  if (cookie) {
    const match = COOKIE_ACCESS_TOKEN_REGEX.exec(cookie);

    if (match?.groups?.token) {
      return match.groups.token;
    }
  }

  return null;
};

export const getCookie = (token: string, maxAge = ONE_DAY_IN_SECONDS) => {
  return serialize("access_token", token, {
    httpOnly: true,
    maxAge,
    path: "/",
    sameSite: "lax",
  });
};
