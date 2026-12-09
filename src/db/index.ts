import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema.ts";

function createDb() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL belum diatur (lihat .env.example)");
  }
  // prepare:false dibutuhkan transaction pooler Supabase (port 6543) yang tidak
  // mendukung prepared statements; aman juga untuk mode session/direct.
  return drizzle(postgres(url, { prepare: false }), { schema });
}

let db: ReturnType<typeof createDb> | undefined;

/** Koneksi dibuat malas supaya build tetap jalan tanpa DATABASE_URL. */
export function getDb() {
  db ??= createDb();
  return db;
}

/** Cek duplicate key (23505) — drizzle membungkus error Postgres di `cause`. */
export function isUniqueViolation(error: unknown): boolean {
  const cause =
    typeof error === "object" && error !== null && "cause" in error
      ? error.cause
      : undefined;
  return [error, cause].some(
    (e) =>
      typeof e === "object" && e !== null && "code" in e && e.code === "23505"
  );
}
