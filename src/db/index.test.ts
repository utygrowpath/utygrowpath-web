import assert from "node:assert/strict";
import { test } from "node:test";
import { isUniqueViolation } from "./index.ts";

test("error Postgres 23505 dikenali, walau dibungkus drizzle", () => {
  assert.equal(isUniqueViolation({ code: "23505" }), true);
  assert.equal(
    isUniqueViolation(new Error("Failed query", { cause: { code: "23505" } })),
    true
  );
  assert.equal(isUniqueViolation({ code: "ECONNREFUSED" }), false);
  assert.equal(isUniqueViolation(new Error("boom")), false);
  assert.equal(isUniqueViolation(null), false);
  assert.equal(isUniqueViolation("23505"), false);
});
