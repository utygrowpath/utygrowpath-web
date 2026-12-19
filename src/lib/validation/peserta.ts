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

export type VisitorFilters = {
  name?: string;
  /** Batas hari (WIB) dari query `date`, format [mulai, selesai). */
  dayRange?: [Date, Date];
  checkinFrom?: Date;
  checkinTo?: Date;
  limit: number;
  offset: number;
};

type ParseResult =
  | { ok: true; filters: VisitorFilters }
  | { ok: false; message: string };

/**
 * Baca & validasi query string GET /api/peserta (untuk aplikasi lain).
 * `date` ditafsirkan sebagai hari WIB (UTC+7), bukan UTC.
 */
export function parseVisitorQuery(params: URLSearchParams): ParseResult {
  const limit = Number(params.get("limit") ?? "100");
  const offset = Number(params.get("offset") ?? "0");
  if (!Number.isInteger(limit) || limit < 1 || limit > 500) {
    return { ok: false, message: "limit harus bilangan bulat antara 1-500." };
  }
  if (!Number.isInteger(offset) || offset < 0) {
    return { ok: false, message: "offset harus bilangan bulat >= 0." };
  }

  const name = params.get("name")?.trim();
  if (name && name.length > 200) {
    return { ok: false, message: "name maksimal 200 karakter." };
  }

  const date = params.get("date");
  let dayRange: [Date, Date] | undefined;
  if (date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return { ok: false, message: "date harus berformat YYYY-MM-DD." };
    }
    const start = new Date(`${date}T00:00:00+07:00`);
    if (Number.isNaN(start.getTime())) {
      return { ok: false, message: "date bukan tanggal yang valid." };
    }
    dayRange = [start, new Date(start.getTime() + 24 * 60 * 60 * 1000)];
  }

  const checkinFrom = parseDateParam(params, "checkin_from");
  if (!checkinFrom.ok) return checkinFrom;
  const checkinTo = parseDateParam(params, "checkin_to");
  if (!checkinTo.ok) return checkinTo;
  if (
    checkinFrom.value &&
    checkinTo.value &&
    checkinFrom.value > checkinTo.value
  ) {
    return { ok: false, message: "checkin_from tidak boleh melebihi checkin_to." };
  }

  return {
    ok: true,
    filters: {
      name: name || undefined,
      dayRange,
      checkinFrom: checkinFrom.value,
      checkinTo: checkinTo.value,
      limit,
      offset,
    },
  };
}

function parseDateParam(
  params: URLSearchParams,
  key: string
): { ok: true; value?: Date } | { ok: false; message: string } {
  const raw = params.get(key);
  if (!raw) return { ok: true };
  const value = new Date(raw);
  if (Number.isNaN(value.getTime())) {
    return {
      ok: false,
      message: `${key} harus berupa tanggal/waktu yang valid (ISO 8601).`,
    };
  }
  return { ok: true, value };
}
