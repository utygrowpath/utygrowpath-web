import assert from "node:assert/strict";
import { test } from "node:test";
import { validatePeserta } from "./peserta.ts";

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
