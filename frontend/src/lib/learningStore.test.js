import assert from "node:assert/strict";
import test from "node:test";
import { readRecentCourse, rememberCourse } from "./learningStore.js";

test("recent course history is isolated by user and preserves existing record fields", () => {
  const data = new Map([["learnease.learning.v1.student", JSON.stringify({ existingField: true })]]);
  const storage = { getItem: (key) => data.get(key), setItem: (key, value) => data.set(key, value) };
  assert.equal(rememberCourse("student", "java-basics", storage), true);
  assert.equal(readRecentCourse("student", storage).courseId, "java-basics");
  assert.equal(readRecentCourse("another-student", storage).courseId, null);
  assert.equal(JSON.parse(data.get("learnease.learning.v1.student")).existingField, true);
});

test("blocked storage and malformed history have recoverable outcomes", () => {
  const storage = { getItem: () => { throw new Error("Storage blocked"); } };
  assert.ok(readRecentCourse("student", storage).error);
  assert.equal(rememberCourse("student", "java-basics", storage), false);
  assert.ok(readRecentCourse("student", { getItem: () => "invalid-json" }).error);
});
