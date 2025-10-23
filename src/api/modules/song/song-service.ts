import { type DbArtist, type DbSong, type DbSongWrite, type SongFilter, type SongId } from "./song-types.ts";
import { type SongRepository } from "./song-repository.ts";
import { type Page } from "../../../types/pagination.ts";

export interface SongService {
  create: (id: SongId, artists: Array<DbArtist>, data: DbSongWrite) => Promise<DbSong>;
  findMany: (filter: SongFilter, page: Page) => Promise<Array<DbSong>>;
  getById: (id: SongId) => Promise<DbSong>;
}

export const getSongService = (songRepository: SongRepository): SongService => {
  return {
    create: async (id, artists, data) => {
      const exists = await songRepository.findById(id);

      if (exists) {
        return exists;
      }

      return await songRepository.create(id, artists, data);
    },

    findMany: async (filter, page) => {
      return await songRepository.findMany(filter, page);
    },

    getById: async (id) => {
      const song = await songRepository.findById(id);

      if (!song) {
        throw new Error(`Song(ID=${id}) not found`);
      }

      return song;
    },
  };
};
