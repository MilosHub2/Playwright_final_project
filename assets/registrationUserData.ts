import { faker } from "@faker-js/faker";

export const createUser = () => {
  return {
    username: faker.internet.username(),
    password: faker.internet.password({ length: 12 }),
    email: faker.internet.email(),
  };
};
