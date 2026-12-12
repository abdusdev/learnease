import { useRef, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { toast } from "react-toastify";
import { getTodayAttendance, markAttendance } from "../../../services/attendance.service.js";
import { readRecord, requestError } from "../../../lib/api.js";
import useRemoteList from "../../../hooks/useRemoteList.js";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import Card from "../../../components/ui/Card.jsx";
import Button from "../../../components/ui/Button.jsx";
import ListFeedback from "../../../components/ui/ListFeedback.jsx";
import StatusText from "../../../components/ui/StatusText.jsx";
import AttendanceSummary from "../components/AttendanceSummary.jsx";
import { formatTime12h } from "../lib/display.js";
const FIELDS = ["_id", "subject", "time"];
function AttendanceContent({ user, embedded }) {
  const Container = embedded ? "section" : "main";
  const Heading = embedded ? "h3" : "h2";
  const list = useRemoteList(getTodayAttendance, user?.id, FIELDS);
  const [saving, setSaving] = useState(false);
  const [version, setVersion] = useState(0);
  const pending = useRef(false);
  const mark = async (classId, status) => {
    if (pending.current) return;
    pending.current = true;
    setSaving(true);
    try {
      const record = await readRecord(await markAttendance({ userId: user.id, classId, status }), ["classId", "status"]);
      list.setData((previous) => previous.map((item) => item._id === record.classId ? { ...item, attendanceStatus: record.status } : item));
      setVersion((value) => value + 1);
      toast.success("Attendance saved.");
    } catch (error) { toast.error(requestError(error, "Attendance could not be saved. Try again.")); }
    finally { pending.current = false; setSaving(false); }
  };
  return <Container id={embedded ? undefined : "main-content"} tabIndex={embedded ? undefined : -1} className={embedded ? "min-w-0" : "mx-auto min-h-screen max-w-7xl px-4 pb-10 pt-28 sm:px-6"}>
    <PageHeader level={embedded ? 2 : 1} title="Your Activity" description="Today's classes and attendance." />
    {saving && <p role="status">Saving attendance…</p>}
    <ListFeedback {...list} empty={!list.data.length} title="No classes today" description="Plan a weekly study slot to see it here on the scheduled day." action={<Button to="/planner?tab=timetable">Open timetable</Button>}>
      <div className="grid gap-4 md:grid-cols-3">{list.data.map((item) => <Card key={item._id} className="space-y-3"><Heading className="text-xl font-semibold">{item.subject}</Heading><p className="text-muted">{formatTime12h(item.time)}</p><StatusText className="text-muted" state={item.attendanceStatus === "present" ? "complete" : item.attendanceStatus === "absent" ? "absent" : "incomplete"}>Status: {item.attendanceStatus === "present" ? "Present" : item.attendanceStatus === "absent" ? "Absent" : "Not recorded"}</StatusText><div className="flex flex-wrap gap-3"><Button disabled={saving || item.attendanceStatus === "present"} onClick={() => mark(item._id, "present")}>Present</Button><Button variant="secondary" disabled={saving || item.attendanceStatus === "absent"} onClick={() => mark(item._id, "absent")}>Absent</Button></div></Card>)}</div>
    </ListFeedback>
    <AttendanceSummary embedded={embedded} version={version} />
  </Container>;
}
export default function AttendancePage({ embedded = false }) { const { user } = useUser(); return <AttendanceContent key={user?.id} user={user} embedded={embedded} />; }
