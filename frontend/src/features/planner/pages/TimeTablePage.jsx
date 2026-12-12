import PageHeader from "../../../components/ui/PageHeader.jsx";
import { getTimetable, updateTimetableEntry, addTimetableEntry, deleteTimetableEntry } from "../../../services/timetable.service.js";
import { useState, useEffect } from "react";
import SubjectForm from "../components/SubjectForm.jsx";
import TimeTable from "../components/TimeTable.jsx";
import { useUser } from "@clerk/clerk-react";
import { toast } from "react-toastify";


const TimeTablePage = () => {
  const { user } = useUser();
  const [subjects, setSubjects] = useState([]);
  const [editIndex, setEditIndex] = useState(null);


  //  Load only logged-in user's data
  useEffect(() => {
    if (!user) return;

    getTimetable(user.id)
      .then(res => res.json())
      .then(data => setSubjects(data))
      .catch(err => console.log(err));
  }, [user]);


  //  Add or Update
  const addSubject = async (entry) => {
    try {
    if (editIndex !== null) {
      // UPDATE
      const id = subjects[editIndex]._id;

      const res = await updateTimetableEntry(id, {
          subject: entry.subject,
          day: entry.day,
          time: entry.time,
          userId: user.id,
        });

      if (!res.ok) throw new Error("Save failed");
      const updatedRecord = await res.json();

      const updatedList = [...subjects];
      updatedList[editIndex] = updatedRecord;
      setSubjects(updatedList);

      setEditIndex(null);
    } else {
      // ADD NEW
      const res = await addTimetableEntry({
          subject: entry.subject,
          day: entry.day,
          time: entry.time,
          userId: user.id,
        });

      if (!res.ok) throw new Error("Save failed");
      const newRecord = await res.json();
      setSubjects(prev => [...prev, newRecord]);
    }
    toast.success(editIndex !== null ? "Study slot updated." : "Study slot added.");
    return true;
    } catch {
      toast.error("Study slot could not be saved. Try again.");
      return false;
    }
  };


  //  Delete
  const handleDelete = async (index) => {
    const id = subjects[index]._id;

    try {
      const res = await deleteTimetableEntry(id);
      if (!res.ok) throw new Error("Delete failed");
      setSubjects(prev => prev.filter((_, i) => i !== index));
      toast.success("Study slot deleted.");
      return true;
    } catch {
      toast.error("Study slot could not be deleted. Try again.");
      return false;
    }
  };


  const handleEdit = (index) => setEditIndex(index);


  return (
    <div className="min-h-screen px-4 pb-10 pt-28 sm:px-6 bg-gray-950 text-white">
      <PageHeader title="Your Timetable" />

      <SubjectForm
        onAdd={addSubject}
        editData={editIndex !== null ? subjects[editIndex] : null}
      />

      <TimeTable
        data={subjects}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default TimeTablePage;
