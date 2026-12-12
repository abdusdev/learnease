export const PLANNER_TABS = [
  { id: "timetable", label: "Timetable", legacyPath: "/timetable" },
  { id: "assignments", label: "Assignments", legacyPath: "/assignments" },
  { id: "files", label: "Notes and files", legacyPath: "/uploads" },
  { id: "reminders", label: "Quiz reminders", legacyPath: "/quizzes" },
  { id: "activity", label: "Activity", legacyPath: "/attendance" },
];

export function plannerTab(search = "") {
  const id = new URLSearchParams(search).get("tab");
  return PLANNER_TABS.find((tab) => tab.id === id) || PLANNER_TABS[0];
}

export function plannerPath(id, search = "", hash = "") {
  const params = new URLSearchParams(search);
  params.set("tab", PLANNER_TABS.some((tab) => tab.id === id) ? id : "timetable");
  return `/planner?${params.toString()}${hash}`;
}
