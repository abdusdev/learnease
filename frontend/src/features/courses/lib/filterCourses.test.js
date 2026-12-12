import assert from "node:assert/strict";
import test from "node:test";
import { courses } from "../../../data/courses.js";
import { filterCourses } from "./filterCourses.js";

test("course search is case-insensitive and combines with category and level", () => {
  assert.equal(filterCourses(courses, { query: "  JAVA  " }).length, 2);
  assert.deepEqual(filterCourses(courses, { query: "web", category: "Web Development", level: "Beginner" }).map((course) => course.id), ["web-development"]);
  assert.equal(filterCourses(courses, { category: "Web Development", level: "Intermediate" }).length, 0);
  assert.deepEqual(filterCourses(courses, { level: "Intermediate" }).map((course) => course.id), ["data-structures"]);
  assert.equal(filterCourses(courses).length, 6);
});
