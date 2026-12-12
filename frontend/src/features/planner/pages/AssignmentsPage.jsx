import PageHeader from "../../../components/ui/PageHeader.jsx";
import { getAssignments, updateAssignment, addAssignment as createAssignment, deleteAssignment } from "../../../services/assignment.service.js";
import { useState, useEffect } from "react";
import AssignmentForm from "../components/AssignmentForm.jsx";
import AssignmentsTable from "../components/AssignmentsTable.jsx";
import { useUser } from "@clerk/clerk-react";
import { toast } from "react-toastify";


const AssignmentsPage = () => {
  const { user } = useUser();
  const [assignments, setAssignments] = useState([]);
  const [editId, setEditId] = useState(null);


  useEffect(() => {
    if (!user) return;
    getAssignments(user.id)
      .then(res => res.json())
      .then(data => setAssignments(data))
      .catch(err => console.log(err));
  }, [user]);

  const addAssignment = async (entry) => {
    try {
    if (editId !== null) {
      const id = editId;

      const res = await updateAssignment(id, {
          assignmentName: entry.assignmentName,
          deadlineDate: entry.deadlineDate,
          deadlineTime: entry.deadlineTime,
          userId: user.id,
        });

      if (!res.ok) throw new Error("Save failed");
      const updated = await res.json();
      setAssignments((previous) => previous.map((item) => item._id === id ? updated : item));
      setEditId(null);
    } else {
      const res = await createAssignment({
          assignmentName: entry.assignmentName,
          deadlineDate: entry.deadlineDate,
          deadlineTime: entry.deadlineTime,
          userId: user.id,
        });

      if (!res.ok) throw new Error("Save failed");
      const newAssignment = await res.json();
      setAssignments(prev => [...prev, newAssignment]);
    }
    toast.success(editId !== null ? "Assignment updated." : "Assignment added.");
    return true;
    } catch {
      toast.error("Assignment could not be saved. Try again.");
      return false;
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await deleteAssignment(id);
      if (!res.ok) throw new Error("Delete failed");
      setAssignments(prev => prev.filter((item) => item._id !== id));
      if (editId === id) setEditId(null);
      toast.success("Assignment deleted.");
      return true;
    } catch {
      toast.error("Assignment could not be deleted. Try again.");
      return false;
    }
  };

  const handleEdit = (id) => setEditId(id);

  return (
    <div className="min-h-screen px-4 pb-10 pt-28 sm:px-6 bg-gray-950 text-white">
      <PageHeader title="Your Assignments" />
      <AssignmentForm
        key={`${user?.id}:${editId || "new"}`}
        onAdd={addAssignment}
        onCancel={() => setEditId(null)}
        editData={assignments.find((item) => item._id === editId) || null}
      />
      <AssignmentsTable
        data={assignments}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default AssignmentsPage;
