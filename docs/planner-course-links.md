# Planner course links and review evidence

Issues #54, #43, #44 and #45 start from merged main `2a23cb8`. The new Planner composes the existing pages, forms, services, confirmations and toast setup. Backend files, endpoint paths, schemas and successful request/response fields are unchanged; main's server wake-up timeouts remain intact.

## Navigation and state

| Existing URL | Planner destination |
| --- | --- |
| `/timetable` | `/planner?tab=timetable` |
| `/assignments` | `/planner?tab=assignments` |
| `/uploads` | `/planner?tab=files` |
| `/quizzes` | `/planner?tab=reminders` |
| `/attendance` | `/planner?tab=activity` |

Old URLs use replace redirects, retaining other query parameters and the hash. `/planner` defaults to Timetable; an unknown tab is replaced with the default. Sign-in returns to the requested Planner destination. The selected tool is reflected in the browser title, active underline and current-page semantics.

The five visual tabs are native route links: use Tab/Shift+Tab and Enter, or open/copy a link with ordinary browser controls. They are not presented as an ARIA tab widget with arrow-key semantics. At 360px the choices wrap; wide tables scroll inside their existing cards.

React 19.2 [Activity boundaries](https://react.dev/reference/react/Activity) retain form state/DOM between tools while cleaning up hidden effects. One Planner main region and nested tool headings avoid duplicate landmarks. Typed drafts, edit state and selected files remain during the current visit; lists refetch when revisited and in-flight mutations can finish while another tool is usable. This is temporary state, not browser-refresh or cross-device draft persistence. Account changes reset the entire tool tree. Modal effects close while a tool is hidden; a fresh list may reset its row dialog on return.

## Timetable choices

- Subject offers enrolled courses from the existing learning store plus course loader, and **Other** reveals a required custom subject. Empty enrolments, loading, storage/course errors and missing teacher courses have explicit feedback/recovery. Custom entry still works when learning data is unavailable.
- All seven days are available. Rows sort Monday–Sunday, then local `HH:mm` time. Equal slots keep their existing order; malformed day/time values are placed after valid values within that ordering rather than crashing the table.
- The request remains `{ subject, day, time, userId }`. The course title goes into `subject`; no backend course-id field is invented. Because the contract stores titles only, identical course titles cannot carry separate associations. Legacy/custom subjects open as Other and retain their text. Cancel edit leaves the saved row unchanged.

## Assignment choices

- The optional course dropdown offers enrolled courses or **No course**. Stored names use `Course: Assignment`. A recognized enrolled-title prefix is decoded for editing, choosing the longest matching title; repeated saves add it once. An unmatched or unavailable course name remains literal assignment text so existing data is retained. The existing title-only contract cannot distinguish a naturally matching literal name from an encoded prefix.
- Bare assignment names are required even when a course is selected. The existing 160-character name limit includes the prefix. Failed saves retain the fields and course choice. No course keeps an ordinary name; Cancel edit leaves the saved item unchanged.
- Rows sort by actual local deadline ascending, including overdue items before future items; equal deadlines preserve order and invalid deadlines go last. **Overdue** includes elapsed times today and takes precedence over **Due today**, which applies to a future time on the current local day. Later days show **Upcoming**; malformed values show **Deadline unavailable**. Each state has an icon and words.
- States update at minute boundaries and on focus/visibility changes, including after returning to the tool. An open delete confirmation survives a clock tick. Editing still requires a future date/time, following the existing validation policy. Date-only/ISO stored dates retain the displayed calendar day and use the separate local time field.
- Requests still contain only `assignmentName`, `deadlineDate`, `deadlineTime`, and `userId`. No backend schema or association migration is required.

## Recorded checks and screenshots

Lint has zero warnings/errors; the production build and **49 frontend / 9 backend tests** pass. Isolated Edge/Playwright checks cover all legacy redirects, query/hash preservation, sign-in return, default/unknown tools, Back/Forward, drafts/file retention, pending saves while switching, per-account reset and modal cleanup. Feature checks cover weekend/custom subjects, chronological sorting, exact original payload fields, required/whitespace errors, failed-save retention, duplicate protection, edit/update/Cancel, repeated prefix round trips, unavailable courses and minute/midnight status rollover.

Axe WCAG A/AA/best-practice checks found zero violations on all five Planner tools at **360px and 1280px**. Each check also verifies one main region, no duplicate ids and no horizontal page overflow. All five tools pass backend-off Retry recovery; course-loading errors and blocked local storage have safe feedback with a usable custom-subject path. These are local fixture checks, not human usability findings or live Clerk/production-backend tests.

| Screen | 360px | 1280px |
| --- | --- | --- |
| Timetable | [timetable-360.png](screenshots/planner-course-links/timetable-360.png) | [timetable-1280.png](screenshots/planner-course-links/timetable-1280.png) |
| Assignments | [assignments-360.png](screenshots/planner-course-links/assignments-360.png) | [assignments-1280.png](screenshots/planner-course-links/assignments-1280.png) |

[Capture manifest](screenshots/planner-course-links/capture-manifest.json) records the source base, controlled noon clock and fixture/audit scope. The earlier before/after evidence remains historical; these captures show the current Planner additions.

## How to test

1. In `frontend/`, run `npm ci`, `npm run lint`, `npm run build` and `node --test`. In `backend/`, run `npm ci` and `node --test`. Follow README setup and use a dedicated signed-in test account.
2. Enrol in Java and Python. Open every old URL from the table above; confirm the correct Planner section, URL, active link and browser title. Add `?context=keep#test` to an old link and verify that context survives. Reload, use Back/Forward and test a signed-out return. An invalid `tab` should return safely to Timetable.
3. Type a form draft and switch tools; return and check the draft. Select a file, switch and return. Begin a save on a deliberately slow test backend, switch tools, then return after success: the saved item should be present and the other tool should stay usable. Switch accounts; the earlier account's drafts/list must not appear.
4. In Timetable, use Java/Saturday and Other/custom/Sunday, plus two Monday times out of order. Check Monday–Sunday/time sorting. Edit a custom and enrolled subject, update one and cancel the other. Verify old custom subjects remain intact. With no enrolments or blocked learning storage, check the feedback and Other path.
5. In Assignments, save with and without a course. Inspect that the name is prefixed only when selected. Edit/save the course-linked item twice and check for one prefix; change a draft then Cancel. Try blank/whitespace names, an overlong combined name and a past deadline. Failed saves must keep entries/selection.
6. Use test fixtures with yesterday's deadline, an elapsed time today, a future time today, tomorrow and an invalid date. Check ordering and text/icons. In an isolated browser, advance the clock across the due minute and midnight; statuses must change without reload and a pending confirmation must stay intact.
7. Block the test backend, revisit each tool, then unblock and use Retry loading. Test course-loader failure separately. Check authored safe errors rather than server details. Repeat at 360px and 1280px by keyboard; Skip to content, labels, focus and modal Cancel/Escape must work. Horizontal table scrolling must stay within the card.
8. Open [wireframes.md](wireframes.md), [user-flows.md](user-flows.md) and [personas-scenarios.md](personas-scenarios.md) on GitHub. Check eight sketches, three Mermaid flows, two fictional personas and the explicit proposed-teacher boundary. No teacher authoring, automatic Activity or delayed deletion Undo is introduced by this batch.
