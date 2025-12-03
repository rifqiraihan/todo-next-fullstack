import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.ts",
  dialect: "postgresql", // Changed from sqlite
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
