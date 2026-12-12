import { useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { toast } from "react-toastify";
import { getTimetable, updateTimetableEntry, addTimetableEntry, deleteTimetableEntry } from "../../../services/timetable.service.js";
import { readRecord, requestError } from "../../../lib/api.js";
import useRemoteList from "../../../hooks/useRemoteList.js";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import ListFeedback from "../../../components/ui/ListFeedback.jsx";
import SubjectForm from "../components/SubjectForm.jsx";
import TimeTable from "../components/TimeTable.jsx";
const FIELDS = ["_id", "subject", "day", "time"];
function TimetableContent({ user }) {
  const list = useRemoteList(getTimetable, user?.id, FIELDS);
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
  const remove = async (id) => {
    try { await deleteTimetableEntry(id); list.setData((previous) => previous.filter((item) => item._id !== id)); if (editId === id) setEditId(null); toast.success("Study slot deleted."); return true; }
    catch (error) { toast.error(requestError(error, "Study slot could not be deleted. Try again.")); return false; }
  };
  return <main id="main-content" tabIndex={-1} className="min-h-screen bg-gray-950 px-4 pb-10 pt-28 text-white sm:px-6">
    <PageHeader title="Your Timetable" />
    <SubjectForm key={editId || "new"} editData={list.data.find((item) => item._id === editId) || null} onAdd={save} onCancel={() => setEditId(null)} />
    <ListFeedback {...list} empty={!list.data.length} title="No study slots yet" description="Add a subject, weekday and time to plan your week.">{list.data.length > 0 && <TimeTable data={list.data} onEdit={setEditId} onDelete={remove} />}</ListFeedback>
  </main>;
}
export default function TimeTablePage() { const { user } = useUser(); return <TimetableContent key={user?.id} user={user} />; }
