import { localDateValue } from "./validation.js";
import { courseLessons } from "../../courses/lib/courseOverview.js";

function shiftDay(date, offset) {
  const shifted = new Date(date);
  shifted.setHours(12, 0, 0, 0);
  shifted.setDate(shifted.getDate() + offset);
  return shifted;
}

export function studyActivity(state, courses, now = new Date()) {
  const today = localDateValue(now);
  const allDays = new Set(Object.values(state).flatMap((record) => record.activityDates).filter((day) => day <= today));
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = shiftDay(now, index - 6);
    const key = localDateValue(date);
    return { key, date, active: allDays.has(key) };
  });
  const week = new Set(days.map((day) => day.key));
  let cursor = allDays.has(today) ? now : shiftDay(now, -1);
  let streak = 0;
  while (allDays.has(localDateValue(cursor))) { streak++; cursor = shiftDay(cursor, -1); }
  const summaries = Object.entries(state).map(([courseId, record]) => ({
    courseId, course: courses.find((course) => course.id === courseId),
    studyDays: new Set(record.activityDates.filter((day) => week.has(day))).size,
  }));
  const latest = Object.entries(state).filter(([, record]) => record.lastActivity && Date.parse(record.lastActivity.at) <= now.getTime())
    .sort((a, b) => Date.parse(b[1].lastActivity.at) - Date.parse(a[1].lastActivity.at))[0];
  let lastLesson = null;
  if (latest) {
    const [courseId, record] = latest;
    const course = courses.find((item) => item.id === courseId);
    lastLesson = { courseId, course, lesson: courseLessons(course).find((lesson) => lesson.lectureId === record.lastActivity.lectureId), at: record.lastActivity.at };
  }
  return { days, streak, activeDays: days.filter((day) => day.active).length, summaries, lastLesson };
}
