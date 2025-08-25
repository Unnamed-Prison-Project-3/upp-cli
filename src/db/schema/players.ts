import { mysqlTable, varchar, int, mysqlEnum } from "drizzle-orm/mysql-core";

export const playerGroups = ["user", "root"] as const;
export const playerGroupEnum = mysqlEnum("group", playerGroups);

export const players = mysqlTable("players", {
  id: varchar("id", { length: 50 }).primaryKey().default("uuid()"),
  discord: varchar("discord", { length: 50 }),
  steam: varchar("steam", { length: 50 }).notNull(),
  name: varchar("name", { length: 50 }).notNull(),
  priority: int("priority").notNull().default(1),
  group: playerGroupEnum.notNull().default("user"),
  characters: int("characters").notNull().default(2),
});
