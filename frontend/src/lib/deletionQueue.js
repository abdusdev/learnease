import { requestError } from "./api.js";

export const UNDO_DELETE_MS = 5000;
const hiddenStates = new Set(["undoable", "deleting", "deleted"]);

export function deletionRows(rows, entries, ownerId, resource) {
  const relevant = entries.filter((entry) => entry.ownerId === ownerId && entry.resource === resource);
  const hidden = new Set(relevant.filter((entry) => hiddenStates.has(entry.status)).map((entry) => entry.record._id));
  const result = rows.filter((row) => !hidden.has(row._id));
  for (const entry of relevant) {
    if (["undone", "failed"].includes(entry.status) && !result.some((row) => row._id === entry.record._id)) result.splice(Math.min(entry.index, result.length), 0, entry.record);
  }
  return result;
}

export function createDeletionQueue({ remove, getOwner, now = () => performance.now(), schedule = setTimeout, cancel = clearTimeout }) {
  const entries = new Map(), listeners = new Set();
  let snapshot = [], serial = 0, disposed = false;
  const publish = () => { snapshot = [...entries.values()].map((entry) => ({ ...entry })); listeners.forEach((listener) => listener()); };
  const keyFor = (ownerId, resource, id) => JSON.stringify([ownerId, resource, id]);
  const commit = async (entry) => {
    if (entries.get(entry.key) !== entry || entry.status !== "undoable") return;
    if (disposed || entry.ownerId !== getOwner()) { entry.status = "undone"; publish(); return; }
    entry.status = "deleting"; publish();
    try { await remove(entry.resource, entry.record._id); entry.status = "deleted"; }
    catch (error) { entry.status = "failed"; entry.error = requestError(error, "The item could not be deleted. Please try again."); }
    publish();
  };
  return {
    now,
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    getSnapshot: () => snapshot,
    stage({ ownerId, resource, record, label, index = 0, triggerLabel }) {
      if (disposed || !ownerId || ownerId !== getOwner() || !record?._id) return false;
      const key = keyFor(ownerId, resource, record._id), previous = entries.get(key);
      if (previous && hiddenStates.has(previous.status)) return false;
      const entry = { key, ownerId, resource, record: { ...record }, label, index: Math.max(0, index), triggerLabel, toastId: `undo-delete-${++serial}`, deadline: now() + UNDO_DELETE_MS, status: "undoable" };
      entries.set(key, entry);
      entry.timer = schedule(() => { void commit(entry); }, UNDO_DELETE_MS);
      publish(); return true;
    },
    undo(key, toastId) {
      const entry = entries.get(key);
      if (!entry || (toastId && toastId !== entry.toastId) || entry.status !== "undoable" || entry.ownerId !== getOwner() || now() >= entry.deadline) return false;
      cancel(entry.timer); entry.status = "undone"; publish(); return true;
    },
    cancelOtherOwners(ownerId) {
      let changed = false;
      for (const entry of entries.values()) if (entry.ownerId !== ownerId && entry.status === "undoable") { cancel(entry.timer); entry.status = "undone"; changed = true; }
      if (changed) publish();
    },
    activate() { disposed = false; },
    dispose() {
      disposed = true;
      for (const entry of entries.values()) if (entry.status === "undoable") { cancel(entry.timer); entry.status = "undone"; }
      publish();
    },
  };
}
