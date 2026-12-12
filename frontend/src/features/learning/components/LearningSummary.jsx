import Card from "../../../components/ui/Card.jsx";
import { BookOpen, CircleCheck, Award } from "lucide-react";

export default function LearningSummary({ summary, loading }) {
  const metrics = [
    { label: "Courses in progress", value: summary.inProgress, icon: BookOpen },
    { label: "Lessons completed", value: summary.lessonsCompleted, icon: CircleCheck },
    { label: "Certificates earned", value: summary.certificatesEarned, icon: Award },
  ];
  return <section aria-labelledby="learning-summary" className="mb-8 space-y-3">
    <h2 id="learning-summary" className="sr-only">Learning summary</h2>
    <dl className="grid gap-4 sm:grid-cols-3">{metrics.map((metric) => { const Icon = metric.icon; return <Card as="div" key={metric.label} className="space-y-3"><dt className="flex items-center gap-2 text-muted"><Icon size={20} aria-hidden="true" />{metric.label}</dt><dd className="text-3xl font-bold">{metric.value}</dd></Card>; })}</dl>
    <p className="text-sm text-muted">In progress means lessons or quiz requirements remain. Earned certificates count saved first issuance, even if a lesson is later unmarked.</p>
    {summary.unavailable > 0 && <p role="status" className="text-sm text-amber-200">{summary.unavailable} saved {summary.unavailable === 1 ? "course outline is" : "course outlines are"} {loading ? "still loading" : "unavailable"}. Progress and lesson totals include available outlines only; saved certificate dates are retained below.</p>}
  </section>;
}
