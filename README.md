[![SVG Banners](https://svg-banners.vercel.app/api?type=luminance&text1=UPP%20CLI%20%F0%9F%94%92%20&width=800&height=150)](https://github.com/Akshay090/svg-banners)

[![License](https://img.shields.io/github/license/Unnamed-Prison-Project-3/upp-cli?style=flat-square)](LICENSE)
[![Issues](https://img.shields.io/github/issues/Unnamed-Prison-Project-3/upp-cli?style=flat-square)](../../issues)
[![Pull Requests](https://img.shields.io/github/issues-pr/Unnamed-Prison-Project-3/upp-cli?style=flat-square)](../../pulls)
[![Made with TypeScript](https://img.shields.io/badge/Made%20with-TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Drizzle ORM](https://img.shields.io/badge/ORM-Drizzle-00c4b3?style=flat-square&logo=drizzle&logoColor=white)](https://orm.drizzle.team/)

A modern **developer command-line interface** for CFX Servers development built with **TypeScript** to streamline database management, environment configuration, and version control for your projects.  
Instead of relying on hardcoded definitions, **UPP CLI** leverages **Drizzle ORM** and **Drizzle Kit** for migrations and schema management—keeping your database **type-safe**, **portable**, and **maintainable**.

---

<!-- ## 🎥 Demo Preview

<p align="center">
  <img src="assets/demo.gif" alt="UPP CLI Demo" width="700"/>
</p>

--- -->

## ✨ Features

- 🚀 **Database Management**: Run migrations, seeds, and resets with ease  
- 🔧 **Configuration Tools**: Manage project versions and environment variables  
- 📊 **Progress Tracking**: Visual feedback for long-running operations  
- 🎯 **Interactive Interface**: Guided menus with a clean developer experience  

---

## 📚 Dependencies
- [Node.js](https://nodejs.org/) **(22.18.0)**
- [npm](https://www.npmjs.com/)
- [pnpm](https://pnpm.io/)


## 📦 Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/Unnamed-Prison-Project-3/upp-cli.git
cd upp-cli
pnpm install   # or npm install
```

## ⚡ Quick Start

### Start the CLI:
```bash 
pnpm cli
# or
npm run cli
```

You’ll be greeted with an interactive menu where you can manage migrations, environment configs, and more.

## 🛠 Available Commands
| Command       | Description                            |
| ------------- | -------------------------------------- |
| `migrate`     | Run database migrations                |
| `seed`        | Populate database with seed data       |
| `reset`       | Reset database (drop → migrate → seed) |
| `version`     | Manage project version                 |
| `environment` | Manage environment configuration       |
| `exit`        | Exit the CLI                           |

## ⚙️ Configuration
```ts
DB_HOST=localhost
DB_USER=your_username
DB_PASS=your_password
DB_NAME=db_name
SERVER_CFG_PATH=path/to/your/server.cfg
```

## 📂 Project Structure
```graphql
src/
├── cli.ts              # Main CLI entry point
├── modules/            # Core functionality modules
│   ├── database.ts     # Database operations
│   ├── config.ts       # Configuration management
│   ├── menu.ts         # CLI menu definition and helpers
│   └── newResource.ts  # 🚧 Not available in public branch
├── db/                 # Database setup
│   ├── client.ts       # Database client
│   ├── migrations/     # Auto-generated migration files
│   └── seed/           # Seed data files
└── utils/              # Utility helpers
    └── formatting.ts   # Console formatting utilities
```

## 🗄️ Schema & Seeding
### Modifying the Database Schema
The database schema is defined using **Drizzle ORM** inside the `db/` folder.  
To make changes:

1. Open the schema files under `src/db/schema` (or create new ones).
2. Define new tables, columns, indexes, or relations using Drizzle’s type-safe API (see the [Drizzle ORM API Docs](https://orm.drizzle.team/docs/overview)).
3. To apply schema changes, use the `migrate` option in the CLI to generate and run a new migration. For a smoother workflow, the `reset` option is recommended—it will drop the database, apply all migrations, and seed data automatically:
    ```bash
    pnpm cli
    # choose reset or migrate
    ```

### Modifying Seed Functions

Seed scripts live inside:

```bash 
src/db/seed/
```


- Each file exports a function that inserts initial or demo data.
- You can use `@faker-js/faker` for generating test data.
- The CLI automatically loads and runs these seed scripts in order when you choose `seed` or `reset`.

Example (**More examples can be found in premade seeding scripts**):
```ts
import { db } from "../client";
import { users } from "../schema";
import { faker } from "@faker-js/faker";

export async function seedUsers() {
  for (let i = 0; i < 10; i++) {
    await db.insert(users).values({
      username: faker.internet.userName(),
      email: faker.internet.email(),
    });
  }
}
```

Then run:

```bash 
pnpm cli
# choose "seed" from the menu
```

## 🤝 Contributing

We welcome contributions!

1. **Fork** this repository.
2. **Create a branch:**  
   ```bash
   git checkout -b feature/your-feature
   ```
3. **Commit your changes:**  
   ```bash
   git commit -m "Add new feature"
   ```
4. **Push to your fork:**  
   ```bash
   git push origin feature/your-feature
   ```
5. **Open a Pull Request** on GitHub.


## 📜 License

Licensed under the **MIT License**.


## 🆘 Support

This CLI was originally developed for a private project and released publicly for teams who may benefit.  
Support is limited and available only via [GitHub Issues](https://github.com/Unnamed-Prison-Project-3/upp-cli/issues).

<div align="center" style="margin-top: 2rem; padding: 2rem 0; font-size: 1.25rem; font-weight: 500; color: #6366f1; background: linear-gradient(90deg, #f0f4ff 0%, #f9fafb 100%); border-radius: 1rem; box-shadow: 0 4px 24px 0 rgba(99,102,241,0.08);">
  <span style="margin-right: 0.5rem;">
    <svg width="24" height="24" fill="none" style="vertical-align: middle;" xmlns="http://www.w3.org/2000/svg"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#e11d48"/></svg>
  </span>
  Made for developers who prefer automation over repetition.
</div>