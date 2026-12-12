import { API_URL } from "../config.js";

export function getUploads(userId) {
  return fetch(`${API_URL}/uploads/user/${userId}`);
}

export function uploadFile(formData) {
  return fetch(`${API_URL}/uploads/upload`, { method: "POST", body: formData });
}

export function deleteUpload(id) {
  return fetch(`${API_URL}/uploads/delete/${id}`, { method: "DELETE" });
}
