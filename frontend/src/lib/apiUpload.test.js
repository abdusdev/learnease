import assert from "node:assert/strict";
import test from "node:test";
import { apiUpload } from "./apiUpload.js";
import { ApiError } from "./api.js";

function fakeRequest() {
  return { upload: {}, open(method, url) { this.method = method; this.url = url; }, send(body) { this.body = body; }, abort() { this.onabort?.(); } };
}
test("upload transport reports actual bytes then processing, retains multipart bodies and returns a checked Response", async () => {
  const xhr = fakeRequest(), progress = [], body = new FormData(); body.set("file", "fixture"); body.set("userId", "student");
  const request = apiUpload("/uploads/upload", body, { onProgress: (value) => progress.push(value) }, () => xhr);
  assert.equal(xhr.method, "POST"); assert.ok(xhr.url.endsWith("/uploads/upload")); assert.equal(xhr.body, body); assert.equal(xhr.timeout, 90000);
  xhr.upload.onprogress({ loaded: 10, total: 0, lengthComputable: false });
  xhr.upload.onprogress({ loaded: 50, total: 100, lengthComputable: true }); xhr.upload.onload();
  assert.deepEqual(progress.map((value) => [value.percent, value.phase]), [[null, "uploading"], [50, "uploading"], [100, "processing"]]);
  xhr.status = 201; xhr.responseText = '{"_id":"file-1","name":"notes.txt"}'; await xhr.onload();
  const response = await request; assert.equal(response.status, 201); assert.equal((await response.json()).name, "notes.txt");
  assert.equal(xhr.upload.onprogress, null);
});
test("upload failures are safe and cancellation/timeout never expose server or internal error details", async () => {
  for (const kind of ["http", "json", "network", "timeout", "cancel"]) {
    const xhr = fakeRequest(), controller = new AbortController();
    const request = apiUpload("/upload", new FormData(), { signal: controller.signal }, () => xhr);
    const check = assert.rejects(request, (error) => error instanceof ApiError && !error.message.includes("private"));
    if (kind === "http" || kind === "json") { xhr.status = kind === "http" ? 500 : 200; xhr.responseText = "private details"; await xhr.onload(); }
    else if (kind === "network") xhr.onerror(); else if (kind === "timeout") xhr.ontimeout(); else controller.abort();
    await check;
  }
});
