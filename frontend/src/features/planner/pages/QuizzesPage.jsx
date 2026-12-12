import { useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { getQuizReminders } from "../../../services/quiz.service.js";
import useUndoableList from "../../../hooks/useUndoableList.js";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import ListFeedback from "../../../components/ui/ListFeedback.jsx";
import QuizForm from "../components/QuizForm.jsx";
import QuizTable from "../components/QuizTable.jsx";
const FIELDS = ["_id", "quizName", "quizDate", "quizTime"];
function ReminderContent({ user, embedded }) {
  const Container = embedded ? "section" : "main";
  const list = useUndoableList(getQuizReminders, user?.id, FIELDS, "reminders");
  const [editId, setEditId] = useState(null);
  const saved = (record) => { list.setData((previous) => previous.some((item) => item._id === record._id) ? previous.map((item) => item._id === record._id ? record : item) : [...previous, record]); setEditId(null); };
  const removed = (id) => {
    const record = list.data.find((item) => item._id === id);
    if (!record) return false;
    const staged = list.queueDelete(record, `Quiz reminder: ${record.quizName}`, `Delete quiz reminder: ${record.quizName}`);
    if (staged && editId === id) setEditId(null);
    return staged;
  };
  return <Container id={embedded ? undefined : "main-content"} tabIndex={embedded ? undefined : -1} className={embedded ? "min-w-0" : "min-h-screen bg-gray-950 px-4 pb-10 pt-28 text-white sm:px-6"}>
    <PageHeader level={embedded ? 2 : 1} title="Quiz reminders" description="Plan quiz dates here. Open a course page to take its assessment." />
    <QuizForm key={editId || "new"} userId={user?.id} editData={list.data.find((item) => item._id === editId) || null} onSuccess={saved} onCancel={() => setEditId(null)} />
    <ListFeedback {...list} empty={!list.data.length} title="No quiz reminders yet" description="Add a future quiz date and time to keep it here.">{list.data.length > 0 && <QuizTable data={list.data} onEdit={(record) => setEditId(record._id)} onDelete={removed} />}</ListFeedback>
  </Container>;
}
export default function QuizzesPage({ embedded = false }) { const { user } = useUser(); return <ReminderContent key={user?.id} user={user} embedded={embedded} />; }
