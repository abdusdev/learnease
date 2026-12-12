import test from "node:test";
import assert from "node:assert/strict";
import { courses } from "./courses.js";
import { quizzes } from "./quizzes.js";

test("each of the six course ids has five complete, unambiguous quiz records", () => {
  assert.deepEqual(Object.keys(quizzes).sort(), courses.map((course) => course.id).sort());
  const ids = new Set();
  for (const questions of Object.values(quizzes)) {
    assert.equal(questions.length, 5);
    for (const question of questions) {
      assert.ok(question.id && !ids.has(question.id));
      ids.add(question.id);
      assert.ok(question.question.trim());
      assert.equal(question.options.length, 4);
      assert.equal(new Set(question.options).size, 4);
      assert.ok(question.options.every((option) => typeof option === "string" && option.trim()));
      assert.ok(Number.isInteger(question.correctIndex) && question.correctIndex >= 0 && question.correctIndex < 4);
      assert.ok(question.explanation.trim() && !question.explanation.includes("\n"));
    }
  }
});
