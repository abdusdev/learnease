import assert from "node:assert/strict";
import test from "node:test";
import { validateSubject, validateAssignment, validateQuizReminder, validateRecommendation } from "./validation.js";
import { validateFile, MAX_FILE_BYTES } from "../../uploads/lib/fileValidation.js";
import { formatDateReadable, formatTime12h } from "./display.js";

test("planner validation rejects whitespace, invalid weekdays/times and impossible or past local deadlines", () => {
  assert.ok(validateSubject({ subject: "   ", day: "Unknown", time: "25:00" }).subject);
  assert.deepEqual(validateSubject({ subject: "Coding", day: "Monday", time: "09:00" }), {});
  const now = new Date(2026, 11, 12, 18, 30);
  assert.ok(validateAssignment({ assignmentName: "Report", deadlineDate: "2026-12-12", deadlineTime: "18:29" }, now).deadlineTime);
  assert.ok(validateAssignment({ assignmentName: "Report", deadlineDate: "2026-02-30", deadlineTime: "19:00" }, now).deadlineDate);
  assert.deepEqual(validateAssignment({ assignmentName: "Report", deadlineDate: "2026-12-12", deadlineTime: "18:31" }, now), {});
  assert.ok(validateQuizReminder({ quizName: "", quizDate: "2026-12-11", quizTime: "12:00" }, now).quizName);
  assert.ok(validateQuizReminder({ quizName: "Quiz", quizDate: "2026-12-11", quizTime: "12:00" }, now).quizTime);
  assert.ok(validateRecommendation({ subject: "   ", comment: " " }).comment);
  assert.deepEqual(validateRecommendation({ subject: "Loops", comment: "Trace each iteration." }), {});
});

test("planner display tolerates damaged date/time fields and retains stored calendar days", () => {
  assert.equal(formatTime12h(undefined), "Time unavailable");
  assert.equal(formatTime12h("broken"), "Time unavailable");
  assert.equal(formatTime12h("13:05"), "1:05 PM");
  assert.equal(formatDateReadable("2026-02-30"), "Date unavailable");
  assert.equal(formatDateReadable(null), "Date unavailable");
  assert.equal(formatDateReadable("2026-12-20T00:00:00Z"), "Dec 20, 2026");
});

test("file validation accepts supported nonempty study files and rejects type/size failures", () => {
  assert.ok(validateFile(null));
  assert.ok(validateFile({ name: "empty.pdf", type: "application/pdf", size: 0 }));
  assert.ok(validateFile({ name: "large.pdf", type: "application/pdf", size: MAX_FILE_BYTES + 1 }));
  assert.ok(validateFile({ name: "program.exe", type: "application/octet-stream", size: 10 }));
  assert.ok(validateFile({ name: "fake.pdf", type: "application/x-msdownload", size: 10 }));
  for (const file of [{ name: "notes.PDF", type: "application/pdf", size: MAX_FILE_BYTES }, { name: "notes.txt", type: "", size: 12 }, { name: "slides.pptx", type: "application/vnd.openxmlformats-officedocument.presentationml.presentation", size: 10 }]) assert.equal(validateFile(file), "");
});
