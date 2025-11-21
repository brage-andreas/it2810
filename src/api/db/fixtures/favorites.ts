import { faker } from "@faker-js/faker";
import { type SongId, type Username } from "../../types/id.ts";

export const getFavoriteFixtures = (
  usernames: Array<Username>,
  songIds: Array<SongId>
): Map<Username, Array<SongId>> => {
  const result = new Map<Username, Array<SongId>>();

  for (const username of usernames) {
    const favoriteCount = faker.number.int({ max: 20, min: 0 });
    const favoriteSongIds = faker.helpers.arrayElements(songIds, favoriteCount);

    result.set(username, favoriteSongIds);
  }

  return result;
};
