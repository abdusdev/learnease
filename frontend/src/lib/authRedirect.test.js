import assert from "node:assert/strict";
import test from "node:test";
import { getSafeReturnTo } from "./authRedirect.js";

test("keeps the requested app page, query, and anchor", () => {
  assert.equal(getSafeReturnTo("/course-page/123?tab=lessons#chapter-2"), "/course-page/123?tab=lessons#chapter-2");
});

test("rejects external, malformed, and auth-loop destinations", () => {
  for (const destination of [null, "", "https://example.com", "//example.com", "/\\example.com", "/\n/example.com", "/signin", "/signup/verify-email", "/courses/../signin?step=2"]) {
    assert.equal(getSafeReturnTo(destination), "/", String(destination));
  }
});
