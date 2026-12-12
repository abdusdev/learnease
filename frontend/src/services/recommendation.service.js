import { API_URL } from "../config.js";

export function getRecommendations() {
  return fetch(`${API_URL}/recommendations/getData`);
}
