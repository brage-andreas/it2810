import { type Prisma, type PrismaClient } from "@prisma/client";
import {
  type User,
  type UserFilter,
  type UserPage,
  type UserPassword,
  UserSchema,
  type UserWithFavoritesAndPasswordHash,
  UserWithFavoritesAndPasswordHashSchema,
  type UserWrite,
} from "./user-types.ts";
import { type SongId, type Username } from "../../types/id.ts";

export interface UserRepository {
  addSongFavorite: (username: Username, songId: SongId) => Promise<void>;
  /** This createdAt is featured here to allow for fixture creation with specific timestamps. It should normally be omitted. */
  create: (hashedPassword: UserPassword, data: UserWrite, createdAt?: Date) => Promise<User>;
  findByUsername: (username: Username) => Promise<null | User>;
  findByUsernameWithFavoritesAndPasswordHash: (username: Username) => Promise<null | UserWithFavoritesAndPasswordHash>;
  findMany: (filter: UserFilter, page: UserPage) => Promise<Array<User>>;
  removeSongFavorite: (username: Username, songId: SongId) => Promise<void>;
  usernameExists: (username: Username) => Promise<boolean>;
}

export const getUserRepository = (prisma: PrismaClient): UserRepository => {
  return {
    addSongFavorite: async (username, songId) => {
      await prisma.songFavorite.upsert({
        create: {
          songId,
          username,
        },
        update: {},
        where: {
          username_songId: {
            songId,
            username,
          },
        },
      });
    },

    create: async (hashedPassword, data, createdAt) => {
      const user = await prisma.user.create({
        data: {
          avatarUri: data.avatarUri,
          createdAt,
          displayName: data.displayName,
          password: hashedPassword,
          username: data.username,
        },
      });

      return UserSchema.parse(user);
    },

    findByUsername: async (username) => {
      const user = await prisma.user.findUnique({
        where: {
          username,
        },
      });

      return UserSchema.nullable().parse(user);
    },

    findByUsernameWithFavoritesAndPasswordHash: async (username) => {
      const user = await prisma.user.findUnique({
        include: {
          favorites: {
            select: {
              songId: true,
            },
          },
        },
        where: {
          username,
        },
      });

      if (!user) {
        return null;
      }

      const { favorites, ...userWithoutFavorites } = user;

      // Flattens the favorites relation
      const favoriteSongIds = favorites.map((favorite) => {
        return favorite.songId;
      });

      return UserWithFavoritesAndPasswordHashSchema.parse({ ...userWithoutFavorites, favoriteSongIds });
    },

    findMany: async (filter, page) => {
      const cursor = page.after ? { username: page.after } : undefined;
      const skip = page.after ? 1 : 0;

      const search = filter.searchTerm?.trim();
      let displayName: Prisma.UserWhereInput["displayName"] = undefined;

      if (search) {
        displayName = {
          contains: search,
          mode: "insensitive",
        };
      }

      let reviews: Prisma.UserWhereInput["reviews"] = undefined;

      if (filter.reviewIds) {
        reviews = {
          some: {
            id: {
              in: filter.reviewIds,
            },
          },
        };
      }

      let usersByUsernames: Prisma.UserWhereInput["username"] = undefined;

      if (filter.reviewIds && filter.reviewIds.length > 0) {
        usersByUsernames = {
          in: filter.userIds,
        };
      }

      let orderBy: Prisma.UserOrderByWithRelationInput | undefined = undefined;

      if (filter.orderBy) {
        const direction = filter.orderDirection ?? "asc";

        switch (filter.orderBy) {
          case "createdAt": {
            orderBy = {
              createdAt: direction,
            };

            break;
          }

          case "reviewCount": {
            orderBy = {
              reviews: {
                _count: direction,
              },
            };

            break;
          }
        }
      }

      const users = await prisma.user.findMany({
        cursor,
        orderBy,
        skip,
        take: page.first,
        where: {
          displayName,
          reviews,
          username: usersByUsernames,
        },
      });

      return UserSchema.array().parse(users);
    },

    removeSongFavorite: async (username, songId) => {
      await prisma.songFavorite
        .delete({
          where: {
            username_songId: {
              songId,
              username,
            },
          },
        })
        .catch(() => {
          return null;
        });
    },

    usernameExists: async (username) => {
      const user = await prisma.user.findUnique({
        select: {
          username: true,
        },
        where: {
          username,
        },
      });

      return user !== null;
    },
  };
};
