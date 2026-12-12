import { apiFetch } from "../lib/api.js";

export function getTodayAttendance(userId, options) {
  return apiFetch(`/attendance/today/${userId}`, options);
}

export function getAttendanceSummary(userId, options) {
  return apiFetch(`/attendance/summary/${userId}`, options);
}

export function markAttendance(data) {
  return apiFetch(`/attendance/mark`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}
