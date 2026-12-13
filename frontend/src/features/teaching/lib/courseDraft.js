import { youtubeLessonUrl } from '../../courses/lib/courseOverview.js';
import { validateCourseQuiz, getCourseQuiz } from '../../../lib/courseQuiz.js';

export const newLesson = () => ({ id: crypto.randomUUID(), chapter: '', title: '', url: '', minutes: '' });
export const newQuestion = () => ({ id: crypto.randomUUID(), question: '', options: ['', ''], correctIndex: null, explanation: '' });
export const newCourseDraft = () => ({ title: '', description: '', category: 'Programming', level: 'Beginner', image: '', lessons: [newLesson()], quiz: [newQuestion()] });
export function imageUrl(value) {
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password ? url.href : null; } catch { return null; }
}
export function validateCourseDraft(draft) {
  const errors = {};
  for (const [field, label, max] of [['title', 'title', 120], ['description', 'description', 3000], ['category', 'category', 60]]) {
    if (!draft[field]?.trim() || draft[field].trim().length > max) errors[field] = `Enter a ${label} of 1–${max} characters.`;
  }
  if (!['Beginner', 'Intermediate', 'Advanced'].includes(draft.level)) errors.level = 'Choose a level.';
  if (!imageUrl(draft.image)) errors.image = 'Enter a full https image link.';
  if (!draft.lessons.length || draft.lessons.length > 50) errors.lessons = 'Add 1–50 lessons.';
  draft.lessons.forEach((lesson, index) => {
    for (const [field, label] of [['chapter', 'chapter name'], ['title', 'lesson title']]) {
      if (!lesson[field]?.trim() || lesson[field].trim().length > 120) errors[`${index}.${field}`] = `Enter a ${label} of 1–120 characters.`;
    }
    if (!youtubeLessonUrl(lesson.url)) errors[`${index}.url`] = 'Copy a full video link from YouTube, then try again.';
    if (!Number.isFinite(Number(lesson.minutes)) || Number(lesson.minutes) <= 0 || Number(lesson.minutes) > 1440) errors[`${index}.minutes`] = 'Enter a duration above 0 and up to 1440 minutes.';
  });
  return { ...errors, ...validateCourseQuiz(draft.quiz) };
}
export function draftToCourse(draft, user) {
  const courseContent = [];
  draft.lessons.forEach(lesson => {
    let chapter = courseContent.at(-1);
    if (chapter?.chapterTitle !== lesson.chapter.trim()) {
      chapter = { chapterId: `chapter-${courseContent.length + 1}`, chapterTitle: lesson.chapter.trim(), chapterContent: [] };
      courseContent.push(chapter);
    }
    chapter.chapterContent.push({ lectureId: lesson.id, lectureTitle: lesson.title.trim(), lectureUrl: youtubeLessonUrl(lesson.url), lectureDuration: Number(lesson.minutes), durationSeconds: Number(lesson.minutes) * 60 });
  });
  return { courseTitle: draft.title.trim(), courseDescription: draft.description.trim(), shortDescription: draft.description.trim().slice(0, 180), category: draft.category.trim(), level: draft.level, img: imageUrl(draft.image), instructor: user.fullName || user.firstName || 'Course teacher', createdBy: user.id, courseContent, quiz: getCourseQuiz(draft) };
}
export function moveLesson(lessons, index, offset) {
  const target = index + offset;
  if (target < 0 || target >= lessons.length) return lessons;
  const result = [...lessons];
  [result[index], result[target]] = [result[target], result[index]];
  return result;
}
