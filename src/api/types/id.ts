import z from "zod";

// The IDs are moved here to avoid circular dependencies

export const ArtistIdSchema = z.string().brand<"ArtistId">();

export const ReviewIdSchema = z.uuid().brand<"ReviewId">();

export const SongIdSchema = z
  .string()
  .regex(/^[A-Za-z0-9]{22}$/)
  .length(22)
  .brand<"SongId">();

export const UsernameSchema = z
  .string()
  .trim()
  .min(3)
  .max(50)
  .regex(/^[a-z0-9_-]{3,50}$/)
  .brand<"Username">();

export type ArtistId = z.infer<typeof ArtistIdSchema>;
export type ReviewId = z.infer<typeof ReviewIdSchema>;
export type SongId = z.infer<typeof SongIdSchema>;
export type Username = z.infer<typeof UsernameSchema>;
