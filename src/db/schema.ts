import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const todos = sqliteTable("todos", {
  // autoIncrement handles the ID automatically
  id: integer("id").primaryKey({ autoIncrement: true }),
  text: text("text").notNull(),
  // Drizzle stores boolean as 0 or 1 in SQLite, but gives you true/false in JS
  completed: integer("completed", { mode: "boolean" }).default(false),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(
    () => new Date(),
  ),
});
