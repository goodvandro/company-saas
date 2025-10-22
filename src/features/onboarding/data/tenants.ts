import { faker } from "@faker-js/faker";

// Set a fixed seed for consistent data generation
faker.seed(12345);

export const tenants = Array.from({ length: 50 }, () => {
  const companyName = faker.company.name();
  return {
    id: faker.string.uuid(),
    companyName,
    companyEmail: faker.internet
      .email({ firstName: companyName })
      .toLowerCase(),
    companyPhone: faker.phone.number({ style: "international" }),
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state(),
    zipCode: faker.location.zipCode(),
    country: faker.location.country(),
    industry: faker.helpers.arrayElement([
      "technology",
      "healthcare",
      "finance",
      "retail",
      "manufacturing",
      "education",
      "real-estate",
      "hospitality",
      "transportation",
      "other",
    ]),
    size: faker.helpers.arrayElement([
      "1-10",
      "11-50",
      "51-200",
      "201-500",
      "501-1000",
      "1000+",
    ]),
    website: faker.internet.url(),
    taxId: faker.string.alphanumeric(10).toUpperCase(),
    status: faker.helpers.arrayElement([
      "active",
      "inactive",
      "suspended",
      "pending",
    ]),
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
  };
});
