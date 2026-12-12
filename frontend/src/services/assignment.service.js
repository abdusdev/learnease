import { API_URL } from "../config.js";

export function getAssignments(userId) {
  return fetch(`${API_URL}/assignments/getall/${userId}`);
}

export function addAssignment(data) {
  return fetch(`${API_URL}/assignments/addnew`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function updateAssignment(id, data) {
  return fetch(`${API_URL}/assignments/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function deleteAssignment(id) {
  return fetch(`${API_URL}/assignments/delete/${id}`, { method: "DELETE" });
}
