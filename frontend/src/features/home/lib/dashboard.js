import { continueCoursePath } from '../../../lib/learningNavigation.js';
import { certificateStatus, progressSummary } from '../../../lib/learningStore.js';
import { courseLessons } from '../../courses/lib/courseOverview.js';
export function dashboardCourses(state, courses) {
  return Object.entries(state).map(([id, record]) => {
    const course = courses.find(item => item.id === id); if (!course) return null;
    const progress = progressSummary(course, record); const lessons = courseLessons(course);
    const lesson = lessons.find(item => item.lectureId === record.lastLectureId) || lessons.find(item => !record.completedLectureIds.includes(item.lectureId)) || lessons[0];
    return { course, record, progress, lesson, path: continueCoursePath(course, record), eligible: certificateStatus(course, record).eligible };
  }).filter(Boolean).sort((a, b) => Date.parse(b.record.lastActivity?.at || b.record.enrolledAt) - Date.parse(a.record.lastActivity?.at || a.record.enrolledAt));
}