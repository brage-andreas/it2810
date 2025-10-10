import { type SongRepository } from "./song-repository.ts";
import { type DbSong, type SongId } from "./song-types.ts";

export interface SongService {
  getById: (id: SongId) => Promise<DbSong>;
  list: (options: { limit: number }) => Promise<Array<DbSong>>;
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

    list: async (options) => {
      const songs = await songRepository.findAll();

      return songs.slice(0, options.limit);
    },
  };
};
