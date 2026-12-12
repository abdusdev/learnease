import { apiFetch } from "../lib/api.js";

export function getQuizReminders(userId, options) {
  return apiFetch(`/quizzes/getall/${userId}`, options);
}

export function addQuizReminder(data) {
  return apiFetch(`/quizzes/addnew`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function updateQuizReminder(id, data) {
  return apiFetch(`/quizzes/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function deleteQuizReminder(id) {
  return apiFetch(`/quizzes/delete/${id}`, { method: "DELETE" });
}
