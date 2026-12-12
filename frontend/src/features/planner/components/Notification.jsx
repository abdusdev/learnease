import { useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import { toast } from "react-toastify";
import { getTimetable } from "../../../services/timetable.service.js";
import { readList, requestError } from "../../../lib/api.js";
import { nextStudySlot } from "../../home/lib/upcoming.js";

// Retained for the reminder opt-in issue; this component is not mounted by App.
export default function ClassNotification() {
  const { user } = useUser();
  const userId = user?.id;
  useEffect(() => {
    if (!userId || !("Notification" in window)) return;
    let active = true;
    let timer;
    const controller = new AbortController();
    if (Notification.permission === "default") Notification.requestPermission().catch(() => {});
    getTimetable(userId, { signal: controller.signal }).then((response) => readList(response, ["_id", "subject", "day", "time"])).then((data) => {
      if (!active) return;
      const next = nextStudySlot(data);
      const delay = next ? next.date.getTime() - Date.now() - 10 * 60000 : -1;
      if (delay <= 0) return;
      timer = setTimeout(() => {
        if (active && Notification.permission === "granted") {
          try { new Notification("Class Reminder", { body: `${next.subject} starts in 10 minutes (${next.day}, ${next.time})`, icon: "/favicon.ico" }); }
          catch { toast.info("A class reminder could not be shown in this browser."); }
        }
      }, delay);
    }).catch((error) => { if (active) toast.error(requestError(error), { toastId: `reminder-load-${userId}` }); });
    return () => { active = false; controller.abort(); clearTimeout(timer); };
  }, [userId]);
  return null;
}
