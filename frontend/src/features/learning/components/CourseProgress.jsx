import { progressPercent, progressSummary } from "../../../lib/learningStore.js";

export default function CourseProgress({ course, record }) {
  const { completed, total } = progressSummary(course, record);
  const percent = progressPercent(course, record);
  const text = `${percent}% - ${completed} of ${total} lessons`;
  return <div className="space-y-2"><progress value={percent} max={100} aria-label={`${course.courseTitle} progress`} aria-valuetext={text} className="h-3 w-full overflow-hidden rounded-full bg-slate-700 [&::-moz-progress-bar]:bg-blue-300 [&::-webkit-progress-bar]:bg-slate-700 [&::-webkit-progress-value]:bg-blue-300">{percent}%</progress><p className="text-sm font-semibold text-white">{text}</p></div>;
}
