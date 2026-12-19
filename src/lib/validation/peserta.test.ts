import assert from "node:assert/strict";
import { test } from "node:test";
import { parseVisitorQuery, validatePeserta } from "./peserta.ts";

const valid = {
  name: "Budi Santoso",
  gender: "laki-laki",
  status: "mahasiswa",
};

test("input valid diterima dan dinormalisasi", () => {
  const result = validatePeserta({ ...valid, name: "  Budi  " });
  assert.deepEqual(result, {
    ok: true,
    data: { name: "Budi", gender: "laki-laki", status: "mahasiswa" },
  });
});

test("nama kosong, terlalu panjang, atau bukan teks ditolak", () => {
  assert.equal(validatePeserta({ ...valid, name: "   " }).ok, false);
  assert.equal(validatePeserta({ ...valid, name: "x".repeat(101) }).ok, false);
  assert.equal(validatePeserta({ ...valid, name: 123 }).ok, false);
  assert.equal(validatePeserta({ ...valid, name: { evil: true } }).ok, false);
});

test("gender dan status di luar daftar ditolak", () => {
  assert.equal(validatePeserta({ ...valid, gender: "lain" }).ok, false);
  assert.equal(validatePeserta({ ...valid, status: "lain" }).ok, false);
  assert.equal(validatePeserta({ name: valid.name, gender: valid.gender }).ok, false);
});

test("parseVisitorQuery: default tanpa filter", () => {
  const result = parseVisitorQuery(new URLSearchParams());
  assert.deepEqual(result, {
    ok: true,
    filters: {
      name: undefined,
      dayRange: undefined,
      checkinFrom: undefined,
      checkinTo: undefined,
      limit: 100,
      offset: 0,
    },
  });
});

test("parseVisitorQuery: semua filter terbaca, date jadi rentang hari WIB", () => {
  const result = parseVisitorQuery(
    new URLSearchParams(
      "name=budi&date=2026-12-09&checkin_from=2026-12-09T01:00:00Z&checkin_to=2026-12-09T10:00:00Z&limit=50&offset=10"
    )
  );
  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(result.filters.name, "budi");
  assert.equal(result.filters.limit, 50);
  assert.equal(result.filters.offset, 10);
  // 2026-12-09 00:00 WIB = 2026-12-08 17:00 UTC
  assert.equal(
    result.filters.dayRange?.[0].toISOString(),
    "2026-12-08T17:00:00.000Z"
  );
  assert.equal(
    result.filters.dayRange?.[1].toISOString(),
    "2026-12-09T17:00:00.000Z"
  );
  assert.equal(
    result.filters.checkinFrom?.toISOString(),
    "2026-12-09T01:00:00.000Z"
  );
});

test("parseVisitorQuery: input tidak valid ditolak", () => {
  const cases: [string, string][] = [
    ["date=09-12-2026", "format date"],
    ["date=2026-13-45", "tanggal mustahil"],
    ["checkin_from=bukan-tanggal", "checkin_from rusak"],
    [
      "checkin_from=2026-12-10T00:00:00Z&checkin_to=2026-12-09T00:00:00Z",
      "rentang terbalik",
    ],
    ["limit=0", "limit nol"],
    ["limit=1000", "limit kelewat batas"],
    ["limit=abc", "limit bukan angka"],
    ["offset=-1", "offset negatif"],
  ];
  for (const [query, label] of cases) {
    const result = parseVisitorQuery(new URLSearchParams(query));
    assert.equal(result.ok, false, `${label} harus ditolak (${query})`);
  }
});
