import { getQuizReminders } from "../../../services/quiz.service.js";
import { getAssignments } from "../../../services/assignment.service.js";
import { useEffect, useRef } from "react";
import { toast } from "react-toastify";
import { useUser } from "@clerk/clerk-react";

const parseDateTime = (date, time) => {
  const [y, m, d] = date.split("-").map(Number);
  const [h, min] = time.split(":").map(Number);
  return new Date(y, m - 1, d, h, min);
};

const UpcomingAlerts = () => {
  const { user } = useUser();
  const shownIds = useRef(new Set());

  useEffect(() => {
    if (!user) return;

    shownIds.current = new Set();

    const fetchAll = async () => {
      const [quizzes, assignments] = await Promise.all([
        getQuizReminders(user.id).then(r => r.json()),
        getAssignments(user.id).then(r => r.json()),
      ]);

      const now = new Date();
      const newAlerts = [];

      quizzes.forEach(q => {
        const t = parseDateTime(q.quizDate, q.quizTime);
        const diff = (t - now) / 60000;
        if (diff > 0 && diff <= 30 && !shownIds.current.has(q._id)) {
          shownIds.current.add(q._id);
          newAlerts.push({ id: q._id, text: `"${q.quizName}" Quiz in ${Math.ceil(diff)} min` });
        }
      });

      assignments.forEach(a => {
        const t = parseDateTime(a.deadlineDate, a.deadlineTime);
        const diff = (t - now) / 60000;
        if (diff > 0 && diff <= 30 && !shownIds.current.has(a._id)) {
          shownIds.current.add(a._id);
          newAlerts.push({ id: a._id, text: `"${a.assignmentName}" Assignment due in ${Math.ceil(diff)} min` });
        }
      });

      newAlerts.forEach((item) => toast.info(item.text, { toastId: `planner-reminder-${user.id}-${item.id}` }));
    };

    fetchAll();
    const interval = setInterval(fetchAll, 60000);
    return () => clearInterval(interval);
  }, [user]);

  return null;
};

export default UpcomingAlerts;
