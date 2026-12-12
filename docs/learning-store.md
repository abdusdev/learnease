# Browser learning data

`frontend/src/lib/learningStore.js` persists course records at `learnease:<userId>:learning`. The object is keyed by course id. Each record has `enrolledAt` (ISO timestamp), `completedLectureIds` (unique ids), `lastLectureId`, `quizBest` (best percentage from 0 to 100 or null), `certificateIssuedAt` (timestamp or null), and `activityDates` (unique local calendar dates in YYYY-MM-DD form).

The existing #13 recent-course history stays at `learnease.learning.v1.<userId>`. It is separate from enrolment and is left intact. `rememberCourse` and `readRecentCourse` retain their existing interface.

Use `hooks/useLearning.js` in React screens. It obtains the Clerk user id and courses from the shared loader, reads a stable snapshot with `useSyncExternalStore`, and exposes `enrol`, `markComplete`, `unmark`, `setLast`, `saveQuiz`, and `retry`. Course mutations receive the loaded course through the hook, so teacher courses work too. The standalone store helpers accept an optional options object containing `course`, `storage`, and `now`; built-in course data is the default for direct calls and tests.

`getState(userId)` returns an immutable course-record dictionary. `getLearningSnapshot(userId)` also returns recoverable `error` and `warning` text. Mutations return `{ ok: true, state }` or `{ ok: false, error }`; do not show success or navigate as if saved when `ok` is false. Duplicate enrolment preserves its original record. Completion validates lesson membership, records a study date, and deduplicates ids/dates. Unmarking removes completion without erasing the historical study date. `setLast` changes the cursor without increasing progress. `saveQuiz` retains the highest valid percentage.

`progressSummary(course, record)` counts only lessons belonging to the current course; `progressPercent` returns its rounded percentage. `nextLecture` returns the first unfinished lesson in course order, or null if all are complete. Missing courses/zero lessons have 0% progress rather than pretending to be complete.

Same-tab saves notify mounted readers immediately. Other tabs refresh through `storage` events, including site-data clearing. User keys isolate records. Malformed JSON or entries recover to valid/default values with a warning; reads never overwrite the source. Before a subsequent save repairs damaged data, the original string is preserved at `learnease:<userId>:learning:recovery`. If storage or backup/save fails, the mutation reports failure and leaves the previous learning value intact.

The store provides the state needed by later player, quiz and certificate issues; it does not implement those screens or issue certificates itself.

`lib/learningNavigation.js` centralizes Continue links for the course sidebar and My Learning. Until #23, they open the existing course chapter list and focus/highlight the first unfinished lesson. A fully completed course links to Review chapters; there are no placeholder quiz buttons. Wire this helper to the lesson player in #23 and the quiz in #29, as agreed for #20.
