import assert from "node:assert/strict";
import test from "node:test";
import { certificateId, certificateStudentName, formatCertificateDate } from "./certificateDetails.js";

test("certificate names come from real profile fields and dates retain their original calendar day", () => {
  assert.equal(certificateStudentName({ fullName: "  Ada  Lovelace " }), "Ada Lovelace");
  assert.equal(certificateStudentName({ firstName: "Grace", lastName: "Hopper" }), "Grace Hopper");
  assert.equal(certificateStudentName({ username: "learner-1" }), "learner-1");
  assert.equal(certificateStudentName({ primaryEmailAddress: { emailAddress: "private@example.com" } }), "");
  assert.equal(formatCertificateDate("2026-12-13T01:30:00+05:00"), "13 December 2026");
  assert.equal(formatCertificateDate("2026-12-12T23:30:00-08:00"), "12 December 2026");
  assert.throws(() => formatCertificateDate("invalid"));
});

test("certificate ids are stable, distinguish user/course/issuance, and do not expose profile ids", async () => {
  const date = "2026-12-13T01:30:00+05:00";
  const id = await certificateId("student-private-id", "java-basics", date);
  assert.match(id, /^LE-[A-F0-9]{24}$/);
  assert.equal(await certificateId("student-private-id", "java-basics", date), id);
  assert.notEqual(await certificateId("another-student", "java-basics", date), id);
  assert.notEqual(await certificateId("student-private-id", "python-basics", date), id);
  assert.notEqual(await certificateId("student-private-id", "java-basics", "2026-12-14T00:00:00Z"), id);
  assert.equal(id.includes("student-private-id"), false);
});
