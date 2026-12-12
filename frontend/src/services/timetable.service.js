import { apiFetch } from "../lib/api.js";

export function getTimetable(userId, options) {
  return apiFetch(`/timetable/getall/${userId}`, options);
}

export function addTimetableEntry(data) {
  return apiFetch(`/timetable/addnew`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function updateTimetableEntry(id, data) {
  return apiFetch(`/timetable/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function deleteTimetableEntry(id) {
  return apiFetch(`/timetable/delete/${id}`, { method: "DELETE" });
}
