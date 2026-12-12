import { Activity } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import TimeTablePage from "./TimeTablePage.jsx";
import AssignmentsPage from "./AssignmentsPage.jsx";
import QuizzesPage from "./QuizzesPage.jsx";
import AttendancePage from "./AttendancePage.jsx";
import UploadsPage from "../../uploads/pages/UploadsPage.jsx";
import { PLANNER_TABS, plannerPath, plannerTab } from "../lib/plannerNavigation.js";

const tools = { timetable: TimeTablePage, assignments: AssignmentsPage, files: UploadsPage, reminders: QuizzesPage, activity: AttendancePage };

function PlannerContent() {
  const { search, hash } = useLocation();
  const active = plannerTab(search);
  const requested = new URLSearchParams(search).get("tab");
  if (requested && requested !== active.id) return <Navigate to={plannerPath(active.id, search, hash)} replace />;
  return <main id="main-content" tabIndex={-1} className="mx-auto min-h-screen max-w-7xl px-4 pb-10 pt-28 sm:px-6">
    <PageHeader title="My Planner" description="Plan your study week and keep your deadlines and materials together." />
    <nav aria-label="Planner tools" className="mb-8 flex flex-wrap gap-2 border-b border-slate-600 pb-3">
      {PLANNER_TABS.map((tab) => <Link key={tab.id} id={`planner-link-${tab.id}`} to={plannerPath(tab.id, search, hash)} aria-current={active.id === tab.id ? "page" : undefined} aria-controls={`planner-panel-${tab.id}`} className={`inline-flex min-h-11 min-w-11 items-center rounded-control border px-4 py-2 font-semibold ${active.id === tab.id ? "border-blue-200 bg-blue-950 text-white underline decoration-2 underline-offset-4" : "border-slate-600 bg-surface text-muted hover:text-white"}`}>{tab.label}</Link>)}
    </nav>
    {PLANNER_TABS.map((tab) => {
      const Tool = tools[tab.id];
      // React 19.2 preserves form/DOM state, but cleans up hidden tools' fetch effects/dialogs.
      return <Activity key={tab.id} mode={active.id === tab.id ? "visible" : "hidden"}><section id={`planner-panel-${tab.id}`} aria-labelledby={`planner-link-${tab.id}`}><Tool embedded /></section></Activity>;
    })}
  </main>;
}

export default function PlannerPage() {
  const { user } = useUser();
  return <PlannerContent key={user?.id} />;
}
