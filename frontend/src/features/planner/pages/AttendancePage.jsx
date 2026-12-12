import useLearning from "../../../hooks/useLearning.js";
import useUndoableList from "../../../hooks/useUndoableList.js";
import usePlannerClock from "../hooks/usePlannerClock.js";
import { getTimetable } from "../../../services/timetable.service.js";
import { studyActivity } from "../lib/studyActivity.js";
import { sortStudySlots } from "../lib/studySlots.js";
import { formatTime12h } from "../lib/display.js";
import { lessonPlayerPath } from "../../../lib/learningNavigation.js";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import Card from "../../../components/ui/Card.jsx";
import Button from "../../../components/ui/Button.jsx";
import ErrorState from "../../../components/ui/ErrorState.jsx";
import Skeleton from "../../../components/ui/Skeleton.jsx";
import ListFeedback from "../../../components/ui/ListFeedback.jsx";
import AttendanceSummary from "../components/AttendanceSummary.jsx";
import { CheckCircle2, MinusCircle, Flame, BookOpen } from "lucide-react";

const FIELDS = ["_id", "subject", "day", "time"];
export default function AttendancePage({ embedded = false }) {
  const learning = useLearning();
  const now = usePlannerClock();
  const timetable = useUndoableList(getTimetable, learning.userId, FIELDS, "timetable");
  const activity = studyActivity(learning.state, learning.courses, now);
  const weekday = now.toLocaleDateString("en-US", { weekday: "long" });
  const planned = sortStudySlots(timetable.data.filter((item) => item.day === weekday));
  const Container = embedded ? "section" : "main";
  const Heading = embedded ? "h3" : "h2";
  const SlotHeading = embedded ? "h4" : "h3";
  const last = activity.lastLesson;
  return <Container id={embedded ? undefined : "main-content"} tabIndex={embedded ? undefined : -1} className={embedded ? "min-w-0" : "mx-auto min-h-screen max-w-7xl px-4 pb-10 pt-28 sm:px-6"}>
    <PageHeader level={embedded ? 2 : 1} title="Your Activity" description="Lesson visits and completions saved in this browser for your account. Opening a lesson records a study day; it does not prove that a video was watched." />
    {!learning.isLoaded ? <><p role="status">Loading your study activity…</p><Skeleton className="mt-4 h-40 w-full" /></>
      : learning.error ? <ErrorState message={learning.error} onRetry={learning.retry} retryLabel="Retry learning data" /> : <>
        {learning.warning && <p role="status" className="mb-4 text-amber-200">{learning.warning}</p>}
        <Card className="space-y-4">
          <Heading className="text-xl font-bold">Last seven days</Heading>
          <ul className="grid grid-cols-7 gap-1 sm:gap-3">{activity.days.map((day) => { const Icon = day.active ? CheckCircle2 : MinusCircle; return <li key={day.key} aria-label={`${day.date.toLocaleDateString(undefined, { dateStyle: "full" })}: ${day.active ? "Studied" : "No activity"}`} className={`flex min-w-0 flex-col items-center gap-2 rounded-control border px-1 py-3 ${day.active ? "border-blue-200 bg-blue-950" : "border-slate-600 bg-field"}`}><span className="text-xs sm:text-sm">{day.date.toLocaleDateString(undefined, { weekday: "short" })}</span><span className="font-semibold">{day.date.getDate()}</span><Icon size={20} aria-hidden="true" /></li>; })}</ul>
          <p className="text-sm text-muted">Check: studied · Minus: no recorded activity. {activity.activeDays} of the last 7 days studied.</p>
          <p className="flex items-center gap-2 font-semibold"><Flame aria-hidden="true" size={22} />Current streak: {activity.streak} {activity.streak === 1 ? "day" : "days"}</p>
          <p className="text-sm text-muted">Consecutive study days ending today or yesterday. Your streak stays available until you miss a full day.</p>
        </Card>
        <Card className="mt-6 space-y-3">
          <Heading className="flex items-center gap-2 text-xl font-bold"><BookOpen size={22} aria-hidden="true" />Last lesson</Heading>
          {last ? <><p className="font-semibold">{last.lesson?.lectureTitle || "Saved lesson unavailable"}</p><p className="text-muted">{last.course?.courseTitle || "Saved course unavailable"}</p><p className="text-sm text-muted">Last activity: {new Date(last.at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}</p><Button to={last.course && last.lesson ? lessonPlayerPath(last.courseId, last.lesson.lectureId) : "/my-learning"}>{last.lesson ? "Open last lesson" : "Open My Learning"}</Button></> : <><p className="text-muted">Open a lesson to record your latest visit. Earlier study dates are kept even when they have no saved lesson timestamp.</p><Button to="/my-learning">Open My Learning</Button></>}
        </Card>
        {learning.coursesError && <ErrorState message={learning.coursesError} onRetry={learning.retryCourses} retryLabel="Retry course loading" />}
        <AttendanceSummary summaries={activity.summaries} embedded={embedded} retryCourses={learning.retryCourses} />
      </>}
    <section className="mt-8"><Heading className="text-xl font-bold">Planned today</Heading><p className="mt-2 text-sm text-muted">{weekday}'s timetable slots. A plan is separate from recorded lesson activity.</p>
      <ListFeedback {...timetable} empty={!planned.length} title="No study slots planned today" description="Add a weekly slot to plan your next study session." action={<Button to="/planner?tab=timetable">Open timetable</Button>}>
        <div className="grid gap-4 md:grid-cols-3">{planned.map((item) => <Card key={item._id} className="space-y-3"><SlotHeading className="text-lg font-semibold">{item.subject}</SlotHeading><p className="text-muted">{formatTime12h(item.time)}</p><Button to="/planner?tab=timetable" variant="secondary">Open timetable</Button></Card>)}</div>
      </ListFeedback>
    </section>
  </Container>;
}
