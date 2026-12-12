import assert from "node:assert/strict";
import test from "node:test";
import { PLANNER_TABS, plannerPath, plannerTab } from "./plannerNavigation.js";

test("planner destinations retain all five legacy mappings, query/hash context and a safe default", () => {
  assert.deepEqual(PLANNER_TABS.map((tab) => tab.legacyPath), ["/timetable", "/assignments", "/uploads", "/quizzes", "/attendance"]);
  for (const tab of PLANNER_TABS) {
    const path = plannerPath(tab.id, "?q=Java&tab=invalid", "#saved-row");
    const url = new URL(path, "https://learnease.test");
    assert.equal(url.pathname, "/planner");
    assert.equal(url.searchParams.get("q"), "Java");
    assert.equal(url.hash, "#saved-row");
    assert.equal(plannerTab(url.search).id, tab.id);
  }
  assert.equal(plannerTab().id, "timetable");
  assert.equal(plannerTab("?tab=unknown").id, "timetable");
  assert.equal(plannerPath("unknown"), "/planner?tab=timetable");
});
