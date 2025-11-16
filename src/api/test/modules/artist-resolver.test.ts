import { assert, beforeEach, describe, expect, it } from "vitest";
import { makeArtist, makeRepos, makeServer, type MockRepos } from "../setup/test-helpers.ts";
import { createContext } from "../../modules/core.ts";

const server = makeServer();
let repos: MockRepos;

beforeEach(() => {
  repos = makeRepos();
});

describe("Artist tests", () => {
  it("artists should return nodes containing artists from repository", async () => {
    const mockArtist = makeArtist();

    repos.artist.findMany.mockResolvedValue([mockArtist]);

    const ctx = await createContext({ repositories: repos });
    const response = await server.executeOperation(
      {
        query: `
          query Artists($input: ArtistsQueryInput!) {
            artists(input: $input) {
              nodes {
                id
                createdAt
                name
                imageUrl
                popularity
                genres
              }
              pageInfo {
                hasNextPage
                endCursor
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

    expect(repos.artist.findMany).toHaveBeenCalledOnce();

    expect(response.body.singleResult.data?.artists).toEqual(expect.objectContaining({ nodes: [mockArtist] }));
  });

  it("artist should return artist matching id", async () => {
    const mockArtist = makeArtist();

    // eslint-disable-next-line @typescript-eslint/require-await
    repos.artist.findById.mockImplementation(async (id) => {
      return id === mockArtist.id ? mockArtist : null;
    });

    const ctx = await createContext({ repositories: repos });

    const response = await server.executeOperation(
      {
        query: `
          query Artist($artistId: ID!) {
            artist(id: $artistId) {
              id
              createdAt
              name
              imageUrl
              popularity
              genres
            }
          }
        `,
        variables: { artistId: mockArtist.id },
      },
      {
        contextValue: ctx,
      }
    );

    assert(response.body.kind === "single");
    expect(response.body.singleResult.errors).toBeUndefined();

    expect(repos.artist.findById).toHaveBeenCalledTimes(1);
    expect(repos.artist.findById).toHaveBeenCalledWith(mockArtist.id);

    expect(response.body.singleResult.data?.artist).toEqual(mockArtist);
  });
});
