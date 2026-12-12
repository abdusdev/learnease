import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import Badge from "../../../components/ui/Badge.jsx";

export default function CourseCard({ course, catalogueSearch = "", to, actionLabel, children }) {
  const titleId = useId();
  const [failedImage, setFailedImage] = useState(null);
  const image = course.img || course.image;
  const lessonCount = (course.courseContent || []).reduce((total, chapter) => total + (chapter.chapterContent?.length || 0), 0);
  return <Link to={to || `/course-page/${course.id}`} state={{ catalogueSearch }} aria-labelledby={actionLabel ? undefined : titleId} aria-label={actionLabel ? `${actionLabel}: ${course.courseTitle}` : undefined} className="group block h-full min-w-0 overflow-hidden rounded-panel border border-slate-600 bg-surface shadow-md transition hover:border-blue-300 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-blue-300">
    {image && failedImage !== image
      ? <img src={image} alt={`${course.courseTitle} course`} loading="lazy" onError={() => setFailedImage(image)} className="h-44 w-full object-cover" />
      : <div role="img" aria-label={`${course.courseTitle} image unavailable`} className="flex h-44 items-center justify-center bg-slate-800"><BookOpen size={40} aria-hidden="true" /></div>}
    <div className="space-y-3 p-page">
      <h3 id={titleId} className="text-xl font-semibold text-white group-hover:underline">{course.courseTitle}</h3>
      <Badge icon={GraduationCap}>{course.level}</Badge>
      <p className="text-sm text-muted">{lessonCount} {lessonCount === 1 ? "lesson" : "lessons"} · Free</p>
      <p className="text-sm leading-relaxed text-muted">{course.shortDescription}</p>
      {children}
      {actionLabel && <span className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-200 underline">{actionLabel}<ArrowRight size={18} aria-hidden="true" /></span>}
    </div>
  </Link>;
}
