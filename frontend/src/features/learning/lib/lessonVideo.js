import { youtubeLessonUrl } from "../../courses/lib/courseOverview.js";

export function lessonVideo(lesson, courseTitle) {
  const watch = youtubeLessonUrl(lesson?.lectureUrl);
  const id = watch ? new URL(watch).searchParams.get("v") : null;
  return {
    embed: id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=0&rel=0` : null,
    external: watch || `https://www.youtube.com/results?search_query=${encodeURIComponent(`${courseTitle} ${lesson?.lectureTitle || "lesson"}`)}`,
    isSearch: !watch,
  };
}
