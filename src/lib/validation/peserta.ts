import type { ParticipantSession } from "@/lib/participant-session";

export type PesertaFormState =
  | { ok: true; data: ParticipantSession }
  | { ok: false; message?: string };

/**
 * Validasi input peserta di sisi server (dipakai Route Handler /api/peserta).
 * Aturannya jadi satu sumber yang sama untuk API dan pengujian
 * (`peserta.test.ts`).
 */
export function validatePeserta(input: {
  name?: unknown;
  gender?: unknown;
  status?: unknown;
}): PesertaFormState {
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const { gender, status } = input;

  if (!name) return { ok: false, message: "Nama lengkap wajib diisi." };
  if (name.length > 100) {
    return { ok: false, message: "Nama lengkap maksimal 100 karakter." };
  }
  if (gender !== "laki-laki" && gender !== "perempuan") {
    return { ok: false, message: "Pilih jenis kelamin Anda." };
  }
  if (status !== "mahasiswa" && status !== "umum") {
    return { ok: false, message: "Pilih status kehadiran Anda." };
  }

  return { ok: true, data: { name, gender, status } };
}
