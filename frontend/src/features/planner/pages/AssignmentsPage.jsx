import { useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { toast } from "react-toastify";
import { getAssignments, updateAssignment, addAssignment } from "../../../services/assignment.service.js";
import { readRecord, requestError } from "../../../lib/api.js";
import useUndoableList from "../../../hooks/useUndoableList.js";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import ListFeedback from "../../../components/ui/ListFeedback.jsx";
import AssignmentForm from "../components/AssignmentForm.jsx";
import AssignmentsTable from "../components/AssignmentsTable.jsx";
const FIELDS = ["_id", "assignmentName", "deadlineDate", "deadlineTime"];
function AssignmentContent({ user, embedded }) {
  const Container = embedded ? "section" : "main";
  const list = useUndoableList(getAssignments, user?.id, FIELDS, "assignments");
  const [editId, setEditId] = useState(null);
  const save = async (values) => {
    try {
      const response = editId ? await updateAssignment(editId, { ...values, userId: user.id }) : await addAssignment({ ...values, userId: user.id });
      const record = await readRecord(response, FIELDS);
      list.setData((previous) => editId ? previous.map((item) => item._id === editId ? record : item) : [...previous, record]);
      setEditId(null);
      toast.success(editId ? "Assignment updated." : "Assignment added.");
      return true;
    } catch (error) { toast.error(requestError(error, "Assignment could not be saved. Try again.")); return false; }
  };
  const remove = (id) => {
    const record = list.data.find((item) => item._id === id);
    if (!record) return false;
    const staged = list.queueDelete(record, `Assignment: ${record.assignmentName}`, `Delete assignment: ${record.assignmentName}`);
    if (staged && editId === id) setEditId(null);
    return staged;
  };
  return <Container id={embedded ? undefined : "main-content"} tabIndex={embedded ? undefined : -1} className={embedded ? "min-w-0" : "min-h-screen bg-gray-950 px-4 pb-10 pt-28 text-white sm:px-6"}>
    <PageHeader level={embedded ? 2 : 1} title="Your Assignments" />
    <AssignmentForm key={editId || "new"} editData={list.data.find((item) => item._id === editId) || null} onAdd={save} onCancel={() => setEditId(null)} />
    <ListFeedback {...list} empty={!list.data.length} title="No assignments yet" description="Add an assignment with a future deadline.">{list.data.length > 0 && <AssignmentsTable data={list.data} onEdit={setEditId} onDelete={remove} />}</ListFeedback>
  </Container>;
}
export default function AssignmentsPage({ embedded = false }) { const { user } = useUser(); return <AssignmentContent key={user?.id} user={user} embedded={embedded} />; }
