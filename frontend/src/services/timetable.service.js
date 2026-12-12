import { API_URL } from "../config.js";

export function getTimetable(userId) {
  return fetch(`${API_URL}/timetable/getall/${userId}`);
}

export function addTimetableEntry(data) {
  return fetch(`${API_URL}/timetable/addnew`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function updateTimetableEntry(id, data) {
  return fetch(`${API_URL}/timetable/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function deleteTimetableEntry(id) {
  return fetch(`${API_URL}/timetable/delete/${id}`, { method: "DELETE" });
}
