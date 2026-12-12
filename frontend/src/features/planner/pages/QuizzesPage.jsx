import { useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { getQuizReminders } from "../../../services/quiz.service.js";
import useRemoteList from "../../../hooks/useRemoteList.js";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import ListFeedback from "../../../components/ui/ListFeedback.jsx";
import QuizForm from "../components/QuizForm.jsx";
import QuizTable from "../components/QuizTable.jsx";
const FIELDS = ["_id", "quizName", "quizDate", "quizTime"];
function ReminderContent({ user }) {
  const list = useRemoteList(getQuizReminders, user?.id, FIELDS);
  const [editId, setEditId] = useState(null);
  const saved = (record) => { list.setData((previous) => previous.some((item) => item._id === record._id) ? previous.map((item) => item._id === record._id ? record : item) : [...previous, record]); setEditId(null); };
  const removed = (id) => { list.setData((previous) => previous.filter((item) => item._id !== id)); if (editId === id) setEditId(null); };
  return <main id="main-content" tabIndex={-1} className="min-h-screen bg-gray-950 px-4 pb-10 pt-28 text-white sm:px-6">
    <PageHeader title="Your Reminders" />
    <QuizForm key={editId || "new"} userId={user?.id} editData={list.data.find((item) => item._id === editId) || null} onSuccess={saved} onCancel={() => setEditId(null)} />
    <ListFeedback {...list} empty={!list.data.length} title="No quiz reminders yet" description="Add a future quiz date and time to keep it here.">{list.data.length > 0 && <QuizTable data={list.data} onEdit={(record) => setEditId(record._id)} onDeleteSuccess={removed} />}</ListFeedback>
  </main>;
}
export default function QuizzesPage() { const { user } = useUser(); return <ReminderContent key={user?.id} user={user} />; }
