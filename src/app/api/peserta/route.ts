import { createHash, timingSafeEqual } from "node:crypto";
import {
  and,
  count,
  desc,
  gte,
  ilike,
  lt,
  lte,
  type SQL,
} from "drizzle-orm";
import { getDb, isUniqueViolation } from "@/db";
import { peserta } from "@/db/schema";
import { parseVisitorQuery, validatePeserta } from "@/lib/validation/peserta";

/** Simpan data check-in peserta. Dipanggil frontend: POST /api/peserta */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, message: "Format data tidak valid." },
      { status: 400 }
    );
  }

  if (typeof body !== "object" || body === null) {
    return Response.json(
      { ok: false, message: "Format data tidak valid." },
      { status: 400 }
    );
  }
  const input = body as Record<string, unknown>;

  // Honeypot: field tersembunyi yang tidak terlihat manusia.
  // Diamkan tanpa menyimpan apa pun supaya bot tidak tahu ditolak.
  if (input.website) return Response.json({ ok: false });

  const result = validatePeserta(input);
  if (!result.ok) {
    return Response.json(result, { status: 400 });
  }

  try {
    await getDb().insert(peserta).values(result.data);
  } catch (error) {
    if (isUniqueViolation(error)) {
      return Response.json(
        { ok: false, message: "Nama ini sudah terdaftar." },
        { status: 400 }
      );
    }
    console.error("[POST /api/peserta] gagal menyimpan peserta:", error);
    return Response.json(
      {
        ok: false,
        message: "Data gagal disimpan. Periksa DATABASE_URL atau coba lagi.",
      },
      { status: 500 }
    );
  }

  return Response.json({ ok: true });
}

/**
 * Baca daftar check-in peserta untuk aplikasi lain.
 * Query: date (YYYY-MM-DD, hari WIB), name, checkin_from, checkin_to,
 * limit (1-500), offset. Dilindungi header x-api-key bila env API_KEY di-set.
 */
export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return Response.json(
      { ok: false, message: "Unauthorized." },
      { status: 401 }
    );
  }

  const parsed = parseVisitorQuery(new URL(request.url).searchParams);
  if (!parsed.ok) {
    return Response.json(
      { ok: false, message: parsed.message },
      { status: 400 }
    );
  }
  const { name, dayRange, checkinFrom, checkinTo, limit, offset } =
    parsed.filters;

  const conditions: (SQL | undefined)[] = [];
  if (name) conditions.push(ilike(peserta.name, `%${escapeLike(name)}%`));
  if (dayRange) {
    conditions.push(
      gte(peserta.createdAt, dayRange[0]),
      lt(peserta.createdAt, dayRange[1])
    );
  }
  if (checkinFrom) conditions.push(gte(peserta.createdAt, checkinFrom));
  if (checkinTo) conditions.push(lte(peserta.createdAt, checkinTo));
  const where = conditions.length ? and(...conditions) : undefined;

  try {
    const db = getDb();
    const [rows, totals] = await Promise.all([
      db
        .select()
        .from(peserta)
        .where(where)
        .orderBy(desc(peserta.createdAt))
        .limit(limit)
        .offset(offset),
      db.select({ total: count() }).from(peserta).where(where),
    ]);
    return Response.json({
      ok: true,
      data: rows,
      total: totals[0].total,
      limit,
      offset,
    });
  } catch (error) {
    console.error("[GET /api/peserta] gagal membaca peserta:", error);
    return Response.json(
      { ok: false, message: "Gagal membaca data." },
      { status: 500 }
    );
  }
}

/** Netralkan karakter khusus LIKE (% _ \) supaya input jadi teks biasa. */
function escapeLike(value: string) {
  return value.replace(/[\\%_]/g, "\\$&");
}

/**
 * Cocokkan API key secara constant-time. Tanpa API_KEY (dev lokal)
 * endpoint terbuka — di produksi wajib diisi.
 */
function isAuthorized(request: Request): boolean {
  const expected = process.env.API_KEY;
  if (!expected) return true;
  const given = request.headers.get("x-api-key") ?? "";
  return timingSafeEqual(
    createHash("sha256").update(given).digest(),
    createHash("sha256").update(expected).digest()
  );
}
