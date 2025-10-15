import z from "zod";

const PageSchema = z.object({
    first: z.number(),
    after: z.string().nullable()
})

export type Page = z.infer<typeof PageSchema>;