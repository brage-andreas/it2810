import { faker } from "@faker-js/faker";
import { type UserWrite } from "../../modules/user/user-types.ts";
import { UsernameSchema } from "../../types/id.ts";

const invalidUsername = (fixtures: Array<Omit<UserWrite, "avatarUri">>, username: string): boolean => {
  const validation = UsernameSchema.safeParse(username);

  if (validation.success === false) {
    return true;
  }

  const conflicts = fixtures.some((user) => {
    return user.username === username;
  });

  if (conflicts) {
    return true;
  }

  return false;
};

export const getUserFixtures = (userCount: number): Array<Omit<UserWrite, "avatarUri">> => {
  const userFixtures: Array<Omit<UserWrite, "avatarUri">> = [];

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
    } while (invalidUsername(userFixtures, unparsedUsername));

    const username = UsernameSchema.parse(`${unparsedUsername}-mock-${i}`);

    userFixtures.push({
      displayName,
      username,
    });
  }

  return userFixtures;
};
