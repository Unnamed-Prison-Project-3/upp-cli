import { BLUE_BG, RESET, RED, RED_BG, GREEN, GREEN_BG, YELLOW, YELLOW_BG, BLUE } from "../utils/formatting";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

export async function manageVersion() {
  console.log(`${BLUE_BG}[🔧] Version Management${RESET}`);
  
  const serverConfigPath = process.env.SERVER_CFG_PATH || join(dirname(fileURLToPath(import.meta.url)), "../../../server.cfg");
  
  if (!existsSync(serverConfigPath)) {
    console.log(`${RED_BG}Server config not found at: ${serverConfigPath}${RESET}`);
    return;
  }
  
  try {
    const serverConfig = readFileSync(serverConfigPath, 'utf8');
    const lines = serverConfig.split('\n');
    
    let currentVersion = "unknown";
    let versionLineIndex = -1;
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.trim().startsWith('setr version ')) {
        const match = line.match(/setr version "([^"]+)"/);
        if (match) {
          currentVersion = match[1];
          versionLineIndex = i;
        }
        break;
      }
    }
    
    if (versionLineIndex === -1) {
      console.log(`${YELLOW}No version line found in server.cfg${RESET}`);
      console.log(`${BLUE}Adding new version line...${RESET}`);
    } else {
      console.log(`${GREEN}Current version: ${currentVersion}${RESET}`);
    }
    
    const { newVersion } = await import("inquirer").then(m => m.default.prompt([
      {
        type: "input",
        name: "newVersion",
        message: `Enter new version (current: ${currentVersion}):`,
        default: currentVersion !== "unknown" ? currentVersion : "0.12.3",
        validate: (input: string) => {
          if (!input.trim()) {
            return "Version cannot be empty";
          }
          if (!/^\d+\.\d+\.\d+$/.test(input.trim())) {
            return "Version must be in format X.Y.Z (e.g., 0.12.4)";
          }
          return true;
        }
      }
    ]));
    
    const trimmedVersion = newVersion.trim();
    
    if (trimmedVersion === currentVersion) {
      console.log(`${YELLOW}Version unchanged (${currentVersion})${RESET}`);
      return;
    }
    
    const newVersionLine = `setr version "${trimmedVersion}"`;
    
    if (versionLineIndex === -1) {
      lines.push(newVersionLine);
      console.log(`${BLUE}Added new version line to server.cfg${RESET}`);
    } else {
      lines[versionLineIndex] = newVersionLine;
      console.log(`${BLUE}Updated version line in server.cfg${RESET}`);
    }
    
    writeFileSync(serverConfigPath, lines.join('\n'), 'utf8');
    
    console.log(`${GREEN_BG}[✅] Version updated successfully!${RESET}`);
    console.log(`${GREEN}Old version: ${currentVersion}${RESET}`);
    console.log(`${GREEN}New version: ${trimmedVersion}${RESET}`);
    
  } catch (error) {
    console.error(`${RED_BG}Error managing version:${RESET}`, error);
  }
}

export async function manageEnvironment() {
  console.log(`${BLUE_BG}[🌍] Environment Management${RESET}`);
  
  const serverConfigPath = process.env.SERVER_CFG_PATH || join(dirname(fileURLToPath(import.meta.url)), "../../../server.cfg");
  
  if (!existsSync(serverConfigPath)) {
    console.log(`${RED_BG}Server config not found at: ${serverConfigPath}${RESET}`);
    return;
  }
  
  try {
    const serverConfig = readFileSync(serverConfigPath, 'utf8');
    const lines = serverConfig.split('\n');
    
    let currentEnv = "unknown";
    let envLineIndex = -1;
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.trim().startsWith('setr ENV ')) {
        const match = line.match(/setr ENV "([^"]+)"/);
        if (match) {
          currentEnv = match[1];
          envLineIndex = i;
        }
        break;
      }
    }
    
    if (envLineIndex === -1) {
      console.log(`${YELLOW}No ENV line found in server.cfg${RESET}`);
      console.log(`${BLUE}Adding new ENV line...${RESET}`);
    } else {
      console.log(`${GREEN}Current environment: ${currentEnv}${RESET}`);
    }
    
    console.log(`\n${RED_BG}CRITICAL SECURITY WARNING${RESET}`);
    console.log(`${RED}Changing the environment affects:${RESET}`);
    console.log(`${RED}• Security validation behavior (less secure in dev)${RESET}`);
    console.log(`${RED}• API data sources and endpoints${RESET}`);
    console.log(`${RED}• Development tools (unsafe for production)${RESET}`);
    console.log(`${RED}• Database connection security${RESET}`);
    console.log(`${RED}• Error logging and debugging${RESET}\n`);
    
    const { confirm } = await import("inquirer").then(m => m.default.prompt([
      {
        type: "confirm",
        name: "confirm",
        message: `${RED_BG}Are you sure you want to change the environment?${RESET}`,
        default: false,
      },
    ]));
    
    if (!confirm) {
      console.log(`${YELLOW_BG}Environment change cancelled.${RESET}`);
      return;
    }
    
    const { newEnv } = await import("inquirer").then(m => m.default.prompt([
      {
        type: "list",
        name: "newEnv",
        message: `Select new environment (current: ${currentEnv}):`,
        choices: [
          { name: "🟢 Development (dev tools, relaxed data and state validation)", value: "development" },
          { name: "🟡 Testing (dev tools, strict data and state validation)", value: "testing" },
          { name: "🔴 Production (no dev tools, strict data and state validation)", value: "production" },
        ],
        default: currentEnv !== "unknown" ? currentEnv : "development",
      }
    ]));
    
    if (newEnv === currentEnv) {
      console.log(`${YELLOW}Environment unchanged (${currentEnv})${RESET}`);
      return;
    }
    
    if (newEnv === "development") {
      const { developmentConfirm } = await import("inquirer").then(m => m.default.prompt([
        {
          type: "confirm",
          name: "developmentConfirm",
          message: `${RED_BG}DEVELOPMENT ENVIRONMENT WARNING${RESET}\n${RED}Make sure cfx server is not available globally${RESET}`,
          default: false,
        },
      ]));
      
      if (!developmentConfirm) {
        console.log(`${YELLOW_BG}Development environment change cancelled.${RESET}`);
        return;
      }
    }
    
    const newEnvLine = `setr ENV "${newEnv}" # "development", "testing" or "production"`;
    
    if (envLineIndex === -1) {
      lines.push(newEnvLine);
      console.log(`${BLUE}Added new ENV line to server.cfg${RESET}`);
    } else {
      lines[envLineIndex] = newEnvLine;
      console.log(`${BLUE}Updated ENV line in server.cfg${RESET}`);
    }
    
    writeFileSync(serverConfigPath, lines.join('\n'), 'utf8');
    
    console.log(`\n${GREEN_BG}[✅] Environment updated successfully!${RESET}`);
    console.log(`${GREEN}Old environment: ${currentEnv}${RESET}`);
    console.log(`${GREEN}New environment: ${newEnv}${RESET}`);
    
    if (newEnv === "production") {
      console.log(`\n${RED_BG}PRODUCTION MODE ACTIVATED${RESET}`);
      console.log(`${RED}• All development tools disabled${RESET}`);
      console.log(`${RED}• Strict security validation enabled${RESET}`);
      console.log(`${RED}• Production API endpoints active${RESET}`);
      console.log(`${RED}• Debug logging disabled${RESET}`);
    } else if (newEnv === "development") {
      console.log(`\n${YELLOW_BG}DEVELOPMENT MODE ACTIVATED${RESET}`);
      console.log(`${YELLOW}• Development tools enabled${RESET}`);
      console.log(`${YELLOW}• Relaxed security validation${RESET}`);
      console.log(`${YELLOW}• Debug logging enabled${RESET}`);
      console.log(`${YELLOW}• Development API endpoints active${RESET}`);
    } else if (newEnv === "testing") {
      console.log(`\n${BLUE_BG}TESTING MODE ACTIVATED${RESET}`);
      console.log(`${BLUE}• Development tools enabled${RESET}`);
      console.log(`${BLUE}• Strict data and state validation${RESET}`);
      console.log(`${BLUE}• Debug logging disabled${RESET}`);
    }
    
  } catch (error) {
    console.error(`${RED_BG}Error managing environment:${RESET}`, error);
  }
}
