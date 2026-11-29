import assert from "node:assert/strict";
import test from "node:test";
import { parsePublicEnvironment } from "../src/lib/environment.ts";

test("missing and supported environment values are explicit", () => {
  assert.equal(parsePublicEnvironment(undefined), "local");
  for (const value of ["local", "test", "staging", "production"] as const) {
    assert.equal(parsePublicEnvironment(value), value);
  }
});

test("unknown values fail without reflecting potential secrets", () => {
  assert.throws(() => parsePublicEnvironment("synthetic-secret"), (error: Error) => {
    assert.ok(!error.message.includes("synthetic-secret"));
    return true;
  });
});
