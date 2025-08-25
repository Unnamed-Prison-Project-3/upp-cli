import { BLUE_BG, RESET } from "../utils/formatting";

export const MENU_CHOICES = [
  { name: "📦 Run migrations", value: "migrate" },
  { name: "🌱 Run seeds", value: "seed" },
  { name: "🔄 Reset DB (drop → migrate → seed)", value: "reset" },
  { name: "🔧 Manage version", value: "version" },
  { name: "🌍 Manage environment", value: "environment" },
  { name: "🆕 Create new resource", value: "create" },
  { name: "❌ Exit", value: "exit" },
];

export function displayWelcome() {
  console.log(`${BLUE_BG}👋 Welcome to the UPP CLI.${RESET}`);
}

export function displayGoodbye() {
  console.log("👋 Exiting. Happy coding!");
}
