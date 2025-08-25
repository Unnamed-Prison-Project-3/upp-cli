import { BLUE_BG, RESET, RED, RED_BG, GREEN, GREEN_BG, YELLOW, YELLOW_BG, BLUE } from "../utils/formatting";

// This is a placeholder for the new resource creation functionality
// It is not used in the public release
// It originally fetched boilerplate code from a private repository
// If you use it in UPP project, install it from upp-source repository

export async function createResource() {
  console.log(`${RED_BG}Error${RESET}`);
  console.log(`${RED}This functionality has been removed from public release.${RESET}`);
  console.log(`${RED}It originally fetched boilerplate code from a private repository.${RESET}\n`);
  console.log(`${YELLOW}If you use it in UPP project, install it from ${YELLOW_BG}upp-source${RESET}${YELLOW} repository.${RESET}`);
  await new Promise(resolve => setTimeout(resolve, 3000));
  console.log("\n\n");
} 