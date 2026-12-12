import { useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { toast } from "react-toastify";
import { getTimetable, updateTimetableEntry, addTimetableEntry } from "../../../services/timetable.service.js";
import { readRecord, requestError } from "../../../lib/api.js";
import useUndoableList from "../../../hooks/useUndoableList.js";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import ListFeedback from "../../../components/ui/ListFeedback.jsx";
import SubjectForm from "../components/SubjectForm.jsx";
import TimeTable from "../components/TimeTable.jsx";
import ReminderControl from '../components/ReminderControl.jsx';
const FIELDS = ["_id", "subject", "day", "time"];
function TimetableContent({ user, embedded }) {
  const Container = embedded ? "section" : "main";
  const list = useUndoableList(getTimetable, user?.id, FIELDS, "timetable");
  const [editId, setEditId] = useState(null);
  const save = async (values) => {
    try {
      const response = editId ? await updateTimetableEntry(editId, { ...values, userId: user.id }) : await addTimetableEntry({ ...values, userId: user.id });
      const record = await readRecord(response, FIELDS);
      list.setData((previous) => editId ? previous.map((item) => item._id === editId ? record : item) : [...previous, record]);
      setEditId(null);
      toast.success(editId ? "Study slot updated." : "Study slot added.");
      return true;
    } catch (error) { toast.error(requestError(error, "Study slot could not be saved. Try again.")); return false; }
  };
  const remove = (id) => {
    const record = list.data.find((item) => item._id === id);
    if (!record) return false;
    const staged = list.queueDelete(record, `Study slot: ${record.subject}`, `Delete study slot: ${record.subject}`);
    if (staged && editId === id) setEditId(null);
    return staged;
  };
  return <Container id={embedded ? undefined : "main-content"} tabIndex={embedded ? undefined : -1} className={embedded ? "min-w-0" : "min-h-screen bg-gray-950 px-4 pb-10 pt-28 text-white sm:px-6"}>
    <PageHeader level={embedded ? 2 : 1} title="Your Timetable" />
    <ReminderControl />
    <SubjectForm key={editId || "new"} editData={list.data.find((item) => item._id === editId) || null} onAdd={save} onCancel={() => setEditId(null)} />
    <ListFeedback {...list} empty={!list.data.length} title="No study slots yet" description="Add a subject, weekday and time to plan your week.">{list.data.length > 0 && <TimeTable data={list.data} onEdit={setEditId} onDelete={remove} />}</ListFeedback>
  </Container>;
}
export default function TimeTablePage({ embedded = false }) { const { user } = useUser(); return <TimetableContent key={user?.id} user={user} embedded={embedded} />; }
