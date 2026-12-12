import PageHeader from "../../../components/ui/PageHeader.jsx";
import { getAssignments, updateAssignment, addAssignment as createAssignment, deleteAssignment } from "../../../services/assignment.service.js";
import { useState, useEffect } from "react";
import AssignmentForm from "../components/AssignmentForm.jsx";
import AssignmentsTable from "../components/AssignmentsTable.jsx";
import { useUser } from "@clerk/clerk-react";


const AssignmentsPage = () => {
  const { user } = useUser();
  const [assignments, setAssignments] = useState([]);
  const [editIndex, setEditIndex] = useState(null);


  useEffect(() => {
    if (!user) return;
    getAssignments(user.id)
      .then(res => res.json())
      .then(data => setAssignments(data))
      .catch(err => console.log(err));
  }, [user]);

  const addAssignment = async (entry) => {
    if (editIndex !== null) {
      const id = assignments[editIndex]._id;

      const res = await updateAssignment(id, {
          assignmentName: entry.assignmentName,
          deadlineDate: entry.deadlineDate,
          deadlineTime: entry.deadlineTime,
          userId: user.id,
        });

      const updated = await res.json();
      const updatedList = [...assignments];
      updatedList[editIndex] = updated;
      setAssignments(updatedList);
      setEditIndex(null);
    } else {
      const res = await createAssignment({
          assignmentName: entry.assignmentName,
          deadlineDate: entry.deadlineDate,
          deadlineTime: entry.deadlineTime,
          userId: user.id,
        });

      const newAssignment = await res.json();
      setAssignments(prev => [...prev, newAssignment]);
    }
  };

  const handleDelete = async (index) => {
    const id = assignments[index]._id;
    await deleteAssignment(id);
    setAssignments(prev => prev.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => setEditIndex(index);

  return (
    <div className="min-h-screen px-4 pb-10 pt-28 sm:px-6 bg-gray-950 text-white">
      <PageHeader title="Your Assignments" />
      <AssignmentForm
        onAdd={addAssignment}
        editData={editIndex !== null ? assignments[editIndex] : null}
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
