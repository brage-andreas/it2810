import { faker } from "@faker-js/faker";
import { type UserWrite } from "../../modules/user/user-types.ts";
import { UsernameSchema } from "../../types/id.ts";

const invalidUsername = (usernames: Set<string>, username: string): boolean => {
  if (usernames.has(username)) {
    return true;
  }

  const validation = UsernameSchema.safeParse(username);

  if (validation.success === false) {
    return true;
  }

  return false;
};

export const getUserFixtures = (userCount: number): Array<Omit<UserWrite, "avatarUri">> => {
  const usernames = new Set<string>();
  const userFixtures: Array<Omit<UserWrite, "avatarUri">> = [];

  process.stdout.write(`Generating ${userCount} users...  `);

  for (let i = 0; i < userCount; i++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    let displayName = "";
    let unparsedUsername = "";

    const random = Math.random();

    if (random < 0.2) {
      displayName = `${firstName} ${lastName}`;
    } else if (random < 0.6) {
      displayName = `${firstName}`;
    } else {
      displayName = faker.internet.displayName({ firstName, lastName }).replace("_", " ");
    }

    do {
      unparsedUsername = faker.internet.username({ firstName, lastName }).toLowerCase();
    } while (invalidUsername(usernames, unparsedUsername));

    const username = UsernameSchema.parse(unparsedUsername);

    userFixtures.push({
      displayName,
      username,
    });
  }

  console.log("Done.");

  return userFixtures;
};
