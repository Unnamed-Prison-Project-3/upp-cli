import { faker } from "@faker-js/faker";
import { players, playerGroups } from "../../db/schema/players";
import type { MySql2Database } from "drizzle-orm/mysql2";
import type * as schema from "../../db/schema";

export async function seedPlayers(database: MySql2Database<typeof schema>) {
  console.log("🌱 Seeding players...");

  const playerData = Array.from({ length: 6 }, () => {
    const steamId = `steam:${faker.string.numeric(17)}`;
    const discordId = faker.helpers.maybe(() => faker.string.numeric(18), { probability: 0.8 });
    
    return {
      id: faker.string.uuid(),
      discord: discordId,
      steam: steamId,
      name: `FAKE-${faker.internet.username()}`,
      priority: faker.number.int({ min: 1, max: 3 }),
      group: faker.helpers.arrayElement(playerGroups),
      characters: faker.number.int({ min: 1, max: 3 }),
    };
  });

  await database.insert(players).values(playerData);
  console.log(`✅ Seeded ${playerData.length} players`);
}
