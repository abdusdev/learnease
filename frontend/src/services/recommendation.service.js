import { apiFetch } from "../lib/api.js";

export function getRecommendations(options) {
  return apiFetch(`/recommendations/getData`, options);
}
