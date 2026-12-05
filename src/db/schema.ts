import { sql } from "drizzle-orm";
import { pgEnum, pgTable, serial, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

/**
 * Nilai enum harus tetap sama dengan `ParticipantSession` di
 * `src/lib/participant-session.ts` — tipe insert di server action
 * otomatis gagal build kalau keduanya tidak cocok.
 */
export const genderEnum = pgEnum("peserta_gender", ["laki-laki", "perempuan"]);
export const statusEnum = pgEnum("peserta_status", ["mahasiswa", "umum"]);

export const peserta = pgTable("peserta", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  gender: genderEnum("gender").notNull(),
  status: statusEnum("status").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
}, (table) => ({
  // Nama wajib unik tanpa memedahkan huruf besar/kecil.
  nameUnique: uniqueIndex("peserta_name_ci_unique").on(sql`lower(${table.name})`),
}));
