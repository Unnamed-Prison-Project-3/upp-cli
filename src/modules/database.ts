import { BLUE_BG, RESET, RED, RED_BG, GREEN, GREEN_BG, YELLOW, YELLOW_BG, BLUE } from "../utils/formatting";
import { execSync } from "child_process";
import { runSeed } from "../db/seed/seed";
import { rawPool } from "../db/client";
import cliProgress from "cli-progress";

export async function migrate() {
  console.log(`${BLUE_BG}[📦] Running migrations...${RESET}`);
  execSync("npm run db:generate", { stdio: "inherit" });
  execSync("npm run db:push", { stdio: "inherit" });
}

export async function seed() {
  await runSeed();
}

export async function reset() {
  const warningMessage = `\n${RED_BG}POTENTIAL DATA LOSS SEGMENT${RESET}\n${RED}Are you sure you want to reset the database? This will drop ALL tables and CANNOT be undone!${RESET}`;
  
  const { confirm } = await import("inquirer").then(m => m.default.prompt([
    {
      type: "confirm",
      name: "confirm",
      message: warningMessage,
      default: false,
    },
  ]));
  
  if (!confirm) {
    console.log(`${YELLOW_BG}Reset cancelled.${RESET}`);
    return false;
  }
  
  const { confirm2 } = await import("inquirer").then(m => m.default.prompt([
    {
      type: "confirm",
      name: "confirm2",
      message: `${RED_BG}ARE YOU ABSOLUTELY FUCKIN SURE YOU ARE NOT RUNNING IT IN PROD?${RESET}`,
      default: false,
    },
  ]));
  
  if (!confirm2) {
    console.log(`${YELLOW_BG}Crisis averted.${RESET}`);
    return false;
  }

  console.log(`${BLUE}Disabling foreign key checks...${RESET}`);
  const conn = await rawPool.getConnection();
  if (!conn) {
    console.log(
      `${RED_BG}Connection to database failed. Please check your connection string and try again.${RESET}`
    );
    return false;
  }

  try {
    await conn.query("SET FOREIGN_KEY_CHECKS = 0");
    console.log(`${BLUE}Dropping tables...${RESET}`);

    const [tables] = await conn.query<any[]>(`SHOW TABLES`);
    const tableCount = tables.length;

    if (tableCount === 0) {
      console.log(`${YELLOW}No tables to drop${RESET}`);
    } else {
      const progressBar = new cliProgress.SingleBar({
        format: "Dropping tables |{bar}| {percentage}% | {value}/{total}",
        barCompleteChar: "█",
        barIncompleteChar: "░",
        clearOnComplete: true,
        stopOnComplete: true,
      });
      progressBar.start(tableCount, 0);

      for (let i = 0; i < tables.length; i++) {
        const row = tables[i];
        const tableName = Object.values(row)[0] as string;
        await conn.query(`DROP TABLE IF EXISTS \`${tableName}\``);
        progressBar.update(i + 1);
        await new Promise((resolve) => setTimeout(resolve, 50));
      }

      progressBar.stop();
      console.log(`${GREEN}Successfully dropped ${tableCount} tables${RESET}`);
    }

    await conn.query("SET FOREIGN_KEY_CHECKS = 1");
    console.log(`${GREEN}Foreign key checks re-enabled${RESET}`);
  } catch (error) {
    console.error(`${RED_BG}Error during reset:${RESET}`, error);
    await conn.query("SET FOREIGN_KEY_CHECKS = 1");
    conn.release();
    return false;
  } finally {
    conn.release();
  }

  await migrate();
  await seed();
  return true;
}
