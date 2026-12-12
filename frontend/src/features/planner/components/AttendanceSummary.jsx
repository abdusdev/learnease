import Card from "../../../components/ui/Card.jsx";
import EmptyState from "../../../components/ui/EmptyState.jsx";
import Button from "../../../components/ui/Button.jsx";
import { CalendarCheck } from "lucide-react";

// Retain the existing card layout; totals now describe real browser learning activity.
export default function AttendanceSummary({ summaries, embedded = false, retryCourses }) {
  const Heading = embedded ? "h3" : "h2";
  const SubjectHeading = embedded ? "h4" : "h3";
  return <section className="mt-8 space-y-4">
    <Heading className={embedded ? "text-xl font-bold" : "text-2xl font-bold"}>Study days by course</Heading>
    <p className="text-sm text-muted">Unique days a lesson was opened or marked complete in the last seven days. Multiple visits on one day count once.</p>
    {!summaries.length ? <EmptyState title="No enrolled courses yet" description="Enrol in a course and open a lesson to start recording your study days." action={<Button to="/courselist">Browse courses</Button>} />
      : <div className="grid gap-4 md:grid-cols-3">{summaries.map((item) => <Card key={item.courseId} className="space-y-3">
        <SubjectHeading className={embedded ? "text-lg font-semibold" : "text-xl font-semibold"}>{item.course?.courseTitle || "Saved course unavailable"}</SubjectHeading>
        <p className="flex items-center gap-2"><CalendarCheck size={20} aria-hidden="true" />{item.studyDays} of 7 days studied</p>
        {item.course ? <Button to={`/course-page/${encodeURIComponent(item.courseId)}`} variant="secondary">View course</Button> : <><p className="text-sm text-muted">Your recorded days are kept. Retry loading this course to see its name.</p><Button variant="secondary" onClick={retryCourses}>Retry course loading</Button></>}
      </Card>)}</div>}
  </section>;
}
