import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { courseLessons, formatDuration, lessonSeconds, youtubeLessonUrl } from "../lib/courseOverview.js";
import { lessonPlayerPath } from "../../../lib/learningNavigation.js";
import EmptyState from "../../../components/ui/EmptyState.jsx";
import Button from "../../../components/ui/Button.jsx";

export default function SyllabusList({ course, currentLessonId, completedLectureIds = [], player = false }) {
  const currentChapter = course.courseContent.find((chapter) => chapter.chapterContent.some((lesson) => lesson.lectureId === currentLessonId))?.chapterId;
  const [expanded, setExpanded] = useState(() => currentChapter ? { [currentChapter]: true } : {});
  useEffect(() => {
    if (currentChapter) setExpanded((previous) => previous[currentChapter] ? previous : { ...previous, [currentChapter]: true });
  }, [currentChapter]);

  if (!courseLessons(course).length) return <EmptyState title="No lessons yet" description="Choose another course or check this course again later." action={<Button to="/courselist" variant="secondary">Browse courses</Button>} />;
  return <div className="space-y-3">{course.courseContent.map((chapter) => <details key={chapter.chapterId} open={Boolean(expanded[chapter.chapterId])} onToggle={(event) => {
    const open = event.currentTarget.open;
    setExpanded((previous) => previous[chapter.chapterId] === open ? previous : { ...previous, [chapter.chapterId]: open });
  }} className="rounded-control border border-slate-600 bg-surface px-4 text-white">
    <summary className="min-h-11 cursor-pointer py-3 font-semibold">{chapter.chapterTitle}<span className="ml-2 text-sm font-normal text-muted">{chapter.chapterContent.length} lessons</span></summary>
    {chapter.chapterContent.length ? <ul className="divide-y divide-slate-700">{chapter.chapterContent.map((lesson) => {
      const current = lesson.lectureId === currentLessonId;
      const done = completedLectureIds.includes(lesson.lectureId);
      const video = youtubeLessonUrl(lesson.lectureUrl);
      return <li key={lesson.lectureId} id={`lesson-${lesson.lectureId}`} tabIndex={-1} aria-current={current ? "step" : undefined} className={`min-w-0 rounded-control py-3 ${current ? "border-l-4 border-blue-300 bg-blue-950 px-3" : ""}`}>
        <div className="flex flex-wrap items-start justify-between gap-2">
          {player ? <Link to={lessonPlayerPath(course.id, lesson.lectureId)} aria-current={current ? "page" : undefined} className="inline-flex min-h-11 min-w-0 items-center rounded font-medium text-blue-100 underline [overflow-wrap:anywhere]">{lesson.lectureTitle}</Link> : <span className="font-medium [overflow-wrap:anywhere]">{lesson.lectureTitle}</span>}
          <span className="text-sm text-muted">{formatDuration(lessonSeconds(lesson))}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          {current && <span className="font-bold text-blue-200">{player ? "Current lesson" : "Next unfinished lesson"}</span>}
          {done && <span className="inline-flex items-center gap-1 font-semibold"><CheckCircle2 size={16} aria-hidden="true" />Done</span>}
        </div>
        {!player && (video ? <a href={video} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded text-sm text-blue-200 underline">Open on YouTube <ExternalLink size={15} aria-hidden="true" /><span className="sr-only">: {lesson.lectureTitle} (new tab)</span></a> : <p className="mt-2 text-sm text-muted">Video link unavailable.</p>)}
      </li>;
    })}</ul> : <p className="py-3 text-sm text-muted">No lessons in this chapter yet.</p>}
  </details>)}</div>;
}
