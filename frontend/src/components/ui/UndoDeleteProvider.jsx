import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Stack, Text } from "@mantine/core";
import { useUser } from "@clerk/clerk-react";
import { toast } from "react-toastify";
import Button from "./Button.jsx";
import { DeletionContext } from "../../lib/deletionContext.js";
import { createDeletionQueue } from "../../lib/deletionQueue.js";
import { deleteTimetableEntry } from "../../services/timetable.service.js";
import { deleteAssignment } from "../../services/assignment.service.js";
import { deleteQuizReminder } from "../../services/quiz.service.js";
import { deleteUpload } from "../../services/upload.service.js";
import { unenrol } from '../../lib/learningStore.js';
import { ApiError } from '../../lib/api.js';

const removers = { timetable: deleteTimetableEntry, assignments: deleteAssignment, reminders: deleteQuizReminder, files: deleteUpload };

function UndoNotice({ entry, queue }) {
  const liveEntries = useSyncExternalStore(queue.subscribe, queue.getSnapshot);
  const active = liveEntries.some((item) => item.toastId === entry.toastId && item.status === "undoable");
  const [remaining, setRemaining] = useState(() => Math.max(0, Math.ceil((entry.deadline - queue.now()) / 1000)));
  const button = useRef(null);
  useEffect(() => {
    if (document.activeElement === document.body) button.current?.focus();
    const timer = setInterval(() => setRemaining(Math.max(0, Math.ceil((entry.deadline - queue.now()) / 1000))), 200);
    return () => clearInterval(timer);
  }, [entry.deadline, queue]);
  const undo = () => {
    if (!queue.undo(entry.key, entry.toastId)) return;
    requestAnimationFrame(() => {
      const trigger = [...document.querySelectorAll("button[aria-label]")].find((node) => node.getAttribute("aria-label") === entry.triggerLabel && node.getClientRects().length);
      (trigger || document.getElementById("main-content"))?.focus({ preventScroll: true });
    });
  };
  if (!active) return null;
  return <Stack gap="sm" style={{ minWidth: 0 }}><Text size="sm" style={{ overflowWrap: "anywhere" }}>{entry.resource === 'learning' ? `You left ${entry.label}. Undo within five seconds to keep your progress.` : `${entry.label} removed. Undo within five seconds.`}</Text><Button ref={button} aria-label={entry.resource === 'learning' ? `Undo leaving ${entry.label}` : `Undo delete ${entry.label}`} disabled={remaining === 0} onClick={undo}>Undo ({remaining}s)</Button></Stack>;
}

export default function UndoDeleteProvider({ children }) {
  const { user } = useUser();
  const ownerId = user?.id;
  const owner = useRef(ownerId); owner.current = ownerId;
  const instance = useRef(null);
  if (!instance.current) instance.current = createDeletionQueue({ getOwner: () => owner.current, remove: (resource, id) => {
    if (resource !== 'learning') return removers[resource](id);
    const result = unenrol(owner.current, id);
    if (!result.ok) throw new ApiError(result.error);
  } });
  const queue = instance.current;
  const entries = useSyncExternalStore(queue.subscribe, queue.getSnapshot);
  const shown = useRef(new Map());
  useEffect(() => { queue.activate(); return () => queue.dispose(); }, [queue]);
  useEffect(() => { queue.cancelOtherOwners(ownerId); }, [queue, ownerId]);
  useEffect(() => {
    for (const [id, previous] of shown.current) if (previous.ownerId !== ownerId) { toast.dismiss(id); shown.current.delete(id); }
    for (const entry of entries) {
      if (entry.ownerId !== ownerId || shown.current.get(entry.toastId)?.status === entry.status) continue;
      const options = { toastId: entry.toastId, position: "bottom-right", style: { marginTop: 0 }, closeOnClick: false, draggable: false, pauseOnFocusLoss: false, pauseOnHover: false, hideProgressBar: true };
      if (entry.status === "undoable") toast(<UndoNotice entry={entry} queue={queue} />, { ...options, role: "status", autoClose: false, closeButton: false });
      else if (shown.current.has(entry.toastId)) {
        const deleting = entry.status === "deleting";
        const text = deleting ? `Saving changes to ${entry.label}…` : entry.status === "failed" ? `${entry.label} restored. ${entry.error}` : entry.status === "undone" ? `${entry.label} restored.` : entry.resource === 'learning' ? `You left ${entry.label}.` : `${entry.label} deleted.`;
        toast.update(entry.toastId, { ...options, render: text, type: entry.status === "failed" ? "error" : entry.status === "deleted" ? "success" : "info", autoClose: deleting ? false : entry.status === "failed" ? 8000 : 3000, closeButton: !deleting });
      }
      shown.current.set(entry.toastId, { ownerId, status: entry.status });
    }
  }, [entries, ownerId, queue]);
  const value = useMemo(() => ({ queue, entries }), [queue, entries]);
  return <DeletionContext.Provider value={value}>{children}</DeletionContext.Provider>;
}
