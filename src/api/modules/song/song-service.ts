import { type DbSong, type SongFilter, type SongId } from "./song-types.ts";
import { type SongRepository } from "./song-repository.ts";
import { type Page } from "../../../types/pagination.ts";

export interface SongService {
  getById: (id: SongId) => Promise<DbSong>;
  list: (filter: SongFilter, page: Page) => Promise<Array<DbSong>>;
}

export const getSongService = (songRepository: SongRepository): SongService => {
  return {
    getById: async (id) => {
      const song = await songRepository.findById(id);

      if (!song) {
        throw new Error(`Song(ID=${id}) not found`);
      }

      return song;
    },

    list: async (filter, page) => {
      return await songRepository.findMany(filter, page);
    },
  };
};
