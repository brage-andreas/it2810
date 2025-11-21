import { assert, beforeEach, describe, expect, it } from "vitest";
import { makeArtist, makeRepos, makeReview, makeServer, makeSong, type MockRepos } from "../setup/test-helpers.ts";
import { createContext } from "../../modules/core.ts";

const server = makeServer();
let repos: MockRepos;

beforeEach(() => {
  repos = makeRepos();
});

describe("Song tests", () => {
  it("songs should return nodes containing songs with reviews", async () => {
    const mockSong = makeSong({ artists: [makeArtist()] });
    const mockReview = makeReview({ songId: mockSong.id });

    repos.song.findMany.mockResolvedValue([mockSong]);
    repos.review.findBySongId.mockResolvedValue([mockReview]);

    const ctx = await createContext({ repositories: repos });
    const response = await server.executeOperation(
      {
        query: `
          query Songs($input: SongsQueryInput!, $first: Int, $after: String) {
            songs(input: $input, first: $first, after: $after) {
              nodes {
                id
                createdAt
                artists {
                  id
                  createdAt
                  name
                  imageUrl
                  popularity
                  genres
                }
                  reviews {
                  id
                  createdAt
                  rating
                  text
                }
                previewUrl
                imageUrl
                title
                popularity
                releasedAt
                createdBy
              }
              pageInfo {
                endCursor
                hasNextPage
              }
            }
          }
        `,
        variables: { input: {} },
      },
      {
        contextValue: ctx,
      }
    );

    assert(response.body.kind === "single");
    expect(response.body.singleResult.errors).toBeUndefined();

    expect(repos.song.findMany).toHaveBeenCalledOnce();

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { songId, username, ...resolverReview } = mockReview;

    expect(response.body.singleResult.data?.songs).toEqual(
      expect.objectContaining({ nodes: [{ ...mockSong, reviews: [resolverReview] }] })
    );
  });

  it("song should return song matching id", async () => {
    const mockSong = makeSong({ artists: [makeArtist()] });

    // eslint-disable-next-line @typescript-eslint/require-await
    repos.song.findById.mockImplementation(async (id) => {
      return id === mockSong.id ? mockSong : null;
    });

    const ctx = await createContext({ repositories: repos });

    const response = await server.executeOperation(
      {
        query: `
          query Song($songId: ID!) {
            song(id: $songId) {
              id
              createdAt
              artists {
                id
                createdAt
                name
                imageUrl
                popularity
                genres
              }
              previewUrl
              imageUrl
              title
              popularity
              releasedAt
              createdBy
            }
          }
        `,
        variables: { songId: mockSong.id },
      },
      {
        contextValue: ctx,
      }
    );

    assert(response.body.kind === "single");
    expect(response.body.singleResult.errors).toBeUndefined();

    expect(repos.song.findById).toHaveBeenCalledTimes(1);
    expect(repos.song.findById).toHaveBeenCalledWith(mockSong.id);

    expect(response.body.singleResult.data?.song).toEqual(mockSong);
  });
});
