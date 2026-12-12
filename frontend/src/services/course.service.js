import { API_URL } from "../config.js";

export function getCourses(options) {
  return fetch(`${API_URL}/courses`, options);
}

export function getCourse(id) {
  return fetch(`${API_URL}/courses/${id}`);
}
