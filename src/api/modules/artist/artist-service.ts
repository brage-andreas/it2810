import { type Artist, type ArtistFilter, type ArtistId } from "./artist-types.ts";
import { type ArtistRepository } from "./artist-repository.ts";
import { type Page } from "../../../types/pagination.ts";
import { NotFoundError } from "../error.ts";

export interface ArtistService {
  findById: (artistId: ArtistId) => Promise<Artist>;
  findMany: (filter: ArtistFilter, page: Page) => Promise<Array<Artist>>;
}

export const getArtistService = (artistRepository: ArtistRepository): ArtistService => {
  return {
    findById: async (artistId) => {
      const artist = await artistRepository.findById(artistId);

      if (!artist) {
        throw new NotFoundError(`Artist(ID=${artistId}) not found`);
      }

      return artist;
    },

    findMany: async (filter, page) => {
      return await artistRepository.findMany(filter, page);
    },
  };
};
