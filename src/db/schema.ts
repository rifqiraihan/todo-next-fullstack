// Notice we import from 'pg-core' now, not 'sqlite-core'
import { pgTable, serial, text, boolean, timestamp } from "drizzle-orm/pg-core";

export const todos = pgTable("todos", {
  id: serial("id").primaryKey(), // 'serial' is Postgres for auto-increment
  text: text("text").notNull(),
  completed: boolean("completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});
