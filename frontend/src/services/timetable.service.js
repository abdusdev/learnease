import { apiFetch } from "../lib/api.js";

async function changeTimetable(path, options) {
  const response = await apiFetch(path, options);
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('learnease:timetable-changed'));
  return response;
}

export function getTimetable(userId, options) {
  return apiFetch(`/timetable/getall/${userId}`, options);
}

export function addTimetableEntry(data) {
  return changeTimetable(`/timetable/addnew`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function updateTimetableEntry(id, data) {
  return changeTimetable(`/timetable/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function deleteTimetableEntry(id) {
  return changeTimetable(`/timetable/delete/${id}`, { method: "DELETE" });
}
