import { useState, useEffect } from "react";
import Button from "../../../components/ui/Button.jsx";
import Card from "../../../components/ui/Card.jsx";
import FormField from "../../../components/ui/FormField.jsx";

const AssignmentForm = ({ onAdd, editData }) => {
  const [assignmentName, setAssignmentName] = useState("");
  const [deadlineDate, setDeadlineDate] = useState("");
  const [deadlineTime, setDeadlineTime] = useState("");

  useEffect(() => {
    if (editData) {
      setAssignmentName(editData.assignmentName);
      setDeadlineDate(editData.deadlineDate);
      setDeadlineTime(editData.deadlineTime);
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ assignmentName, deadlineDate, deadlineTime });
    setAssignmentName("");
    setDeadlineDate("");
    setDeadlineTime("");
  };

  return (
    <Card as="form" onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md mx-auto">
      <FormField label="Assignment name"
        type="text"
        placeholder="Assignment Name"
        value={assignmentName}
        onChange={(e) => setAssignmentName(e.target.value)}
        required
        className="p-2 rounded bg-gray-800 text-white"
      />
      <FormField label="Deadline date"
        type="date"
        value={deadlineDate}
        onChange={(e) => setDeadlineDate(e.target.value)}
        required
        className="p-2 rounded bg-gray-800 text-white"
      />
      <FormField label="Deadline time"
        type="time"
        value={deadlineTime}
        onChange={(e) => setDeadlineTime(e.target.value)}
        required
        className="p-2 rounded bg-gray-800 text-white"
      />
      <Button type="submit">
        {editData ? "Update" : "Add"} Assignment
      </Button>
    </Card>
  );
};

export default AssignmentForm;
