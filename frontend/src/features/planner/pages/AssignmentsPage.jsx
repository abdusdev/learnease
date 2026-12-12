import { useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import { Paper } from '@mantine/core';
import { Plus } from 'lucide-react';
import { toast } from 'react-toastify';
import { getAssignments, updateAssignment, addAssignment } from '../../../services/assignment.service.js';
import { readRecord, requestError } from '../../../lib/api.js';
import useUndoableList from '../../../hooks/useUndoableList.js';
import PageHeader from '../../../components/ui/PageHeader.jsx';
import Button from '../../../components/ui/Button.jsx';
import ListFeedback from '../../../components/ui/ListFeedback.jsx';
import EditorDrawer from '../../../components/ui/EditorDrawer.jsx';
import AssignmentForm from '../components/AssignmentForm.jsx';
import AssignmentsTable from '../components/AssignmentsTable.jsx';
const FIELDS = ['_id', 'assignmentName', 'deadlineDate', 'deadlineTime'];
function AssignmentContent({ user }) {
  const list = useUndoableList(getAssignments, user?.id, FIELDS, 'assignments'); const [editId, setEditId] = useState(null), [open, setOpen] = useState(false);
  async function save(values) { try { const response = editId ? await updateAssignment(editId, { ...values, userId: user.id }) : await addAssignment({ ...values, userId: user.id }); const record = await readRecord(response, FIELDS); list.setData(previous => editId ? previous.map(item => item._id === editId ? record : item) : [...previous, record]); toast.success(editId ? 'Assignment updated.' : 'Assignment added.'); setEditId(null); setOpen(false); return true; } catch (error) { toast.error(requestError(error, 'Assignment could not be saved. Try again.')); return false; } }
  function remove(id) { const record = list.data.find(item => item._id === id); if (!record) return false; const staged = list.queueDelete(record, `Assignment: ${record.assignmentName}`, `Delete assignment: ${record.assignmentName}`); if (staged && editId === id) { setEditId(null); setOpen(false); } return staged; }
  return <><PageHeader title="Assignments" description="Keep deadlines in order and spot what needs attention." action={<Button onClick={() => { setEditId(null); setOpen(true); }} leftSection={<Plus size={18} aria-hidden="true" />}>Add assignment</Button>} /><Paper p={0}><ListFeedback inset {...list} empty={!list.data.length} title="No assignments yet" description="Add an assignment and its deadline.">{list.data.length > 0 && <AssignmentsTable data={list.data} onEdit={id => { setEditId(id); setOpen(true); }} onDelete={remove} />}</ListFeedback></Paper><EditorDrawer opened={open} onClose={() => setOpen(false)} title={editId ? 'Edit assignment' : 'New assignment'}><AssignmentForm key={editId || 'new'} editData={list.data.find(item => item._id === editId) || null} onAdd={save} onCancel={() => { setEditId(null); setOpen(false); }} /></EditorDrawer></>;
}
export default function AssignmentsPage() { const { user } = useUser(); return <AssignmentContent key={user?.id} user={user} />; }