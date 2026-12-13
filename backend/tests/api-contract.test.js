import assert from "node:assert/strict";
import { once } from "node:events";
import { after, mock, test } from "node:test";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import app from "../app.js";
import Assignment from "../models/assignment.model.js";
import Quiz from "../models/quiz.model.js";
import Timetable from "../models/timetable.model.js";
import Attendance from "../models/attendance.model.js";
import Course from "../models/course.model.js";
import Upload from "../models/upload.model.js";
import Recommendation from "../models/recommendation.model.js";
import UserRecommendation from "../models/userRecommendation.model.js";
import cloudinary from "../config/cloudinary.js";

// Exercise the real Express routes/controllers/services with isolated storage.
// No database connection or Cloudinary upload is made by this suite.
const server = app.listen(0, "127.0.0.1");
await once(server, "listening");
const base = `http://127.0.0.1:${server.address().port}`;
after(() => new Promise((resolve) => server.close(resolve)));

async function request(path, method = "GET", body) {
  const response = await fetch(base + path, {
    method,
    ...(body === undefined ? {} : body instanceof FormData
      ? { body }
      : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
  });
  return { status: response.status, body: await response.json() };
}

for (const [route, Model, entry] of [
  ["assignments", Assignment, { assignmentName: "Practice", deadlineDate: "2026-12-13", deadlineTime: "12:00", userId: "student" }],
  ["quizzes", Quiz, { quizName: "Practice", quizDate: "2026-12-13", quizTime: "12:00", userId: "student" }],
  ["timetable", Timetable, { subject: "Practice", day: "Monday", time: "12:00", userId: "student" }],
]) {
  test(`${route}: existing CRUD URLs, fields, status codes and payloads`, async (t) => {
    const saved = { _id: "record", ...entry };
    t.mock.method(Model, "find", (filter) => {
      assert.deepEqual(filter, { userId: "student" });
      return [saved];
    });
    t.mock.method(Model, "create", (body) => {
      assert.deepEqual(body, entry);
      return saved;
    });
    t.mock.method(Model, "findByIdAndUpdate", (id, body, options) => {
      assert.equal(id, "record");
      assert.deepEqual(body, entry);
      assert.deepEqual(options, { new: true });
      return saved;
    });
    t.mock.method(Model, "findByIdAndDelete", (id) => assert.equal(id, "record"));

    assert.deepEqual(await request(`/${route}/getall/student`), { status: 200, body: [saved] });
    assert.deepEqual(await request(`/${route}/addnew`, "POST", { ...entry, ignored: true }), { status: 200, body: saved });
    assert.deepEqual(await request(`/${route}/update/record`, "PUT", { ...entry, ignored: true }), { status: 200, body: saved });
    assert.deepEqual(await request(`/${route}/delete/record`, "DELETE"), { status: 200, body: { success: true } });
  });
}

test("courses and recommendations retain their list/detail responses", async (t) => {
  const course = { _id: "course", courseTitle: "Practice" };
  const recommendation = { subject: "Practice", comment: "Review your notes" };
  t.mock.method(Course, "find", () => [course]);
  t.mock.method(Course, "findById", () => course);
  t.mock.method(Recommendation, "find", () => [recommendation]);
  assert.deepEqual(await request("/courses"), { status: 200, body: [course] });
  assert.deepEqual(await request("/courses/course"), { status: 200, body: course });
  assert.deepEqual(await request("/recommendations/getData"), { status: 200, body: [recommendation] });
});

test('course publishing validates, whitelists and returns the saved catalogue record', async (t) => {
  t.mock.method(console, 'error', () => {});
  const body = { quiz: [{ id: 'question-1', question: 'Pick one?', options: ['First', 'Second'], correctIndex: 0, explanation: 'First is correct.' }], courseTitle: 'New course', courseDescription: 'Learn coding.', category: 'Coding', level: 'Beginner', img: 'https://example.com/image.jpg', instructor: 'Teacher', createdBy: 'teacher-1', courseContent: [{ chapterId: 'chapter-1', chapterTitle: 'Start', chapterContent: [{ lectureId: 'lesson-1', lectureTitle: 'Intro', lectureUrl: 'https://youtu.be/PkZNo7MFNFg', lectureDuration: 5 }] }] };
  let saved;
  const create = t.mock.method(Course, 'create', value => { saved = { _id: 'published', ...value }; return saved; });
  const result = await request('/courses', 'POST', { ...body, _id: 'injected', ignored: true });
  assert.equal(result.status, 201); assert.equal(result.body._id, 'published');
  assert.deepEqual(result.body.quiz, body.quiz); assert.equal(result.body.createdBy, 'teacher-1'); assert.equal(result.body.ignored, undefined);
  assert.equal(result.body.courseContent[0].chapterContent[0].durationSeconds, 300);
  t.mock.method(Course, 'find', () => [saved]);
  assert.deepEqual((await request('/courses')).body, [saved]);
  for (const bad of [{}, { ...body, createdBy: '' }, { ...body, img: 'javascript:alert(1)' }, { ...body, courseContent: [] }, { ...body, courseContent: [{ ...body.courseContent[0], chapterContent: [{ ...body.courseContent[0].chapterContent[0], lectureUrl: 'bad' }] }] }]) assert.equal((await request('/courses', 'POST', bad)).status, 400);
  assert.equal(create.mock.callCount(), 1);
  create.mock.mockImplementation(() => { throw new Error('private database details'); });
  const failure = await request('/courses', 'POST', body);
  assert.equal(failure.status, 500); assert.deepEqual(failure.body, { message: 'Your course could not be published. Please try again.' });
});

test("attendance retains day/date selection, summary rounding, and upsert behaviour", async (t) => {
  const entry = { _id: "class", subject: "Practice" };
  const records = ["present", "present", "absent"].map((status) => ({ classId: "class", status }));
  t.mock.method(Timetable, "find", (filter) => {
    assert.equal(filter.userId, "student");
    if (filter.day) assert.equal(filter.day, ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][new Date().getDay()]);
    return [{ ...entry, _doc: entry }];
  });
  t.mock.method(Attendance, "find", (filter) => {
    assert.equal(filter.userId, "student");
    if (filter.date) assert.equal(filter.date, new Date().toISOString().split("T")[0]);
    return records;
  });
  assert.deepEqual(await request("/attendance/today/student"), { status: 200, body: [{ ...entry, attendanceStatus: "present" }] });
  assert.deepEqual(await request("/attendance/summary/student"), { status: 200, body: [{ subject: "Practice", present: 2, absent: 1, percentage: 67 }] });

  const existing = { classId: "class", status: "absent", save: mock.fn() };
  const find = t.mock.method(Attendance, "findOne", () => existing);
  assert.deepEqual(await request("/attendance/mark", "POST", { userId: "student", classId: "class", status: "present" }), { status: 200, body: { classId: "class", status: "present" } });
  assert.equal(existing.save.mock.callCount(), 1);
  find.mock.mockImplementation(() => null);
  t.mock.method(Attendance, "create", (body) => body);
  const created = await request("/attendance/mark", "POST", { userId: "student", classId: "class", status: "absent" });
  assert.deepEqual(created, { status: 200, body: { userId: "student", classId: "class", status: "absent", date: new Date().toISOString().split("T")[0] } });
});

test("user recommendations retain 201 creation and ownership checks", async (t) => {
  const logs = t.mock.method(console, "error", () => {});
  const entry = { subject: "Practice", comment: "Review", userId: "student" };
  t.mock.method(UserRecommendation, "find", () => [entry]);
  t.mock.method(UserRecommendation.prototype, "save", function () { return this; });
  assert.deepEqual(await request("/userRecommendations/getAll"), { status: 200, body: [entry] });
  const created = await request("/userRecommendations/add", "POST", entry);
  assert.equal(created.status, 201);
  assert.deepEqual({ subject: created.body.subject, comment: created.body.comment, userId: created.body.userId }, entry);
  assert.deepEqual(await request("/userRecommendations/add", "POST", {}), { status: 400, body: { message: "All fields required" } });
  const find = t.mock.method(UserRecommendation, "findById", () => null);
  assert.equal((await request("/userRecommendations/delete/rec/student", "DELETE")).status, 404);
  find.mock.mockImplementation(() => ({ userId: "another-student" }));
  assert.equal((await request("/userRecommendations/delete/rec/student", "DELETE")).status, 403);
  find.mock.mockImplementation(() => entry);
  t.mock.method(UserRecommendation, "findByIdAndDelete", () => {});
  assert.deepEqual(await request("/userRecommendations/delete/rec/student", "DELETE"), { status: 200, body: { message: "Recommendation deleted successfully" } });
  assert.equal(logs.mock.callCount(), 3);
});

test("uploads retain multipart fields, metadata, sort and deletion sequence", async (t) => {
  t.mock.method(console, "error", () => {});
  const stored = { name: "notes.txt", url: "https://files.example/notes", type: "text/plain", public_id: "uploads/notes", userId: "student" };
  t.mock.method(CloudinaryStorage.prototype, "_handleFile", (req, file, callback) => {
    file.stream.resume();
    callback(null, { path: stored.url, filename: stored.public_id });
  });
  t.mock.method(Upload, "create", (body) => { assert.deepEqual(body, stored); return body; });
  t.mock.method(Upload, "find", (filter) => {
    assert.deepEqual(filter, { userId: "student" });
    return { sort: (sort) => { assert.deepEqual(sort, { createdAt: -1 }); return [stored]; } };
  });
  const data = new FormData();
  data.append("userId", "student");
  data.append("file", new Blob(["notes"], { type: "text/plain" }), "notes.txt");
  assert.deepEqual(await request("/uploads/upload", "POST", data), { status: 200, body: stored });
  assert.deepEqual(await request("/uploads/user/student"), { status: 200, body: [stored] });
  const missing = new FormData();
  assert.deepEqual(await request("/uploads/upload", "POST", missing), { status: 400, body: { message: "userId missing" } });
  missing.append("userId", "student");
  assert.deepEqual(await request("/uploads/upload", "POST", missing), { status: 400, body: { message: "No file uploaded" } });
  const calls = [];
  const find = t.mock.method(Upload, "findById", () => ({ ...stored, deleteOne: () => calls.push("delete database record") }));
  t.mock.method(cloudinary.uploader, "destroy", (id) => { assert.equal(id, stored.public_id); calls.push("delete cloud file"); });
  assert.deepEqual(await request("/uploads/delete/file", "DELETE"), { status: 200, body: { success: true, message: "File deleted" } });
  assert.deepEqual(calls, ["delete cloud file", "delete database record"]);
  find.mock.mockImplementation(() => null);
  assert.deepEqual(await request("/uploads/delete/file", "DELETE"), { status: 404, body: { message: "File not found" } });
});

test("all module failures retain status 500, hide internal details, and log originals", async (t) => {
  const internal = new Error("private database / upload credential details");
  const logs = t.mock.method(console, "error", () => {});
  for (const Model of [Assignment, Quiz, Timetable, Attendance, Course, Upload, Recommendation, UserRecommendation]) {
    t.mock.method(Model, "find", () => { throw internal; });
  }
  for (const path of ["/assignments/getall/student", "/quizzes/getall/student", "/timetable/getall/student", "/attendance/summary/student", "/courses", "/uploads/user/student", "/recommendations/getData", "/userRecommendations/getAll"]) {
    const result = await request(path);
    assert.equal(result.status, 500, path);
    assert.deepEqual(Object.keys(result.body), ["message"], path);
    assert.ok(!JSON.stringify(result.body).includes("private"));
  }
  assert.equal(logs.mock.callCount(), 8);
  assert.ok(logs.mock.calls.every((call) => call.arguments[0] === internal));
});

test("missing courses, malformed JSON and unknown routes use safe JSON errors", async (t) => {
  t.mock.method(console, "error", () => {});
  t.mock.method(Course, "findById", () => null);
  assert.deepEqual(await request("/courses/missing"), { status: 404, body: { message: "Course not found" } });
  assert.deepEqual(await request("/missing"), { status: 404, body: { message: "Not found" } });
  const malformed = await fetch(base + "/assignments/addnew", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{private-invalid-json" });
  assert.equal(malformed.status, 400);
  assert.deepEqual(await malformed.json(), { message: "Server Error" });
});
