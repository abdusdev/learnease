import { HttpError } from './httpError.js';

function text(value, max) { return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= max; }
function httpsUrl(value) { try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password ? url : null; } catch { return null; } }
function videoUrl(value) {
  const url = httpsUrl(value);
  if (!url) return null;
  const id = url.hostname === 'youtu.be' ? url.pathname.slice(1) : ['youtube.com', 'www.youtube.com'].includes(url.hostname) && url.pathname === '/watch' ? url.searchParams.get('v') : null;
  return /^[\w-]{11}$/.test(id || '') ? `https://www.youtube.com/watch?v=${id}` : null;
}
function quizInput(input) {
  const fail = () => { throw new HttpError(400, 'Add 1–10 valid quiz questions with different answers and one correct answer each.'); };
  if (!Array.isArray(input) || input.length < 1 || input.length > 10) fail();
  const ids = new Set();
  return input.map(item => {
    if (!item || typeof item !== 'object' || !text(item.id, 120) || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,119}$/.test(item.id.trim()) || ids.has(item.id.trim()) || !text(item.question, 300)) fail();
    ids.add(item.id.trim());
    if (!Array.isArray(item.options) || item.options.length < 2 || item.options.length > 4 || !item.options.every(option => text(option, 200))) fail();
    const options = item.options.map(option => option.trim());
    if (new Set(options.map(option => option.toLowerCase())).size !== options.length || !Number.isInteger(item.correctIndex) || item.correctIndex < 0 || item.correctIndex >= options.length) fail();
    if (item.explanation !== undefined && (typeof item.explanation !== 'string' || item.explanation.trim().length > 500)) fail();
    return { id: item.id.trim(), question: item.question.trim(), options, correctIndex: item.correctIndex, explanation: item.explanation?.trim() || '' };
  });
}
export function courseInput(body) {
  const fail = () => { throw new HttpError(400, 'Check the course details and add valid lessons before publishing.'); };
  if (!body || typeof body !== 'object') fail();
  for (const [field, max] of [['courseTitle', 120], ['courseDescription', 3000], ['category', 60], ['instructor', 200], ['createdBy', 200]]) if (!text(body[field], max)) fail();
  if (!['Beginner', 'Intermediate', 'Advanced'].includes(body.level) || !httpsUrl(body.img)) fail();
  if (!Array.isArray(body.courseContent) || !body.courseContent.length || body.courseContent.length > 50) fail();
  const ids = new Set(); const chapterIds = new Set();
  const courseContent = body.courseContent.map(chapter => {
    if (!chapter || !text(chapter.chapterId, 120) || chapterIds.has(chapter.chapterId) || !text(chapter.chapterTitle, 120) || !Array.isArray(chapter.chapterContent) || !chapter.chapterContent.length || chapter.chapterContent.length > 50) fail();
    chapterIds.add(chapter.chapterId);
    const chapterContent = chapter.chapterContent.map(lesson => {
      if (!lesson || !text(lesson.lectureId, 120) || ids.has(lesson.lectureId) || !text(lesson.lectureTitle, 120) || !videoUrl(lesson.lectureUrl) || typeof lesson.lectureDuration !== 'number' || !Number.isFinite(lesson.lectureDuration) || lesson.lectureDuration <= 0 || lesson.lectureDuration > 1440) fail();
      ids.add(lesson.lectureId);
      return { lectureId: lesson.lectureId, lectureTitle: lesson.lectureTitle.trim(), lectureUrl: videoUrl(lesson.lectureUrl), lectureDuration: lesson.lectureDuration, durationSeconds: lesson.lectureDuration * 60 };
    });
    return { chapterId: chapter.chapterId, chapterTitle: chapter.chapterTitle.trim(), chapterContent };
  });
  if (ids.size > 50) fail();
  return { courseTitle: body.courseTitle.trim(), courseDescription: body.courseDescription.trim(), shortDescription: body.courseDescription.trim().slice(0, 180), category: body.category.trim(), level: body.level, img: httpsUrl(body.img).href, instructor: body.instructor.trim(), createdBy: body.createdBy.trim(), courseContent, quiz: quizInput(body.quiz) };
}
