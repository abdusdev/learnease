import PageHeader from "../../../components/ui/PageHeader.jsx";
import { getQuizReminders } from "../../../services/quiz.service.js";
import { useState, useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import QuizForm from "../components/QuizForm.jsx";
import QuizzesTable from "../components/QuizTable.jsx";


const QuizzesPage = () => {
  const { user } = useUser();
  const [quizzes, setQuizzes] = useState([]);
  const [editData, setEditData] = useState(null);


  // --- Step 2: Load all quizzes ---
  useEffect(() => {
    if (!user) return;
    getQuizReminders(user.id)
      .then((res) => res.json())
      .then((data) => {
        // Initialize "notified" flag for each quiz
        const withNotified = data.map((q) => ({ ...q, notified: false }));
        setQuizzes(withNotified);
      })
      .catch((err) => console.log(err));
  }, [user]);

  // --- Step 4: Add or Update Quiz ---
  const handleAddOrUpdate = (quiz) => {
    const index = quizzes.findIndex((q) => q._id === quiz._id);
    if (index !== -1) {
      const updatedList = [...quizzes];
      updatedList[index] = { ...quiz, notified: false }; // reset notified if updated
      setQuizzes(updatedList);
    } else {
      setQuizzes((prev) => [...prev, { ...quiz, notified: false }]);
    }
    setEditData(null);
  };

  const handleEdit = (quiz) => setEditData(quiz);

  const handleDeleteSuccess = (id) => {
    setQuizzes((prev) => prev.filter((q) => q._id !== id));
    if (editData?._id === id) setEditData(null);
  };

  return (
    <div className="min-h-screen px-4 pb-10 pt-28 sm:px-6 bg-gray-950 text-white">
      <PageHeader title="Your Reminders" />

      <QuizForm
        key={`${user?.id}:${editData?._id || "new"}`}
        userId={user?.id}
        onCancel={() => setEditData(null)}
        editData={editData}
        onSuccess={handleAddOrUpdate}
      />

      <QuizzesTable
        data={quizzes}
        onEdit={handleEdit}
        onDeleteSuccess={handleDeleteSuccess}
      />
    </div>
  );
};

export default QuizzesPage;
