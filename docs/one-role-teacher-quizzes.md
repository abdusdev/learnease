# Fixed roles and teacher course quizzes

## Changes and choices

- A signed-in account must confirm Student or Teacher once before app pages open. Existing valid Clerk unsafeMetadata roles stay as they are; other metadata is preserved. `/role` remains reachable as a redirect for existing accounts. Role choice and page access are enforced in the frontend; the existing backend authentication contract is unchanged.
- Teachers have Dashboard, Courses, Your courses and About. They cannot enrol or open student routes. Students cannot open teaching routes. Public courses and details remain readable without signing in.
- Only attributed teacher-published GET /courses records enter the catalogue. Mongo `_id` is canonical, including direct-link reloads. No database records are deleted. Removed/unavailable courses remain in localStorage, but course lists and tools omit broken entries. A failed refresh keeps already loaded server courses; an initial failure offers retry. Course requests time out after 15 seconds so a slow server can be retried.
- Every newly published course requires 1–10 questions, 2–4 distinct options, exactly one correct answer and an optional explanation. Text is trimmed; options are distinct ignoring case. Question ids are unique, 1–120 ASCII letters/digits/hyphens/underscores, starting with a letter or digit. The client and server share these limits: question 300 characters, option 200, explanation 500. No new packages were added.
- Older published courses without a valid quiz show Quiz unavailable. Their lessons still work; they cannot unlock a new certificate without a quiz. Enrolment, progress, best scores and issuance dates retain their existing per-user localStorage keys.
- Editing/deleting published courses remains out of scope. The shipped course and quiz datasets are removed; small synthetic fixtures are test-only.

## How to test

Use a local backend with a disposable test database and the frontend configured to that local API. Do not publish demonstration/test courses to the hosted API: there is no deletion flow. Use separate teacher and student accounts; role choices are permanent in the app.

### Teacher account

1. Sign in with an account that has no role. Try opening `/teacher` or `/courselist`: both require role selection first. Choose Teacher, review the permanent-choice message, cancel once, then confirm. Reload and visit `/role`; it returns to the dashboard without offering a change.
2. Check the sidebar at 1280px and the Navigation drawer at 360px. Only Dashboard, Courses, Your courses and About are page destinations. Direct `/my-learning`, `/planner`, `/recommendations`, `/learn/<id>/<lesson>`, `/quiz/<id>` and `/certificate/<id>` show Student page with a dashboard return. Course details have no Enrol button.
3. Open Your courses > Create course. Fill name, description, category, level and an HTTPS image link. Continue to lessons; add a chapter, lesson title, valid YouTube video and positive duration.
4. Continue to Quiz. Submit empty entries and check inline messages/focus. Add question text and 2–4 different options; use the radio group to choose one correct answer. Add an explanation, a second question and another option. Remove the selected option and verify a new correct answer is required. Cancel question removal, then confirm it. Check the ten-question/four-option limits.
5. Follow Back to your courses or another page with quiz edits present. Keep editing in the warning. Preview: check lesson order, question count, answers, correct answer labels and explanation. Back to editing retains entries.
6. With the local API disconnected, publish and verify the draft remains with a safe retry message. Reconnect and publish once. Check Your courses and Courses; reload its details and verify the same record. Inspect the local database to confirm the normalized quiz is saved with the course.

### Student account and visitor

1. Signed out, open Courses and the new course's details. Sign in to enrol points back to that same course. A new account chooses Student, confirms, and returns to the course. An existing student account keeps its role. Opening `/teacher` or `/teach` cannot open authoring.
2. Enrol. Continue opens the player. Complete one lesson, reload its direct link and check completion/progress. Finish all lessons. The final lesson and completed-course Continue lead to that course's quiz.
3. Open `/quiz/<database-id>` directly and reload. Check the real question count. Submit unanswered questions: errors identify and focus the missing answer. Answer incorrectly and submit: review selected/correct answers and explanations. Retry, score at least 60%, and check the saved best result. A lower retry keeps the best score.
4. Before completing all lessons or passing, certificate requirements stay locked. Once both are met, View certificate opens a named certificate. Reload its direct URL and check the original issuance date. Print preview still isolates the certificate.
5. Visit My Learning, dashboard and Planner. The published course is available where enrolled courses are offered. Previously saved removed-course records produce no broken rows or links and remain unchanged in localStorage. An older database course without a quiz shows Quiz unavailable on its quiz URL and no quiz action.
6. With no published courses, the catalogue explains that none are published. Simulate a slow or unreachable local API: loading appears, failure is safe, and Try again recovers. At both widths use Tab/Shift+Tab, Enter/Space, radio arrow keys and Escape in dialogs; visible focus and menu access must remain usable.

## Verification

Checks passed: frontend `npm run lint`, `npm run build` and `node --test` (68 tests); backend `node --test` (12 tests). Build retains the existing large-entry-chunk advisory.

The isolated browser suite passed at 360px and 1280px with no runtime errors: permanent-role confirmation/redirects and wrong-role route blocks; teacher quiz errors/options/question confirmation/preview/unsaved warning; failed publish retention and successful local validation; visitor sign-in return URL; database-id enrolment/completion/direct-link reload; failed quiz/retry/answer review/pass; certificate direct-link reload; preserved orphan progress; empty, unreachable and slow catalogue with retry. Screenshots of the role page and quiz editor at both sizes were visually reviewed. Keyboard checks covered Space for role selection, Tab/Enter for confirmation and Escape for cancelling a dialog. Browser checks use isolated Clerk fixtures and fully intercepted API responses, with POST payloads passed through the real backend courseInput validator. They do not create hosted courses or change real account metadata. Real Clerk sign-up/session persistence, hosted MongoDB writes, actual YouTube playback and a human usability study are not claimed.

## Deployment

After the redesign base and this PR are merged, redeploy the Render backend first (courseInput must preserve/validate quiz), then rebuild/redeploy the frontend. No database migration, deletion, storage-key change, new environment variable or new dependency is required. Older courses are retained as-is.
