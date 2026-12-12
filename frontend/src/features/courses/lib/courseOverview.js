export function courseLessons(course) {
  return (Array.isArray(course?.courseContent) ? course.courseContent : [])
    .flatMap((chapter) => Array.isArray(chapter?.chapterContent) ? chapter.chapterContent : [])
    .filter((lesson) => lesson && typeof lesson.lectureId === "string" && lesson.lectureId.trim());
}

export function lessonSeconds(lesson) {
  if (Number.isFinite(lesson?.durationSeconds) && lesson.durationSeconds > 0) return lesson.durationSeconds;
  if (Number.isFinite(lesson?.lectureDuration) && lesson.lectureDuration > 0) return lesson.lectureDuration * 60;
  return null;
}

export function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return "Duration not listed";
  const minutes = Math.ceil(seconds / 60);
  return minutes >= 60 ? `${Math.floor(minutes / 60)} hr${minutes % 60 ? ` ${minutes % 60} min` : ""}` : `${minutes} min`;
}

export function courseDuration(course) {
  const durations = courseLessons(course).map(lessonSeconds);
  const total = durations.reduce((sum, seconds) => sum + (seconds || 0), 0);
  if (!total) return "Duration not listed";
  return `About ${formatDuration(total)}${durations.includes(null) ? " listed; some durations unavailable" : ""}`;
}

export function youtubeLessonUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return null;
    const id = url.hostname === "youtu.be" ? url.pathname.slice(1)
      : ["youtube.com", "www.youtube.com"].includes(url.hostname) && url.pathname === "/watch" ? url.searchParams.get("v") : null;
    return /^[\w-]{11}$/.test(id || "") ? `https://www.youtube.com/watch?v=${id}` : null;
  } catch {
    return null;
  }
}
