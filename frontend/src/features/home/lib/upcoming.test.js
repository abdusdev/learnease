import assert from "node:assert/strict";
import test from "node:test";
import { nextDeadline, nextStudySlot } from "./upcoming.js";

test("next study slot skips invalid entries and rolls elapsed weekly slots forward", () => {
  const now = new Date(2026, 11, 12, 12, 0);
  const result = nextStudySlot([{ day: "Invalid", time: "10:00" }, { subject: "Elapsed", day: "Saturday", time: "11:00" }, { subject: "Next", day: "Sunday", time: "09:00" }], now);
  assert.equal(result.subject, "Next");
  assert.equal(result.date.getDate(), 13);
  assert.equal(nextStudySlot([{ day: "Saturday", time: "11:00" }], now).date.getDate(), 19);
  assert.equal(nextStudySlot([], now), null);
});

test("next deadline ignores elapsed and invalid dates and chooses the earliest future item", () => {
  const now = new Date(2026, 11, 12, 12, 0);
  const result = nextDeadline([
    { assignmentName: "Past", deadlineDate: "2026-12-11", deadlineTime: "10:00" },
    { assignmentName: "Invalid", deadlineDate: "2026-02-30", deadlineTime: "10:00" },
    { assignmentName: "Later", deadlineDate: "2026-12-14", deadlineTime: "10:00" },
    { assignmentName: "Next", deadlineDate: "2026-12-13", deadlineTime: "10:00" },
  ], now);
  assert.equal(result.assignmentName, "Next");
  assert.equal(nextDeadline([], now), null);
});
