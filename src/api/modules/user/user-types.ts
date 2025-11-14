import z from "zod";
import { ReviewIdSchema, SongIdSchema, UsernameSchema } from "../../types/id.ts";
import { getPageSchema } from "../../../types/pagination.ts";
import { IsoDateTime } from "../../types/iso-datetime.ts";

export const UserPageSchema = getPageSchema(UsernameSchema);

export const UserSchema = z.object({
  avatarUri: z.string().trim(),
  createdAt: IsoDateTime,
  displayName: z.string().min(1).max(100),
  username: UsernameSchema,
});

export const UserWithFavoritesSchema = UserSchema.extend({
  favoriteSongIds: SongIdSchema.array(),
});

/** Stored hashed password */
export const UserPasswordSchema = z.string().length(60);

export const UserWithFavoritesAndPasswordHashSchema = UserWithFavoritesSchema.extend({
  password: UserPasswordSchema,
});

export const UserWriteSchema = UserSchema.pick({
  avatarUri: true,
  displayName: true,
  username: true,
});

/** Password input (not hashed) */
export const UserPasswordWriteSchema = z.string().min(3).max(100);

export const UserFilterSchema = z.object({
  orderBy: z.enum(["createdAt", "reviewCount"]).optional(),
  orderDirection: z.enum(["asc", "desc"]).optional(),
  reviewIds: ReviewIdSchema.array().optional(),
  searchTerm: z.string().optional(),
  userIds: UsernameSchema.array().optional(),
});

export const UserInputSchema = UserWriteSchema.omit({ avatarUri: true }).extend(
  z.object({ password: UserPasswordWriteSchema }).shape
);

export const UserFilterInputSchema = UserPageSchema.extend(UserFilterSchema.shape)
  .optional()
  .default({
    ...UserPageSchema.parse({}),
    ...UserFilterSchema.parse({}),
  });

export const SetSongFavoriteInputSchema = z.object({
  favorite: z.boolean(),
  songId: SongIdSchema,
});

export type User = z.infer<typeof UserSchema>;
export type UserFilter = z.infer<typeof UserFilterSchema>;
export type UserPage = z.infer<typeof UserPageSchema>;
export type UserPassword = z.infer<typeof UserPasswordSchema>;
export type UserPasswordWrite = z.infer<typeof UserPasswordWriteSchema>;
export type UserWithFavorites = z.infer<typeof UserWithFavoritesSchema>;
export type UserWithFavoritesAndPasswordHash = z.infer<typeof UserWithFavoritesAndPasswordHashSchema>;
export type UserWrite = z.infer<typeof UserWriteSchema>;
