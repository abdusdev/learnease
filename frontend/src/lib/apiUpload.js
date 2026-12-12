import { API_URL } from "../config.js";
import { ApiError, readJson, statusMessage } from "./api.js";

// XHR exposes actual upload byte progress; successful consumers still receive a Response.
export function apiUpload(path, body, { onProgress, signal, timeoutMs = 90000 } = {}, createRequest = () => new XMLHttpRequest()) {
  return new Promise((resolve, reject) => {
    let xhr, settled = false;
    let progress = { percent: null, loaded: 0, total: null, phase: "uploading" };
    const abort = () => { xhr?.abort(); finish(new ApiError("Request cancelled.", 0, true)); };
    const finish = (error, response) => {
      if (settled) return;
      settled = true;
      signal?.removeEventListener("abort", abort);
      if (xhr) { xhr.onload = xhr.onerror = xhr.ontimeout = xhr.onabort = null; xhr.upload.onprogress = xhr.upload.onload = null; }
      if (error) reject(error); else resolve(response);
    };
    if (signal?.aborted) { finish(new ApiError("Request cancelled.", 0, true)); return; }
    try {
      xhr = createRequest();
      xhr.open("POST", `${API_URL.replace(/\/+$/, "")}${path}`);
      xhr.timeout = timeoutMs;
      xhr.upload.onprogress = (event) => {
        if (settled) return;
        const total = event.lengthComputable && event.total > 0 ? event.total : null;
        progress = { phase: "uploading", loaded: event.loaded, total, percent: total ? Math.min(100, Math.floor(event.loaded / total * 100)) : null };
        onProgress?.(progress);
      };
      xhr.upload.onload = () => { if (!settled) { progress = { ...progress, percent: 100, phase: "processing" }; onProgress?.(progress); } };
      xhr.onload = async () => {
        try {
          if (xhr.status < 200 || xhr.status >= 300) throw new ApiError(statusMessage(xhr.status), xhr.status);
          const response = new Response(xhr.status === 204 ? null : xhr.responseText, { status: xhr.status });
          if (response.status !== 204) await readJson(response.clone());
          finish(null, response);
        } catch (error) { finish(error instanceof ApiError ? error : new ApiError("The upload response could not be read. Please try again.")); }
      };
      xhr.onerror = () => finish(new ApiError("Unable to upload the file. Check your connection and try again."));
      xhr.ontimeout = () => finish(new ApiError("The upload timed out. Check your connection and try again."));
      xhr.onabort = () => finish(new ApiError("Request cancelled.", 0, true));
      signal?.addEventListener("abort", abort, { once: true });
      xhr.send(body);
    } catch { finish(new ApiError("Unable to start the upload. Check your connection and try again.")); }
  });
}
