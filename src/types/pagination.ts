import z from "zod";

export const getPageSchema = <T extends z.ZodType>(validator: T) => {
  return z.object({
    after: validator.nullable().default(null),
    first: z.int().default(50),
  });
};

export type Page<T extends z.ZodType = z.ZodString> = z.infer<ReturnType<typeof getPageSchema<T>>>;
