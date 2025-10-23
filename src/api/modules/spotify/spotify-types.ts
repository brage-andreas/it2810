import z from "zod";

// This is inferred from the __NEXT_DATA__ script in the Spotify embed page, so it may break if Spotify changes their
// embed page implementation.
// It would be safer to use the Spotify Web API, but that requires authentication, and we do not want to bother with
// sharing secrets between us and other groups that are reviewing the app.
export const EmbedNextDataSchema = z
  .object({
    props: z
      .object({
        pageProps: z
          .object({
            state: z
              .object({
                data: z
                  .object({
                    entity: z
                      .object({
                        artists: z.array(
                          z
                            .object({
                              name: z.string(),
                              uri: z.string(),
                            })
                            .loose()
                        ),
                        audioPreview: z
                          .object({
                            url: z.string().optional(),
                          })
                          .loose()
                          .optional(),
                        id: z.string(),
                        name: z.string().optional(),
                        releaseDate: z
                          .object({
                            isoString: z.string().optional(),
                          })
                          .loose()
                          .optional(),
                        title: z.string().optional(),
                        visualIdentity: z
                          .object({
                            image: z
                              .array(
                                z
                                  .object({
                                    maxHeight: z.number(),
                                    maxWidth: z.number(),
                                    url: z.string(),
                                  })
                                  .loose()
                              )
                              .optional(),
                          })
                          .loose()
                          .optional(),
                      })
                      .loose(),
                  })
                  .loose(),
              })
              .loose(),
          })
          .loose(),
      })
      .loose(),
  })
  .loose();

export type EmbedNextData = z.infer<typeof EmbedNextDataSchema>;
