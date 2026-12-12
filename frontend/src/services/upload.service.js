import { apiFetch } from "../lib/api.js";

export function getUploads(userId, options) {
  return apiFetch(`/uploads/user/${userId}`, options);
}

export function uploadFile(formData) {
  return apiFetch(`/uploads/upload`, { method: "POST", body: formData, timeoutMs: 30000 });
}

export function deleteUpload(id) {
  return apiFetch(`/uploads/delete/${id}`, { method: "DELETE" });
}
