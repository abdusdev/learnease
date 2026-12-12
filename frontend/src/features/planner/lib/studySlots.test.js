import assert from "node:assert/strict";
import test from "node:test";
import { OTHER_SUBJECT, enrolledCourseOptions } from "./courseChoices.js";
import { studySlotValues, studySlotPayload, validateStudySlot, sortStudySlots } from "./studySlots.js";

test("study slots offer only enrolled courses and preserve legacy/custom subjects without changing payload fields", () => {
  const courses = enrolledCourseOptions([{ id: "java", courseTitle: "Java" }, { id: "python", courseTitle: "Python" }], { java: {}, missing: {} });
  assert.deepEqual(courses, [{ id: "java", title: "Java" }]);
  const enrolled = studySlotValues({ subject: "Java", day: "Saturday", time: "09:00" }, courses);
  assert.equal(enrolled.courseId, "java");
  assert.deepEqual(validateStudySlot(enrolled, courses), {});
  assert.deepEqual(studySlotPayload(enrolled, courses), { subject: "Java", day: "Saturday", time: "09:00" });
  const legacy = studySlotValues({ subject: "  HCI lab  ", day: "Sunday", time: "10:30" }, courses);
  assert.equal(legacy.courseId, OTHER_SUBJECT);
  assert.equal(legacy.otherSubject, "  HCI lab  ");
  assert.deepEqual(validateStudySlot(legacy, courses), {});
  assert.equal(studySlotPayload(legacy, courses).subject, "HCI lab");
  assert.ok(validateStudySlot({ ...legacy, otherSubject: "   " }, courses).otherSubject);
  assert.ok(validateStudySlot({ ...enrolled, courseId: "python" }, courses).courseId);
  assert.equal(studySlotValues({ subject: "Unavailable teacher course" }, []).otherSubject, "Unavailable teacher course");
});

test("weekly slots sort Monday through Sunday then time, retain equal-time order and leave original rows unchanged", () => {
  const rows = [{ _id: "sun", day: "Sunday", time: "00:00" }, { _id: "late", day: "Monday", time: "18:30" }, { _id: "bad-day", day: "Unknown", time: "08:00" }, { _id: "early", day: "Monday", time: "09:00" }, { _id: "tie", day: "Monday", time: "09:00" }, { _id: "bad-time", day: "Monday", time: "broken" }, { _id: "sat", day: "Saturday", time: "14:00" }];
  const copy = structuredClone(rows);
  assert.deepEqual(sortStudySlots(rows).map((row) => row._id), ["early", "tie", "late", "bad-time", "sat", "sun", "bad-day"]);
  assert.deepEqual(rows, copy);
});
