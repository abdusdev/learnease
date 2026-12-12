import { useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import { getAttendanceSummary } from "../../../services/attendance.service.js";
import useRemoteList from "../../../hooks/useRemoteList.js";
import ListFeedback from "../../../components/ui/ListFeedback.jsx";
import StatusText from "../../../components/ui/StatusText.jsx";
import Card from "../../../components/ui/Card.jsx";
const FIELDS = ["subject"];
const count = (value) => Number.isFinite(value) ? value : "Not available";
export default function AttendanceSummary({ version = 0, embedded = false }) {
  const Heading = embedded ? "h3" : "h2";
  const SubjectHeading = embedded ? "h4" : "h3";
  const { user } = useUser();
  const list = useRemoteList(getAttendanceSummary, user?.id, FIELDS);
  const { retry } = list;
  useEffect(() => { if (version) retry(); }, [version, retry]);
  return <section className="mt-10"><Heading className={embedded ? "text-xl font-bold" : "text-2xl font-bold"}>Attendance summary</Heading><ListFeedback {...list} empty={!list.data.length} title="No attendance summary yet" description="Your totals will appear after study slots and attendance are recorded."><div className="grid gap-4 md:grid-cols-3">{list.data.map((item, index) => <Card key={`${item.subject}-${index}`} className="space-y-2"><SubjectHeading className={embedded ? "text-lg font-semibold" : "text-xl font-semibold"}>{item.subject}</SubjectHeading><StatusText state="complete" className="text-muted">Present: {count(item.present)}</StatusText><StatusText state="absent" className="text-muted">Absent: {count(item.absent)}</StatusText><p className="font-semibold">Attendance: {Number.isFinite(item.percentage) ? `${item.percentage}%` : "Not available"}</p></Card>)}</div></ListFeedback></section>;
}
