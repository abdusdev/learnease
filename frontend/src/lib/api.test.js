import assert from "node:assert/strict";
import test from "node:test";
import { apiFetch, ApiError, readList, readRecord, readJson, requestError } from "./api.js";

test("API helper preserves request bodies and successful response objects and rejects HTTP errors safely", async () => {
  const response = new Response(JSON.stringify({ _id: "one" }), { status: 201 });
  const body = new FormData(); body.set("file", "fixture");
  const result = await apiFetch("/uploads/upload", { method: "POST", body }, async (url, options) => { assert.ok(url.endsWith("/uploads/upload")); assert.equal(options.body, body); assert.equal(options.method, "POST"); assert.equal(options.headers, undefined); return response; });
  assert.equal(result, response);
  for (const status of [400, 401, 403, 404, 500]) {
    await assert.rejects(apiFetch("/test", {}, async () => new Response("private Mongo failure", { status })), (error) => error instanceof ApiError && error.status === status && !error.message.includes("Mongo"));
  }
});
test("network failures, timeout and cancellation never expose raw details", async () => {
  await assert.rejects(apiFetch("/test", {}, async () => { throw new Error("internal connection secret"); }), /Unable to reach the server/);
  const waitForAbort = (url, { signal }) => new Promise((resolve, reject) => { if (signal.aborted) reject(new Error("abort")); else signal.addEventListener("abort", () => reject(new Error("abort")), { once: true }); });
  await assert.rejects(apiFetch("/test", { timeoutMs: 5 }, waitForAbort), /Unable to reach the server/);
  await assert.rejects(apiFetch("/test", { timeoutMs: 5 }, async (url, { signal }) => {
    const stream = new ReadableStream({ start(controller) { controller.enqueue(new TextEncoder().encode('{"unfinished":')); signal.addEventListener("abort", () => controller.error(new Error("private stream failure")), { once: true }); } });
    return new Response(stream);
  }), /could not be read/);
  const controller = new AbortController(); controller.abort();
  await assert.rejects(apiFetch("/test", { signal: controller.signal }, waitForAbort), (error) => error.cancelled);
  assert.equal(requestError(new Error("private detail"), "Retry this operation."), "Retry this operation.");
});
test("JSON readers reject malformed JSON and shapes without changing successful payloads", async () => {
  await assert.rejects(readJson(new Response("<html>internal error</html>")), /could not be read/);
  await assert.rejects(readList(new Response('{}')), /unexpected data/);
  await assert.rejects(readList(new Response('[{"_id":3}]'), ["_id"]), /unexpected data/);
  assert.deepEqual(await readList(new Response('[{"_id":"one"}]'), ["_id"]), [{ _id: "one" }]);
  assert.deepEqual(await readRecord(new Response('{"_id":"one","extra":true}')), { _id: "one", extra: true });
});
