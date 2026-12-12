import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import SyllabusList from "../../courses/components/SyllabusList.jsx";

export default function PlayerSyllabus({ course, lectureId, completedLectureIds }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const contentId = useId();
  return <aside aria-label="Course chapters" className="min-w-0 lg:sticky lg:top-24">
    <h2 className="mb-4 hidden text-2xl font-bold lg:block">Course chapters</h2>
    <button type="button" aria-expanded={mobileOpen} aria-controls={contentId} onClick={() => setMobileOpen(!mobileOpen)} className="mb-3 flex min-h-11 w-full items-center justify-between gap-2 rounded-control border border-slate-600 bg-surface px-4 py-3 text-left font-semibold lg:hidden">Course chapters <ChevronDown aria-hidden="true" className={mobileOpen ? "rotate-180" : ""} /></button>
    <div id={contentId} className={`${mobileOpen ? "block" : "hidden"} lg:block lg:max-h-[calc(100dvh-12rem)] lg:overflow-y-auto`}><SyllabusList key={course.id} course={course} currentLessonId={lectureId} completedLectureIds={completedLectureIds} player /></div>
  </aside>;
}
