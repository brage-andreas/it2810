import { createAvatar } from "@dicebear/core";
import { dylan } from "@dicebear/collection";
import bcrypt from "bcryptjs";
import {
  type User,
  type UserFilter,
  type UserPage,
  type UserPasswordWrite,
  type UserWithFavorites,
  UserWithFavoritesSchema,
  type UserWrite,
} from "./user-types.ts";
import { type SongId, SongIdSchema, type Username } from "../../types/id.ts";
import { type AuthResponse, createAccessToken } from "../../auth/index.ts";
import { type SongRepository } from "../song/song-repository.ts";
import { type UserRepository } from "./user-repository.ts";
import { NotFoundError } from "../error.ts";

export interface UserService {
  create: (unhashedPassword: UserPasswordWrite, data: Omit<UserWrite, "avatarUri">, createdAt?: Date) => Promise<User>;
  findMany: (filter: UserFilter, page: UserPage) => Promise<Array<User>>;
  getByUsername: (username: Username) => Promise<User>;
  getByUsernameWithFavorites: (username: Username) => Promise<UserWithFavorites>;
  login: (username: Username, unhashedPassword: string) => Promise<AuthResponse>;
  setSongFavorite: (username: Username, songId: SongId, favorite: boolean) => Promise<void>;
  usernameExists: (username: Username) => Promise<boolean>;
}

const generateAvatarUri = (seed: string): string => {
  const avatar = createAvatar(dylan, {
    facialHairProbability: 0,
    seed,
    size: 128,
  });

  return avatar.toDataUri();
};

const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);

  return bcrypt.hash(password, salt);
};

export const getUserService = (userRepository: UserRepository, songRepository: SongRepository): UserService => {
  return {
    create: async (unhashedPassword, data, createdAt) => {
      const avatarUri = generateAvatarUri(data.displayName);
      const hashedPassword = await hashPassword(unhashedPassword);

      const user = await userRepository.create(
        hashedPassword,
        {
          ...data,
          avatarUri,
        },
        createdAt
      );

      return user;
    },

    findMany: async (filter, page) => {
      const users = await userRepository.findMany(filter, page);

      return users;
    },

    getByUsername: async (username) => {
      const user = await userRepository.findByUsername(username);

      if (!user) {
        throw new NotFoundError(`User(Username=${username}) not found`);
      }

      return user;
    },

    getByUsernameWithFavorites: async (username) => {
      const user = await userRepository.findByUsername(username);

      if (!user) {
        throw new NotFoundError(`User(Username=${username}) not found`);
      }

      const favorites = await songRepository.findFavoriteIdsByUsername(username);

      return UserWithFavoritesSchema.parse({
        ...user,
        favoriteSongIds: favorites,
      });
    },

    login: async (username, unhashedPassword) => {
      const user = await userRepository.findByUsernameWithFavoritesAndPasswordHash(username);

      if (!user) {
        throw new NotFoundError(`User(Username=${username}) not found`);
      }

      const isPasswordValid = await bcrypt.compare(unhashedPassword, user.password);

      if (!isPasswordValid) {
        throw new NotFoundError(`User(Username=${username}) not found`);
      }

      const userWithoutPassword = UserWithFavoritesSchema.parse(user);
      const token = await createAccessToken(user.username);

      return {
        token,
        user: userWithoutPassword,
      };
    },

    setSongFavorite: async (username, songId, favorite) => {
      const user = await userRepository.findByUsername(username);

      if (!user) {
        throw new NotFoundError(`User(Username=${username}) not found`);
      }

      const parsedSongId = SongIdSchema.parse(songId);

      const song = await songRepository.findById(parsedSongId);

      if (!song) {
        throw new NotFoundError(`Song(ID=${parsedSongId}) not found`);
      }

      if (favorite) {
        await userRepository.addSongFavorite(username, parsedSongId);
      } else {
        await userRepository.removeSongFavorite(username, parsedSongId);
      }
    },

    usernameExists: async (username) => {
      const exists = await userRepository.usernameExists(username);

      return exists;
    },
  };
};
