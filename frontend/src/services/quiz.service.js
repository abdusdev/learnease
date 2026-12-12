import { API_URL } from "../config.js";

export function getQuizReminders(userId) {
  return fetch(`${API_URL}/quizzes/getall/${userId}`);
}

export function addQuizReminder(data) {
  return fetch(`${API_URL}/quizzes/addnew`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function updateQuizReminder(id, data) {
  return fetch(`${API_URL}/quizzes/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function deleteQuizReminder(id) {
  return fetch(`${API_URL}/quizzes/delete/${id}`, { method: "DELETE" });
}
