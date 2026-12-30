import { faker } from "@faker-js/faker";

export const createProfileData = () => ({
  name: faker.person.firstName(),
  surname: faker.person.lastName(),
  email: faker.internet.email(),
  phoneNumber: `+420${faker.string.numeric(9)}`,
  age: String(faker.number.int({ min: 18, max: 80 })),
});

export type ProfileData = ReturnType<typeof createProfileData>;
