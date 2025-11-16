import z from "zod";

export const PageSchema = z.object({
  after: z.string().nullable(),
  first: z.int().nullable(),
});

export type Page = z.infer<typeof PageSchema>;
