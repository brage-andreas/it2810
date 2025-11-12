import { type Song, type SongFilter, type SongPage, type SongWrite } from "./song-types.ts";
import { type ArtistWrite } from "../artist/artist-types.ts";
import { type SongRepository } from "./song-repository.ts";
import { type SongId } from "../../types/id.ts";
import { NotFoundError } from "../error.ts";

export interface SongService {
  create: (songId: SongId, artists: Array<ArtistWrite>, data: SongWrite) => Promise<Song>;
  findMany: (filter: SongFilter, page: SongPage) => Promise<Array<Song>>;
  getById: (songId: SongId) => Promise<Song>;
}

export const getSongService = (songRepository: SongRepository): SongService => {
  return {
    create: async (songId, artists, data) => {
      const exists = await songRepository.findById(songId);

      if (exists) {
        return exists;
      }

      return await songRepository.create(songId, artists, data);
    },

    findMany: async (filter, page) => {
      return await songRepository.findMany(filter, page);
    },

    getById: async (songId) => {
      const song = await songRepository.findById(songId);

      if (!song) {
        throw new NotFoundError(`Song(ID=${songId}) not found`);
      }

      return song;
    },
  };
};
