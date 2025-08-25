import { mysqlTable, int, varchar, text } from "drizzle-orm/mysql-core";
import { players } from "./players";

export const bans = mysqlTable("bans", {
  id: int("id").primaryKey().autoincrement(),
  userid: varchar("userid", { length: 50 })
    .notNull()
    .references(() => players.id, { onDelete: "cascade" }),
  ip: varchar("ip", { length: 50 }),
  reason: text("reason").notNull(),
  expire: int("expire").notNull().default(0),
  bannedBy: varchar("bannedBy", { length: 255 }).notNull().default("WATCHDOG System"),
});
