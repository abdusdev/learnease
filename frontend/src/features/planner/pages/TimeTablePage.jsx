import { useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import { Paper, Stack } from '@mantine/core';
import { Plus } from 'lucide-react';
import { toast } from 'react-toastify';
import { getTimetable, updateTimetableEntry, addTimetableEntry } from '../../../services/timetable.service.js';
import { readRecord, requestError } from '../../../lib/api.js';
import useUndoableList from '../../../hooks/useUndoableList.js';
import PageHeader from '../../../components/ui/PageHeader.jsx';
import Button from '../../../components/ui/Button.jsx';
import ListFeedback from '../../../components/ui/ListFeedback.jsx';
import EditorDrawer from '../../../components/ui/EditorDrawer.jsx';
import SubjectForm from '../components/SubjectForm.jsx';
import TimeTable from '../components/TimeTable.jsx';
import ReminderControl from '../components/ReminderControl.jsx';
const FIELDS = ['_id', 'subject', 'day', 'time'];
function TimetableContent({ user }) {
  const list = useUndoableList(getTimetable, user?.id, FIELDS, 'timetable'); const [editId, setEditId] = useState(null); const [open, setOpen] = useState(false);
  async function save(values) { try { const response = editId ? await updateTimetableEntry(editId, { ...values, userId: user.id }) : await addTimetableEntry({ ...values, userId: user.id }); const record = await readRecord(response, FIELDS); list.setData(previous => editId ? previous.map(item => item._id === editId ? record : item) : [...previous, record]); toast.success(editId ? 'Study slot updated.' : 'Study slot added.'); setEditId(null); setOpen(false); return true; } catch (error) { toast.error(requestError(error, 'Study slot could not be saved. Try again.')); return false; } }
  function remove(id) { const record = list.data.find(item => item._id === id); if (!record) return false; const staged = list.queueDelete(record, `Study slot: ${record.subject}`, `Delete study slot: ${record.subject}`); if (staged && editId === id) { setEditId(null); setOpen(false); } return staged; }
  return <Stack gap="lg"><PageHeader title="Timetable" description="A weekly plan for focused study time." action={<Button onClick={() => { setEditId(null); setOpen(true); }} leftSection={<Plus size={18} aria-hidden="true" />}>Add study slot</Button>} /><Paper p={0}><ListFeedback inset {...list} empty={!list.data.length} title="No study slots yet" description="Add a course or subject, day and time to start your weekly plan.">{list.data.length > 0 && <TimeTable data={list.data} onEdit={id => { setEditId(id); setOpen(true); }} onDelete={remove} />}</ListFeedback></Paper><ReminderControl /><EditorDrawer opened={open} onClose={() => setOpen(false)} title={editId ? 'Edit study slot' : 'New study slot'}><SubjectForm key={editId || 'new'} editData={list.data.find(item => item._id === editId) || null} onAdd={save} onCancel={() => { setEditId(null); setOpen(false); }} /></EditorDrawer></Stack>;
}
export default function TimeTablePage() { const { user } = useUser(); return <TimetableContent key={user?.id} user={user} />; }