import { type DbSong, type SongId } from "./song-types.ts";

export interface SongService {
  getById: (id: SongId) => DbSong;
  list: (options: { limit: number }) => Array<DbSong>;
}

export const getSongService = (): SongService => {
  return {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    getById: (id) => {
      // Mock implementation
      return { id: crypto.randomUUID(), title: "Mock Song" };
    },
    list: (options) => {
      // Mock implementation
      return Array.from({ length: options.limit }, () => {
        return {
          id: crypto.randomUUID(),
          title: "Mock Song",
        };
      });
    },
  };
};
