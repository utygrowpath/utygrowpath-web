import { getDb, isUniqueViolation } from "@/db";
import { peserta } from "@/db/schema";
import { validatePeserta } from "@/lib/validation/peserta";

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
