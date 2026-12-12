import assert from "node:assert/strict";
import test from "node:test";
import { setImmediate } from "node:timers";
import { createDeletionQueue, deletionRows } from "./deletionQueue.js";

function harness(remove = async () => {}) {
  let clock = 0, ownerId = "student", token = 0;
  const timers = new Map(), calls = [];
  const queue = createDeletionQueue({ getOwner: () => ownerId, now: () => clock, remove: async (...args) => { calls.push(args); await remove(...args); }, schedule: (fn, wait) => { const id = ++token; timers.set(id, { fn, at: clock + wait }); return id; }, cancel: (id) => timers.delete(id) });
  const advance = async (ms) => { clock += ms; for (const [id, timer] of timers) if (timer.at <= clock) { timers.delete(id); timer.fn(); } await new Promise((resolve) => setImmediate(resolve)); };
  return { queue, calls, advance, owner: (id) => { ownerId = id; queue.cancelOtherOwners(id); } };
}
const row = { _id: "one", subject: "Practice" };
const stage = (queue, resource = "timetable") => queue.stage({ ownerId: "student", resource, record: row, label: "Study slot: Practice", index: 0 });

test("all four resources hide immediately and Undo prevents every DELETE, including a repeat delete with its own timer", async () => {
  for (const resource of ["timetable", "assignments", "reminders", "files"]) {
    const { queue, calls, advance } = harness(); assert.equal(stage(queue, resource), true);
    assert.deepEqual(deletionRows([row], queue.getSnapshot(), "student", resource), []);
    assert.equal(stage(queue, resource), false);
    await advance(4999); assert.equal(calls.length, 0);
    const oldToastId = queue.getSnapshot()[0].toastId;
    assert.equal(queue.undo(queue.getSnapshot()[0].key), true);
    assert.deepEqual(deletionRows([], queue.getSnapshot(), "student", resource), [row]);
    assert.equal(stage(queue, resource), true);
    assert.equal(queue.undo(queue.getSnapshot()[0].key, oldToastId), false);
    await advance(1); assert.equal(calls.length, 0);
    await advance(4999); assert.deepEqual(calls, [[resource, "one"]]);
    assert.equal(queue.undo(queue.getSnapshot()[0].key), false);
    assert.deepEqual(deletionRows([row], queue.getSnapshot(), "student", resource), []);
  }
});

test("failed API calls restore snapshots without duplicates/raw details, can be retried, and scope entries to account/resource", async () => {
  const { queue, calls, advance } = harness(async () => { throw new Error("private backend details"); });
  stage(queue); await advance(5000);
  const entry = queue.getSnapshot()[0]; assert.equal(entry.status, "failed"); assert.ok(!entry.error.includes("private"));
  assert.deepEqual(deletionRows([], queue.getSnapshot(), "student", "timetable"), [row]);
  assert.deepEqual(deletionRows([row], queue.getSnapshot(), "student", "timetable"), [row]);
  assert.deepEqual(deletionRows([], queue.getSnapshot(), "other", "timetable"), []);
  assert.deepEqual(deletionRows([], queue.getSnapshot(), "student", "files"), []);
  assert.equal(stage(queue), true); await advance(5000); assert.equal(calls.length, 2);
});

test("account changes and disposal cancel pending deletes, while independent items keep separate undo windows", async () => {
  const { queue, calls, advance, owner } = harness(); stage(queue);
  queue.stage({ ownerId: "student", resource: "files", record: { _id: "two" }, label: "File" });
  assert.equal(queue.undo(queue.getSnapshot()[0].key), true);
  await advance(5000); assert.deepEqual(calls, [["files", "two"]]);
  stage(queue); owner("other"); await advance(5000); assert.equal(calls.length, 1);
  assert.equal(stage(queue), false); owner("student"); assert.equal(stage(queue), true);
  queue.dispose(); await advance(5000); assert.equal(calls.length, 1);
});
