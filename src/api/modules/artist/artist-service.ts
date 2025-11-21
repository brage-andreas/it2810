import { type Artist, type ArtistFilter, type ArtistPage } from "./artist-types.ts";
import { type ArtistRepository } from "./artist-repository.ts";
import { type ArtistId } from "../../types/id.ts";
import { NotFoundError } from "../error.ts";

export interface ArtistService {
  averageRatingById: (artistId: ArtistId) => Promise<null | number>;
  findById: (artistId: ArtistId) => Promise<Artist>;
  findMany: (filter: ArtistFilter, page: ArtistPage) => Promise<Array<Artist>>;
}

export const getArtistService = (artistRepository: ArtistRepository): ArtistService => {
  return {
    averageRatingById: async (artistId) => {
      const averageRating = await artistRepository.averageRatingById(artistId);

      return averageRating;
    },

    findById: async (artistId) => {
      const artist = await artistRepository.findById(artistId);

      if (!artist) {
        throw new NotFoundError(`Artist(ID=${artistId}) not found`);
      }

      return artist;
    },

    findMany: async (filter, page) => {
      const artists = await artistRepository.findMany(filter, page);

      return artists;
    },
  };
};
