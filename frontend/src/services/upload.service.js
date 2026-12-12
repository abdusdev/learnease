import { apiFetch } from "../lib/api.js";
import { apiUpload } from "../lib/apiUpload.js";

export function getUploads(userId, options) {
  return apiFetch(`/uploads/user/${userId}`, options);
}

export function uploadFile(formData, options) {
  return apiUpload(`/uploads/upload`, formData, { ...options, timeoutMs: 90000 });
}

export function deleteUpload(id) {
  return apiFetch(`/uploads/delete/${id}`, { method: "DELETE" });
}
