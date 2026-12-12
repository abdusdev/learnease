import { API_URL } from "../config.js";

export function getUserRecommendations() {
  return fetch(`${API_URL}/userRecommendations/getAll`);
}

export function addUserRecommendation(data) {
  return fetch(`${API_URL}/userRecommendations/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function deleteUserRecommendation(id, userId) {
  return fetch(`${API_URL}/userRecommendations/delete/${id}/${userId}`, { method: "DELETE" });
}
