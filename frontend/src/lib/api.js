import { API_URL } from "../config.js";

export class ApiError extends Error {
  constructor(message, status = 0, cancelled = false) { super(message); this.name = "ApiError"; this.status = status; this.cancelled = cancelled; }
}
export const statusMessage = (status) => status === 401 || status === 403 ? "You do not have access to this request. Sign in again and retry."
  : status === 404 ? "This item could not be found. Refresh and try again."
    : status === 400 || status === 422 ? "This request could not be saved. Check the form and try again."
      : "The server could not complete this request. Please try again.";

export async function apiFetch(path, { timeoutMs = 75000, signal, ...options } = {}, request = globalThis.fetch) {
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal?.aborted) abort();
  signal?.addEventListener("abort", abort, { once: true });
  const timeout = setTimeout(abort, timeoutMs);
  try {
    const response = await request(`${API_URL.replace(/\/+$/, "")}${path}`, { ...options, signal: controller.signal });
    if (!response.ok) throw new ApiError(statusMessage(response.status), response.status);
    // Finish validating the JSON body while timeout/cancellation still apply.
    // The original Response remains available to existing service consumers.
    if (response.status !== 204 && response.body !== null) await readJson(response.clone());
    return response;
  } catch (error) {
    if (signal?.aborted) throw new ApiError("Request cancelled.", 0, true);
    if (error instanceof ApiError) throw error;
    throw new ApiError("Unable to reach the server. Check your connection and try again.");
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", abort);
  }
}

export function requestError(error, fallback = "This request could not be completed. Please try again.") {
  return error instanceof ApiError && !error.cancelled ? error.message : fallback;
}
export async function readJson(response) {
  try { return await response.json(); } catch { throw new ApiError("The server response could not be read. Please try again."); }
}
const hasFields = (value, fields) => value && typeof value === "object" && !Array.isArray(value) && fields.every((field) => typeof value[field] === "string" && value[field].trim());
export function validateList(data, fields = []) {
  if (!Array.isArray(data) || !data.every((item) => hasFields(item, fields))) throw new ApiError("The server returned unexpected data. Please try again.");
  return data;
}
export const readList = async (response, fields = []) => validateList(await readJson(response), fields);
export async function readRecord(response, fields = ["_id"]) {
  const data = await readJson(response);
  if (!hasFields(data, fields)) throw new ApiError("The server returned unexpected data. Please try again.");
  return data;
}
