import { GREEN, RESET } from "../../utils/formatting";
import { db } from "../client";
import { seedPlayers } from "./players.seed";
import { seedBans } from "./bans.seed";

export async function runSeed() {
  console.log("🌱 Running seeds...");
  
  await seedPlayers(db);
  await seedBans(db);
  
  console.log(`${GREEN}Seeding completed${RESET}`);
}
