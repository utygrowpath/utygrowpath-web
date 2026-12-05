import { defineConfig } from "drizzle-kit";

// Jalankan dari root repo dengan DATABASE_URL terisi, mis.:
//   npx drizzle-kit migrate
export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url: process.env.DATABASE_URL ?? "" },
});
