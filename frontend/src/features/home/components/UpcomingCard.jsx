import { useEffect, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
import { BookOpen, Calendar, Clock } from "lucide-react";
import Card from "../../../components/ui/Card.jsx";
import Button from "../../../components/ui/Button.jsx";
import { useCourses } from "../../../hooks/useCourses.js";
import useRecentCourse from "../../../hooks/useRecentCourse.js";
import { getTimetable } from "../../../services/timetable.service.js";
import { getAssignments } from "../../../services/assignment.service.js";
import { nextDeadline, nextStudySlot } from "../lib/upcoming.js";
import { readList } from "../../../lib/api.js";

const formatDate = (date) => date.toLocaleString(undefined, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

export default function UpcomingCard() {
  const { user } = useUser();
  const userId = user?.id;
  const { courses } = useCourses();
  const recent = useRecentCourse(userId);
  const course = courses.find((item) => item.id === recent.courseId);
  const [attempt, setAttempt] = useState(0);
  const [planner, setPlanner] = useState({ loading: true, deadline: null, slot: null, deadlineError: false, slotError: false });
  useEffect(() => {
    if (!userId) return;
    let active = true;
    const controller = new AbortController();
    setPlanner((previous) => ({ ...previous, loading: true }));
    Promise.allSettled([getAssignments(userId, { signal: controller.signal }).then((response) => readList(response, ["_id", "assignmentName", "deadlineDate", "deadlineTime"])), getTimetable(userId, { signal: controller.signal }).then((response) => readList(response, ["_id", "subject", "day", "time"]))])
      .then(([assignments, timetable]) => {
        if (!active) return;
        setPlanner({
          loading: false,
          deadline: assignments.status === "fulfilled" ? nextDeadline(assignments.value) : null,
          slot: timetable.status === "fulfilled" ? nextStudySlot(timetable.value) : null,
          deadlineError: assignments.status === "rejected", slotError: timetable.status === "rejected",
        });
      });
    return () => { active = false; controller.abort(); };
  }, [userId, attempt]);
  return <div className="mx-auto max-w-7xl px-4 sm:px-6"><Card aria-labelledby="upcoming-title">
    <h2 id="upcoming-title" className="mb-4 text-2xl font-bold">Your next steps</h2>
    {planner.loading && <p role="status" className="mb-4 text-muted">Loading your planner…</p>}
    <ul className="grid gap-6 md:grid-cols-3">
      <li><BookOpen className="mb-2 text-blue-300" aria-hidden="true" /><h3 className="font-semibold">Continue learning</h3><Link className="inline-flex min-h-11 items-center rounded underline" to={course ? `/course-page/${course.id}` : "/courselist"}>{course ? `Last viewed: ${course.courseTitle}` : "Choose your first course"}</Link>{recent.error && <p className="text-sm text-muted">{recent.error} You can still browse courses.</p>}</li>
      <li><Clock className="mb-2 text-blue-300" aria-hidden="true" /><h3 className="font-semibold">Next deadline</h3><Link className="inline-flex min-h-11 items-center rounded underline" to="/assignments">{planner.deadlineError ? "Open assignments" : planner.deadline ? planner.deadline.assignmentName : planner.loading ? "Loading…" : "Add an assignment"}</Link>{planner.deadline && <p className="text-sm text-muted">{formatDate(planner.deadline.date)}</p>}{planner.deadlineError && <p role="status" className="text-sm text-muted">Deadlines could not be loaded.</p>}</li>
      <li><Calendar className="mb-2 text-blue-300" aria-hidden="true" /><h3 className="font-semibold">Next study slot</h3><Link className="inline-flex min-h-11 items-center rounded underline" to="/timetable">{planner.slotError ? "Open timetable" : planner.slot ? planner.slot.subject : planner.loading ? "Loading…" : "Plan a study slot"}</Link>{planner.slot && <p className="text-sm text-muted">{formatDate(planner.slot.date)}</p>}{planner.slotError && <p role="status" className="text-sm text-muted">Study slots could not be loaded.</p>}</li>
    </ul>
    {(planner.deadlineError || planner.slotError) && <Button variant="secondary" className="mt-4" disabled={planner.loading} onClick={() => setAttempt((value) => value + 1)}>Retry planner</Button>}
  </Card></div>;
}
