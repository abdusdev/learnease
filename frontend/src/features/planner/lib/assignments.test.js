import assert from "node:assert/strict";
import test from "node:test";
import { assignmentFormValues, assignmentNameLimit, assignmentPayload, validateAssignmentForm, assignmentDeadline, assignmentStatus, sortAssignments } from "./assignments.js";

const courses = [{ id: "java", title: "Java" }, { id: "advanced", title: "Java: Advanced" }];
const now = new Date(2026, 11, 12, 12, 0);
const values = { courseId: "java", assignmentName: "  Practise loops  ", deadlineDate: "2026-12-13", deadlineTime: "09:00" };

test("optional course prefixes round-trip edits without duplication and leave unmatched legacy names intact", () => {
  let payload = assignmentPayload(values, courses);
  assert.deepEqual(payload, { assignmentName: "Java: Practise loops", deadlineDate: "2026-12-13", deadlineTime: "09:00" });
  for (let count = 0; count < 3; count++) payload = assignmentPayload(assignmentFormValues(payload, courses), courses);
  assert.equal(payload.assignmentName, "Java: Practise loops");
  assert.equal(assignmentFormValues({ assignmentName: "Java: Advanced: Read a file" }, courses).courseId, "advanced");
  assert.equal(assignmentFormValues({ assignmentName: "Old course: Keep this text" }, courses).assignmentName, "Old course: Keep this text");
  assert.equal(assignmentPayload(assignmentFormValues(payload, []), []).assignmentName, payload.assignmentName);
  assert.equal(assignmentPayload({ ...values, courseId: "" }, courses).assignmentName, "Practise loops");
});

test("prefix validation requires a bare name, an available selection and space within the existing 160-character limit", () => {
  assert.deepEqual(validateAssignmentForm(values, courses, now), {});
  assert.ok(validateAssignmentForm({ ...values, assignmentName: "   " }, courses, now).assignmentName);
  assert.ok(validateAssignmentForm({ ...values, courseId: "missing" }, courses, now).courseId);
  assert.equal(assignmentNameLimit("java", courses), 154);
  assert.ok(validateAssignmentForm({ ...values, assignmentName: "x".repeat(155) }, courses, now).assignmentName);
  assert.ok(validateAssignmentForm(values, [{ id: "java", title: "x".repeat(159) }], now).courseId);
});

test("local deadlines sort chronologically with invalid rows last and distinguish elapsed, today and future days", () => {
  const row = (id, deadlineDate, deadlineTime) => ({ _id: id, deadlineDate, deadlineTime });
  const rows = [row("tomorrow", "2026-12-13", "00:00"), row("today", "2026-12-12", "23:59"), row("past", "2026-12-11", "23:59"), row("invalid", "2026-02-30", "09:00"), row("elapsed-today", "2026-12-12", "11:59"), row("equal", "2026-12-12", "12:00"), row("tie", "2026-12-12", "23:59")];
  const copy = structuredClone(rows);
  assert.deepEqual(sortAssignments(rows).map((item) => item._id), ["past", "elapsed-today", "equal", "today", "tie", "tomorrow", "invalid"]);
  assert.deepEqual(rows, copy);
  assert.deepEqual(rows.map((item) => assignmentStatus(item, now)), ["upcoming", "today", "overdue", "unavailable", "overdue", "overdue", "today"]);
  assert.equal(assignmentStatus(rows[1], new Date(2026, 11, 13, 0, 0)), "overdue");
  assert.equal(assignmentStatus(rows[0], new Date(2026, 11, 13, 0, 0)), "overdue");
  assert.equal(assignmentDeadline(row("bad-time", "2026-12-12", "25:00")), null);
  assert.equal(assignmentDeadline(row("bad-date", "2026-12-12junk", "09:00")), null);
  assert.equal(assignmentDeadline(row("bad-leap", "2026-02-29", "10:00")), null);
  assert.equal(assignmentStatus(row("leap", "2028-02-29", "10:00"), now), "upcoming");
  assert.equal(assignmentDeadline(row("iso", "2026-12-12T00:00:00Z", "23:59")).getDate(), 12);
});
