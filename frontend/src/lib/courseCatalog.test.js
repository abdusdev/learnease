import assert from "node:assert/strict";
import test from "node:test";
import { courses } from "../data/courses.js";
import { isTeacherCourse, mergeTeacherCourses } from "./courseCatalog.js";

test("eight legacy seed courses never enter the six-course catalogue", () => {
  const seeds = Array.from({ length: 8 }, (_, index) => ({
    id: `seed-${index}`,
    courseTitle: `Legacy seed ${index}`,
    lectureUrl: index < 2 ? "https://youtu.be/samplelink" : "legacy-video",
  }));
  assert.deepEqual(mergeTeacherCourses(courses, [], seeds), courses);
  assert.deepEqual(mergeTeacherCourses(courses, seeds, seeds), courses);
});

test("attributed teacher courses merge, update and deduplicate without replacing built-ins", () => {
  const teacher = { id: "teacher-course", createdBy: "teacher-user", courseTitle: "Published course" };
  const updated = { ...teacher, courseTitle: "Updated course" };
  const collision = { ...teacher, id: courses[0].id, courseTitle: "Replacement" };
  const result = mergeTeacherCourses(courses, [teacher], [updated, collision, updated]);
  assert.equal(result.length, 7);
  assert.deepEqual(result.slice(0, 6), courses);
  assert.deepEqual(result[6], updated);
});

test("missing, empty or malformed creator markers are rejected", () => {
  for (const createdBy of [undefined, null, "", "  ", false, 42, {}]) {
    assert.equal(isTeacherCourse({ createdBy }), false);
  }
  assert.equal(isTeacherCourse({ createdBy: "teacher-user" }), true);
});
