import { API_URL } from "../config.js";

export function getTodayAttendance(userId) {
  return fetch(`${API_URL}/attendance/today/${userId}`);
}

export function getAttendanceSummary(userId) {
  return fetch(`${API_URL}/attendance/summary/${userId}`);
}

export function markAttendance(data) {
  return fetch(`${API_URL}/attendance/mark`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}
