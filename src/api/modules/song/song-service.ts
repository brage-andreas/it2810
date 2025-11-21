import { type Song, type SongFilter, type SongPage, type SongWrite } from "./song-types.ts";
import { type ArtistId, type SongId, type Username } from "../../types/id.ts";
import { type ArtistWrite } from "../artist/artist-types.ts";
import { type SongRepository } from "./song-repository.ts";
import { NotFoundError } from "../error.ts";

export interface SongService {
  countByArtistId: (artistId: ArtistId) => Promise<number>;
  countByUsername: (username?: Username) => Promise<number>;
  countFavoritedByUsername: (username?: Username) => Promise<number>;
  create: (songId: SongId, artists: Array<ArtistWrite>, data: SongWrite) => Promise<Song>;
  findFavoriteIdsByUsername: (username: Username) => Promise<Array<SongId>>;
  findMany: (filter: SongFilter, page: SongPage) => Promise<Array<Song>>;
  getById: (songId: SongId) => Promise<Song>;
}

export const getSongService = (songRepository: SongRepository): SongService => {
  return {
    countByArtistId: async (artistId) => {
      const count = await songRepository.countByArtistId(artistId);

      return count;
    },

    countByUsername: async (username) => {
      return await songRepository.countByUsername(username);
    },

    countFavoritedByUsername: async (username) => {
      return await songRepository.countFavoritedByUsername(username);
    },

    create: async (songId, artists, data) => {
      const exists = await songRepository.findById(songId);

      if (exists) {
        return exists;
      }

      return await songRepository.create(songId, artists, data);
    },

    findFavoriteIdsByUsername: async (username) => {
      return await songRepository.findFavoriteIdsByUsername(username);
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
