import { type Prisma, type PrismaClient } from "@prisma/client";
import {
  type User,
  type UserFilter,
  type UserPage,
  type UserPassword,
  UserSchema,
  type UserWithPasswordHash,
  UserWithPasswordHashSchema,
  type UserWrite,
} from "./user-types.ts";
import { type Username } from "../../types/id.ts";

export interface UserRepository {
  create: (hashedPassword: UserPassword, data: UserWrite, createdAt?: Date) => Promise<User>;
  findByUsername: (username: Username) => Promise<null | User>;
  findByUsernameWithPasswordHash: (username: Username) => Promise<null | UserWithPasswordHash>;
  findMany: (filter: UserFilter, page: UserPage) => Promise<Array<User>>;
  usernameExists: (username: Username) => Promise<boolean>;
}

export const getUserRepository = (prisma: PrismaClient): UserRepository => {
  return {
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

    findByUsernameWithPasswordHash: async (username) => {
      const user = await prisma.user.findUnique({
        where: {
          username,
        },
      });

      return UserWithPasswordHashSchema.nullable().parse(user);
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

    usernameExists: async (username) => {
      const user = await prisma.user.findUnique({
        where: {
          username,
        },
      });

      return user !== null;
    },
  };
};
