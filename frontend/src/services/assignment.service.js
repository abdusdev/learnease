import { apiFetch } from "../lib/api.js";

export function getAssignments(userId, options) {
  return apiFetch(`/assignments/getall/${userId}`, options);
}

export function addAssignment(data) {
  return apiFetch(`/assignments/addnew`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function updateAssignment(id, data) {
  return apiFetch(`/assignments/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function deleteAssignment(id) {
  return apiFetch(`/assignments/delete/${id}`, { method: "DELETE" });
}
