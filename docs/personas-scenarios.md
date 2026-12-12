# Personas and scenarios

Issue #54. These are **fictional design personas and assumptions**, not findings from interviews or the unrun five-user study. They explain intended tasks and tradeoffs; the [usability kit](usability-testing/README.md) can later test the assumptions. They are not product testimonials, demographic claims or measured satisfaction scores.

## Ayesha — student learning alongside coursework

| Attribute | Design assumption |
| --- | --- |
| Context | Undergraduate student beginning Java while managing several course deadlines. |
| Equipment | Usually a small phone; sometimes a shared laptop with keyboard input. |
| Goal | Resume the right lesson quickly, see honest progress and plan the next study session. |
| Friction | Recalling a lesson URL, confusing Java with JavaScript, losing unfinished quiz answers, and missing a deadline hidden on another screen. |
| Access needs | Labelled controls, visible focus, text beside status icons, readable contrast and large touch targets. Do not assume colour perception or precise pointer input. |
| Success evidence | Enrolment saved, Continue reaches the expected lesson, completion remains after reload, a deadline is correctly identified and certificate requirements are understandable. |

**Scenario A — start and resume Java.** Ayesha opens Home, searches Courses for Java, reads the outcomes and enrols. She opens the first lesson, uses the external YouTube fallback if the embed cannot play, and explicitly marks the lesson complete. On returning to My Learning in the same browser/account, Continue opens the saved lesson and the progress count remains accurate. She can undo a mistaken completion. This scenario uses existing screens; storage errors offer recovery rather than claiming success. Local browser storage does not promise cross-device sync on the shared laptop.

**Scenario B — plan a week and recover from mistakes.** She opens My Planner, chooses Timetable, selects her enrolled Java course and schedules a Saturday session. She edits the time, then cancels to keep the original. In Assignments she optionally selects Java, adds an exercise deadline and sees the soonest deadline first. Due today and Overdue have words/icons. An invalid date is corrected without losing the name; a failed request retains entries. The shared Planner navigation makes it easy to switch to Files or Reminders. These are the #43–#45 additions, with the existing endpoints preserved.

**Design implications.** Recognition should replace remembering: course options, visible chapter labels and shared tool navigation. Clear closure means a saved toast plus a changed list/progress/result, not a decorative button. Test whether the course prefix and status wording are understood, especially on 360px screens. Do not infer learning gains from an interface task.

## Bilal — instructor preparing a small coding course

| Attribute | Design assumption |
| --- | --- |
| Context | Instructor assembling a short sequence of coding lessons for a semester group. |
| Equipment | Laptop with keyboard; may check published content on a phone. |
| Goal | Arrange clear outcomes, chapters and valid lesson links, then verify what students will see. |
| Friction | Losing entered content after an error, ambiguous publish feedback and assuming that saving a draft has published it. |
| Access needs | Predictable form labels, keyboard access, corrective validation, explicit pending/success states and an easy return to the course. |
| Success evidence | For the proposed authoring flow: a successful server save followed by a real catalogue/course entry. This evidence is not available from the current teacher UI because that UI is not built. |

**Scenario A — review the current student experience.** Bilal can browse the existing catalogue, inspect a course's outcomes/chapter structure, sign in and follow the ordinary learning flow. He can check whether lesson links, quiz explanations and certificate requirements are clear. The current app does not grant authoring privileges merely because the person is an instructor.

**Scenario B — proposed publishing task.** In the later #49–#51 design, Bilal chooses the teacher role, enters the course title/description/image, adds named chapters and YouTube lessons, corrects invalid links, and publishes. Failed saves retain the draft and offer Retry; success closes the task by opening the actual published course. This is a future scenario only. This PR documents it without creating a role selector, course form or publish action.

**Design implications.** Reuse the same fields, cards, feedback and recovery conventions when authoring is authorized. Teacher task conformance is an explicit remaining gap, rather than an unsupported claim in the report. Keep that gap distinct from the implemented student journey.

## Trace to requirements and evaluation

| Scenario | Flow / sketch | Implemented or scoped work | Evaluation |
| --- | --- | --- | --- |
| Student start/resume | [Student flow](user-flows.md#student--implemented-learning-flow); wireframes 1–7 | Existing course, player, quiz and certificate modules | Usability tasks T1–T3/T5; honest progress, saved best and recovery. |
| Student weekly planning | [Planner flow](user-flows.md#planner--shared-wrapper-and-existing-tool-operations); wireframe 8 | #43 wrapper, #44 enrolled-course/seven-day timetable, #45 course/deadline scanning | T4 plus a weekend-slot/course-selection check; keyboard/mobile and Cancel/retry paths. |
| Instructor review | Course and lesson sketches | Existing student-facing catalogue and learning screens | Inspect a real course; do not report a publishing task as completed. |
| Instructor publish | [Proposed teacher flow](user-flows.md#teacher--proposed-authoring-flow-not-implemented) | Future #49–#51; not part of this PR | Requires a later implemented authoring flow and its own test. |

See [wireframes.md](wireframes.md), [HCI principles map](hci-principles-map.md) and [module-map.md](module-map.md). Task conformance and closure are supported by the connected student flow; the documentation deliberately identifies where future work is still required.
