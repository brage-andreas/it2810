import z from "zod";

export const SpotifyTrackSchema = z.object({
  artists: z
    .object({
      id: z.string(),
      name: z.string(),
    })
    .array(),
  audioPreviewUrl: z.url().nullable(),
  date: z.date().nullable(),
  embedUrl: z.url(),
  id: z.string().length(22),
  thumbnailUrl: z.url(),
  title: z.string(),
});

export type SpotifyTrack = z.infer<typeof SpotifyTrackSchema>;

// This is inferred from the __NEXT_DATA__ script in the Spotify embed page
// It may break if Spotify changes their embed page implementation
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
