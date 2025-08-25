import inquirer from "inquirer";
import process from "node:process";
import { 
  migrate, 
  seed, 
  reset, 
  manageVersion, 
  manageEnvironment,
  MENU_CHOICES,
  displayWelcome,
  displayGoodbye
} from "./modules";
import { createResource } from "./modules/newResource";
import { GREEN_BG, RESET } from "./utils/formatting";

function shutdown() {
  displayGoodbye();
  process.exit(0);
}

export async function main() {
  displayWelcome();
  
  const { action } = await inquirer.prompt([
    {
      type: "list",
      name: "action",
      message: "Select an action:",
      choices: MENU_CHOICES,
    },
  ]);

  switch (action) {
    case "migrate":
      await migrate();
      break;
    case "seed":
      await seed();
      break;
    case "reset":
      const resetResult = await reset();
      if (resetResult) {
        console.log(`${GREEN_BG}[✔] Operation completed${RESET}`);
      }
      break;
    case "version":
      await manageVersion();
      break;
    case "environment":
      await manageEnvironment();
      break;
    case "create":
      await createResource();
      break;
    case "exit":
      shutdown();
      break;
  }

  await main();
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
process.on("SIGQUIT", shutdown);
process.on("SIGBREAK", shutdown);
