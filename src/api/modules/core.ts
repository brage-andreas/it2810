import { type Request, type Response } from "express";
import { type ArtistRepository, getArtistRepository } from "./artist/artist-repository.ts";
import { getReviewRepository, type ReviewRepository } from "./review/review-repository.ts";
import { extractAccessToken, getCookie, verifyAccessToken } from "../auth/index.ts";
import { getSongRepository, type SongRepository } from "./song/song-repository.ts";
import { getUserRepository, type UserRepository } from "./user/user-repository.ts";
import { getSpotifyService } from "./spotify/spotify-service.ts";
import { type UserWithFavorites } from "./user/user-types.ts";
import { getArtistService } from "./artist/artist-service.ts";
import { getReviewService } from "./review/review-service.ts";
import { getReviewLoader } from "./review/review-loader.ts";
import { getSongService } from "./song/song-service.ts";
import { getUserService } from "./user/user-service.ts";
import { UsernameSchema } from "../types/id.ts";
import { prisma } from "../db/prisma.ts";

interface ContextParams {
  repositories?: Partial<{
    artist: ArtistRepository;
    review: ReviewRepository;
    song: SongRepository;
    user: UserRepository;
  }>;
  req?: Request;
  res?: Response;
}

export const createContext = async (input?: ContextParams) => {
  const req = input?.req ?? null;
  const res = input?.res ?? null;

  const artistRepository = input?.repositories?.artist ?? getArtistRepository(prisma);
  const reviewRepository = input?.repositories?.review ?? getReviewRepository(prisma);
  const songRepository = input?.repositories?.song ?? getSongRepository(prisma);
  const userRepository = input?.repositories?.user ?? getUserRepository(prisma);

  const artistService = getArtistService(artistRepository);
  const reviewService = getReviewService(reviewRepository, songRepository, userRepository);
  const songService = getSongService(songRepository);
  const spotifyService = getSpotifyService();
  const userService = getUserService(userRepository, songRepository);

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
  let user: null | UserWithFavorites = null;

  if (token) {
    const payload = await verifyAccessToken(token).catch(() => {
      return null;
    });

    if (payload) {
      const username = UsernameSchema.parse(payload.sub);

      user = await userService.getByUsernameWithFavorites(username).catch(() => {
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
