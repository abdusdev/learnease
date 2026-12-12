import { apiFetch } from "../lib/api.js";

export function getUserRecommendations(options) {
  return apiFetch(`/userRecommendations/getAll`, options);
}

export function addUserRecommendation(data) {
  return apiFetch(`/userRecommendations/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function deleteUserRecommendation(id, userId) {
  return apiFetch(`/userRecommendations/delete/${id}/${userId}`, { method: "DELETE" });
}
