# Learning and Planner feedback (#48, #46, #21, #36)

This batch starts from merged `origin/main` at `003a3a3`, including PR #69's additional internal-link and smaller-heading fix. It adds four issue commits in the requested order. No prior PR commits are replayed, and no backend file, endpoint, schema or successful response shape is changed.

## Activity records engagement

Opening an enrolled lesson and marking one complete both add its **local calendar date** to the per-course `activityDates` set. A repeat visit on the next day counts even when the resume lesson id is unchanged. Opening never marks completion. Unmarking completion retains the study history. Optional `lastActivity: { lectureId, at }` identifies the last opened/completed lesson; older records remain valid without an invented timestamp. Failed visit writes show Retry saving visit and do not claim saved activity.

Planner Activity replaces manual Present/Absent with a trailing seven-day strip, unique study days per course, a last-lesson link and a consecutive-day streak ending today or yesterday. Future-dated history is excluded from current totals. Weekly totals mean **study days**, not viewing minutes or lessons completed that week. Planned-today timetable slots are separate. The UI no longer calls attendance today/mark/summary; those backend routes remain available and unchanged. Missing outlines/storage/timetable failures have independent recovery, and activity remains scoped to the account and browser.

## Notes and files; Quiz reminders

Labels distinguish study materials and planned quiz dates from actual course assessments. Existing `/uploads`, `/quizzes` and Planner tab ids still work. The native labelled file input and Choose file button support click and keyboard, and the drop area accepts one real file. The existing supported-type/empty-file/10 MB checks apply to every input path. Selection and saved cards show filenames/types; selection also shows size.

The upload service uses a checked XMLHttpRequest transport to expose real upload-byte events. Indeterminate progress is used before a byte total is available. At transfer completion the UI says that the file was sent and is waiting for server saving; success requires a valid saved record. No timer invents percentages. The original multipart fields and 90-second timeout remain. HTTP, JSON, network, timeout and cancellation failures use safe authored errors, and a failed save retains the selected file.

## My Learning totals and badges

- **Courses in progress:** available course outlines whose actual lesson and saved quiz requirements are not all met, including not-started courses.
- **Lessons completed:** unique valid completed lessons belonging to the available course outlines.
- **Certificates earned:** saved first-issuance timestamps, including historical issuance if a lesson is later unmarked.

Unavailable outlines are explicitly noted as partial progress/lesson totals, and their saved earned dates remain visible in their recovery cards. Quiz passed and Certificate ready use icons plus text. Readiness and Continue/certificate actions use current eligibility; an earned date is retained with an explanation if requirements change. Empty/loading/error states remain consistent with the existing My Learning page. Counts update from the same per-account store as the course cards, including cross-tab changes.

## Five-second delete Undo

The existing named confirmation remains. After confirmation, a timetable slot, assignment, quiz reminder or file disappears immediately and an item-specific toast offers **five seconds** to Undo. Only after that window does the existing DELETE request begin. Undo prevents the request; a request failure restores the saved snapshot and offers a fresh delete/retry path. Multiple items have independent windows. An old toast cannot undo a later operation with the same record id.

The queue lives above route/hidden-tool boundaries. App navigation keeps the timer and Undo usable; pending/successful deletion markers prevent late list responses from bringing removed records back. Activity's planned-today cards share timetable visibility. Stable table cell definitions preserve another row's open confirmation when a deletion finishes. Undo restores keyboard focus to the record when visible, otherwise to main content. Notices sit at the lower right and their empty container does not block pointer input.

Changing accounts cancels **unsent** deletions and removes the prior account's notices. Reloading/closing the page before expiry also cancels unsent deletion because the queue is deliberately in-memory. A request already started after expiry cannot be undone. Successful markers and failed/restored snapshots last for the current app session; reload reads the server's current records. Recommendations keep their original immediate confirmed deletion because #36 specifies the four Planner lists.

## Evidence

All captures use isolated test accounts/API fixtures, not real student records or human-study results. Activity scenarios use a controlled local clock and seeded prior study days; My Learning issuance uses the test browser store. Undo scenarios use a controlled clock to verify the API boundary, then resume it for asynchronous accessibility auditing.

| Screen | 360px | 1280px |
| --- | --- | --- |
| Automatic Activity | [activity-360.png](screenshots/learning-planner/activity-360.png) | [activity-1280.png](screenshots/learning-planner/activity-1280.png) |
| Notes and files | [files-360.png](screenshots/learning-planner/files-360.png) | [files-1280.png](screenshots/learning-planner/files-1280.png) |
| My Learning | [my-learning-360.png](screenshots/learning-planner/my-learning-360.png) | [my-learning-1280.png](screenshots/learning-planner/my-learning-1280.png) |
| Named Undo | [undo-360.png](screenshots/learning-planner/undo-360.png) | [undo-1280.png](screenshots/learning-planner/undo-1280.png) |

[Capture and check manifest](screenshots/learning-planner/capture-manifest.json) identifies the base, fixture scope and checks. Lint/build, frontend tests and unchanged backend contract tests are recorded in the PR. Automated browser checks do not replace live Clerk/storage/upload-host testing or the separate five-person usability study.

## How to test

1. In `frontend/`, run `npm ci`, `npm run lint`, `npm run build` and `node --test`; in `backend/`, run `npm ci` and `node --test`. Follow README setup and sign in with a dedicated test account. Enrol in Java and Python.
2. Open a Java lesson without completing it. Visit `/attendance` or Planner → Activity: today should be studied, the latest lesson should be named and completion should still be unchanged. Refresh and check another open tab. Use a controlled local test clock to revisit the same lesson on a new day; one additional study date should appear. Complete/unmark a lesson and verify that activity remains. Switch accounts and confirm that history is isolated.
3. Add timetable slots for today and another weekday. Activity must show only today's slots, in time order, separately from actual study days. Block timetable requests: activity history should remain usable beside Retry loading. Block browser storage in a test profile: show recovery rather than invented totals. No Present/Absent buttons or frontend attendance endpoint calls should remain.
4. Open `/uploads`. Choose supported files by native click, keyboard Enter on Choose file and real drag/drop. Try no file, multiple dropped files, an empty/unsupported file and a file over 10 MB. Check name/type/size, actual byte progress and the separate server-saving message. A failed upload must retain selection and show no raw response details; success clears it and shows the saved type. Double-submit must send one request. `/quizzes` must still open Quiz reminders, separate from the course assessment.
5. In My Learning, compare each summary count with the cards. Finish every lesson in Java and save a passing quiz score: Quiz passed and Certificate ready should appear; in-progress should decrease. Open its certificate: earned should increase once. Unmark a lesson: readiness should clear and in-progress increase, while the earned date/count stays with an explanation. Use another tab and another account; counts must update/isolate. A missing course outline must show a partial-total notice, not a claimed zero.
6. For each of Timetable, Assignments, Quiz reminders and Notes and files, cancel one confirmation, then confirm deletion. The row should disappear immediately. Inspect Network: **no DELETE yet**. Use the named Undo within five seconds by keyboard and pointer; the row returns and no DELETE is sent. Repeat without Undo: exactly one DELETE should start after five seconds.
7. Make the test DELETE endpoint fail. The row must return with a safe error and remain deletable again. Queue two different items, undo one and let the other expire. Keep another row's confirmation open as a deletion finishes; it must remain open. Navigate to another Planner tool or Home during the window and use Undo there. Planned-today cards must not resurrect a queued slot. Change accounts or reload before expiry: no unsent DELETE should occur.
8. Repeat at 360px and 1280px. Check one main region, no page overflow, visible keyboard focus, icon/text states, file chooser/drop target labels and 44px actions. Axe checks should be clean on Activity, Notes/files, My Learning and a visible Undo toast. Live host upload timing and browser storage permissions should be verified separately before the demo.
