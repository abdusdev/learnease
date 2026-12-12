import PageHeader from "../../../components/ui/PageHeader.jsx";
import { getTimetable, updateTimetableEntry, addTimetableEntry, deleteTimetableEntry } from "../../../services/timetable.service.js";
import { useState, useEffect } from "react";
import SubjectForm from "../components/SubjectForm.jsx";
import TimeTable from "../components/TimeTable.jsx";
import { useUser } from "@clerk/clerk-react";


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
    if (editIndex !== null) {
      // UPDATE
      const id = subjects[editIndex]._id;

      const res = await updateTimetableEntry(id, {
          subject: entry.subject,
          day: entry.day,
          time: entry.time,
          userId: user.id,
        });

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

      const newRecord = await res.json();
      setSubjects(prev => [...prev, newRecord]);
    }
  };


  //  Delete
  const handleDelete = async (index) => {
    const id = subjects[index]._id;

    await deleteTimetableEntry(id);

    setSubjects(prev => prev.filter((_, i) => i !== index));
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
