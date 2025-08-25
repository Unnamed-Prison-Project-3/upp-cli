import { faker } from "@faker-js/faker";

export const generatePhoneNumber = () => {
  return faker.phone.number({ style: "national" });
};

export const generateSteamId = () => {
  return faker.string.alphanumeric(17);
};

export const generateDiscordId = () => {
  return faker.string.numeric(18);
};

export const generateUUID = () => {
  return faker.string.uuid();
};

export const generateIPAddress = () => {
  return faker.internet.ip();
};

export const generateRandomDate = (startDate: Date, endDate: Date) => {
  return faker.date.between({ from: startDate, to: endDate });
};

export const generateRandomPastDate = (maxYears: number = 1) => {
  return faker.date.past({ years: maxYears });
};

export const generateRandomFutureDate = (maxYears: number = 1) => {
  return faker.date.future({ years: maxYears });
};

export const generateRandomRecentDate = (maxDays: number = 30) => {
  return faker.date.recent({ days: maxDays });
};

export const generateRandomAmount = (min: number, max: number) => {
  return faker.number.int({ min, max });
};

export const generateRandomFloat = (min: number, max: number, fractionDigits: number = 2) => {
  return faker.number.float({ min, max, fractionDigits });
};

export const generateRandomBoolean = (probability: number = 0.5) => {
  return faker.helpers.maybe(() => true, { probability });
};

export const generateRandomArrayElement = <T>(array: T[]) => {
  return faker.helpers.arrayElement(array);
};

export const generateRandomArrayElements = <T>(array: T[], min: number, max: number) => {
  const count = faker.number.int({ min, max });
  return faker.helpers.arrayElements(array, count);
};

export const generateRandomSubset = <T>(array: T[], probability: number = 0.3) => {
  return array.filter(() => generateRandomBoolean(probability));
};
