import { useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import { Paper } from '@mantine/core';
import { Plus } from 'lucide-react';
import { getQuizReminders } from '../../../services/quiz.service.js';
import useUndoableList from '../../../hooks/useUndoableList.js';
import PageHeader from '../../../components/ui/PageHeader.jsx';
import Button from '../../../components/ui/Button.jsx';
import ListFeedback from '../../../components/ui/ListFeedback.jsx';
import EditorDrawer from '../../../components/ui/EditorDrawer.jsx';
import QuizForm from '../components/QuizForm.jsx';
import QuizTable from '../components/QuizTable.jsx';
const FIELDS = ['_id', 'quizName', 'quizDate', 'quizTime'];
function ReminderContent({ user }) {
  const list = useUndoableList(getQuizReminders, user?.id, FIELDS, 'reminders'); const [editId, setEditId] = useState(null), [open, setOpen] = useState(false);
  function saved(record) { list.setData(previous => previous.some(item => item._id === record._id) ? previous.map(item => item._id === record._id ? record : item) : [...previous, record]); setEditId(null); setOpen(false); }
  function remove(id) { const record = list.data.find(item => item._id === id); if (!record) return false; const staged = list.queueDelete(record, `Quiz reminder: ${record.quizName}`, `Delete quiz reminder: ${record.quizName}`); if (staged && editId === id) { setEditId(null); setOpen(false); } return staged; }
  return <><PageHeader title="Reminders" description="Save your own quiz dates here. Course assessments are inside each course." action={<Button onClick={() => { setEditId(null); setOpen(true); }} leftSection={<Plus size={18} aria-hidden="true" />}>Add reminder</Button>} /><Paper p={0}><ListFeedback inset {...list} empty={!list.data.length} title="No quiz reminders yet" description="Add a quiz date and time to keep it in view.">{list.data.length > 0 && <QuizTable data={list.data} onEdit={record => { setEditId(record._id); setOpen(true); }} onDelete={remove} />}</ListFeedback></Paper><EditorDrawer opened={open} onClose={() => setOpen(false)} title={editId ? 'Edit reminder' : 'New quiz reminder'}><QuizForm key={editId || 'new'} userId={user?.id} editData={list.data.find(item => item._id === editId) || null} onSuccess={saved} onCancel={() => { setEditId(null); setOpen(false); }} /></EditorDrawer></>;
}
export default function QuizzesPage() { const { user } = useUser(); return <ReminderContent key={user?.id} user={user} />; }