import { createAvatar } from "@dicebear/core";
import { dylan } from "@dicebear/collection";
import bcrypt from "bcryptjs";
import {
  type User,
  type UserFilter,
  type UserPage,
  type UserPasswordWrite,
  UserSchema,
  type UserWrite,
} from "./user-types.ts";
import { type AuthResponse, createAccessToken } from "../../auth.ts";
import { type UserRepository } from "./user-repository.ts";
import { type Username } from "../../types/id.ts";
import { NotFoundError } from "../error.ts";

export interface UserService {
  create: (unhashedPassword: UserPasswordWrite, data: Omit<UserWrite, "avatarUri">, createdAt?: Date) => Promise<User>;
  findMany: (filter: UserFilter, page: UserPage) => Promise<Array<User>>;
  getByUsername: (username: Username) => Promise<User>;
  login: (username: Username, unhashedPassword: string) => Promise<AuthResponse>;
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

export const getUserService = (userRepository: UserRepository): UserService => {
  return {
    create: async (unhashedPassword, data, createdAt) => {
      const avatarUri = generateAvatarUri(data.displayName);
      const hashedPassword = await hashPassword(unhashedPassword);

      return userRepository.create(
        hashedPassword,
        {
          ...data,
          avatarUri,
        },
        createdAt
      );
    },

    findMany: async (filter, page) => {
      return userRepository.findMany(filter, page);
    },

    getByUsername: async (username) => {
      const user = await userRepository.findByUsername(username);

      if (!user) {
        throw new NotFoundError(`User(Username=${username}) not found`);
      }

      return user;
    },

    login: async (username, unhashedPassword) => {
      const user = await userRepository.findByUsernameWithPasswordHash(username);

      if (!user) {
        throw new NotFoundError(`User(Username=${username}) not found`);
      }

      const isPasswordValid = await bcrypt.compare(unhashedPassword, user.password);

      if (!isPasswordValid) {
        throw new NotFoundError(`User(Username=${username}) not found`);
      }

      const userWithoutPassword = UserSchema.parse(user);
      const token = await createAccessToken(user.username);

      return {
        token,
        user: userWithoutPassword,
      };
    },

    usernameExists: async (username) => {
      return userRepository.usernameExists(username);
    },
  };
};
