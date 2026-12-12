import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { courses } from "./courses.js";

test("six courses have unique lessons, usable metadata and existing images", () => {
  assert.equal(courses.length, 6);
  assert.equal(new Set(courses.map((course) => course.id)).size, 6);
  const videoIds = new Set();
  const lessonIds = new Set();
  for (const course of courses) {
    assert.ok(course.title && course.shortDescription && course.category && course.level);
    assert.notEqual(course.courseDescription, course.shortDescription);
    assert.ok(course.courseDescription.length > course.shortDescription.length);
    assert.equal(course.instructor, "LearnEase Team");
    assert.ok(existsSync(new URL(`../../public${course.img}`, import.meta.url)));
    assert.ok(course.whatYouWillLearn.length >= 3);
    assert.ok(course.courseContent.length >= 2 && course.courseContent.length <= 3);
    for (const chapter of course.courseContent) {
      assert.ok(chapter.chapterContent.length >= 3 && chapter.chapterContent.length <= 4);
      for (const lesson of chapter.chapterContent) {
        const url = new URL(lesson.lectureUrl);
        assert.equal(url.hostname, "www.youtube.com");
        assert.match(url.searchParams.get("v"), /^[\w-]{11}$/);
        assert.ok(!videoIds.has(url.searchParams.get("v")));
        assert.ok(!lessonIds.has(lesson.lectureId));
        assert.ok(lesson.durationSeconds > 0 && lesson.lectureDuration > 0);
        videoIds.add(url.searchParams.get("v"));
        lessonIds.add(lesson.lectureId);
      }
    }
  }
  assert.equal(videoIds.size, 36);
});
