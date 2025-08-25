import { faker } from "@faker-js/faker";
import { bans } from "../schema/bans";
import { players } from "../schema/players";
import type { MySql2Database } from "drizzle-orm/mysql2";
import type * as schema from "../schema";

export async function seedBans(database: MySql2Database<typeof schema>) {
  console.log("🌱 Seeding bans...");

  const playerIds = await database.select({ id: players.id }).from(players);
  
  if (playerIds.length === 0) {
    console.log("⚠️ No players found, skipping bans seed");
    return;
  }

  const banReasons = [
    "Cheating/Hacking",
    "Toxic Behavior",
    "Exploiting Game Mechanics",
    "Harassment",
    "Inappropriate Language",
    "Team Killing",
    "Griefing",
    "Racism",
    "Sexual Harassment",
    "Threatening Other Players"
  ] as const;

  const banData = Array.from({ length: 3 }, () => {
    const playerId = faker.helpers.arrayElement(playerIds).id;
    const isExpired = faker.helpers.arrayElement([true, false]);
    
    return {
      userid: playerId,
      ip: faker.helpers.maybe(() => faker.internet.ip(), { probability: 0.8 }),
      reason: faker.helpers.arrayElement(banReasons),
      expire: isExpired ? faker.date.past().getTime() : faker.date.future().getTime(),
      bannedBy: faker.helpers.arrayElement(['WATCHDOG System', 'Admin', 'Moderator', 'EXTERNAL_ENDPOINT'] as const),
    };
  });

  await database.insert(bans).values(banData);
  console.log(`✅ Seeded ${banData.length} bans`);
}
