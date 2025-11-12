import { type Request, type Response } from "express";
import { extractAccessToken, getCookie, verifyAccessToken } from "../auth.ts";
import { getReviewRepository } from "./review/review-repository.ts";
import { getArtistRepository } from "./artist/artist-repository.ts";
import { getSpotifyService } from "./spotify/spotify-service.ts";
import { getReviewService } from "./review/review-service.ts";
import { getSongRepository } from "./song/song-repository.ts";
import { getArtistService } from "./artist/artist-service.ts";
import { getUserRepository } from "./user/user-repository.ts";
import { getReviewLoader } from "./review/review-loader.ts";
import { getSongService } from "./song/song-service.ts";
import { getUserService } from "./user/user-service.ts";
import { type User } from "./user/user-types.ts";
import { UsernameSchema } from "../types/id.ts";
import { prisma } from "../db/prisma.ts";

interface ContextParams {
  req: Request;
  res: Response;
}

export const createContext = async (input?: ContextParams) => {
  const req = input?.req ?? null;
  const res = input?.res ?? null;

  const artistRepository = getArtistRepository(prisma);
  const reviewRepository = getReviewRepository(prisma);
  const songRepository = getSongRepository(prisma);
  const userRepository = getUserRepository(prisma);

  const artistService = getArtistService(artistRepository);
  const reviewService = getReviewService(reviewRepository, songRepository, userRepository);
  const songService = getSongService(songRepository);
  const spotifyService = getSpotifyService();
  const userService = getUserService(userRepository);

  const service = {
    artist: artistService,
    review: reviewService,
    song: songService,
    spotify: spotifyService,
    user: userService,
  };

  const loader = {
    review: getReviewLoader(reviewService),
  };

  const token = input?.req && extractAccessToken(input.req);
  let user: null | User = null;

  if (token) {
    const payload = await verifyAccessToken(token).catch(() => {
      return null;
    });

    if (payload) {
      const username = UsernameSchema.parse(payload.sub);

      user = await userService.getByUsername(username).catch(() => {
        return null;
      });

      // The user cannot be found so we deem the token invalid.
      if (!user) {
        res?.setHeader("Set-Cookie", getCookie("", 0));
      }
    }
  }

  return {
    loader,
    req,
    res,
    service,
    user,
  };
};

export type Ctx = Awaited<ReturnType<typeof createContext>>;
