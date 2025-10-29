import { getReviewRepository } from "./review/review-repository.ts";
import { getArtistRepository } from "./artist/artist-repository.ts";
import { getSpotifyService } from "./spotify/spotify-service.ts";
import { getReviewService } from "./review/review-service.ts";
import { getSongRepository } from "./song/song-repository.ts";
import { getArtistService } from "./artist/artist-service.ts";
import { getReviewLoader } from "./review/review-loader.ts";
import { getSongService } from "./song/song-service.ts";
import { prisma } from "../db/prisma.ts";

export const createContext = () => {
  const artistRepository = getArtistRepository(prisma);
  const songRepository = getSongRepository(prisma);
  const reviewRepository = getReviewRepository(prisma);

  const artistService = getArtistService(artistRepository);
  const songService = getSongService(songRepository);
  const reviewService = getReviewService(reviewRepository, songRepository);
  const spotifyService = getSpotifyService();

  const service = {
    artist: artistService,
    review: reviewService,
    song: songService,
    spotify: spotifyService,
  };

  const loader = {
    review: getReviewLoader(reviewService),
  };

  return {
    loader,
    service,
  };
};

export type Ctx = ReturnType<typeof createContext>;
