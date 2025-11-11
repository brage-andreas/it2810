import z from "zod";

/**
 * Allows for Date objects to be parsed as ISO date-time strings.
 */
export const IsoDateTime = z.preprocess((value) => {
  if (value instanceof Date) {
    return value.toISOString();
  }

  return value;
}, z.iso.datetime());
