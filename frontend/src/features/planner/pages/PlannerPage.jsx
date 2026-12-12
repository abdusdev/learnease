import { Activity } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import Page from '../../../components/ui/Page.jsx';
import TimeTablePage from './TimeTablePage.jsx';
import AssignmentsPage from './AssignmentsPage.jsx';
import QuizzesPage from './QuizzesPage.jsx';
import AttendancePage from './AttendancePage.jsx';
import UploadsPage from '../../uploads/pages/UploadsPage.jsx';
import { PLANNER_TABS, plannerPath, plannerTab } from '../lib/plannerNavigation.js';
const tools = { timetable: TimeTablePage, assignments: AssignmentsPage, files: UploadsPage, reminders: QuizzesPage, activity: AttendancePage };
function PlannerContent() {
  const { search, hash } = useLocation(); const active = plannerTab(search), requested = new URLSearchParams(search).get('tab');
  if (requested && requested !== active.id) return <Navigate to={plannerPath(active.id, search, hash)} replace />;
  return <Page>{PLANNER_TABS.map(tab => { const Tool = tools[tab.id]; return <Activity key={tab.id} mode={active.id === tab.id ? 'visible' : 'hidden'}><section id={`planner-panel-${tab.id}`} aria-label={tab.label}><Tool embedded /></section></Activity>; })}</Page>;
}
export default function PlannerPage() { const { user } = useUser(); return <PlannerContent key={user?.id} />; }