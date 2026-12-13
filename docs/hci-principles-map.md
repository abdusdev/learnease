# HCI principles map

This is the current report/viva evidence map for issue #53. Each row describes an implemented screen, its source and an observable action. Paths in the Screen and file column are relative to `frontend/src/`. Screenshots link to this repository's captured evidence. [Capture details](screenshots/hci/capture-manifest.json) identify the isolated demonstration fixtures; these are not participant observations or production student records. [Earlier issue notes](hci-implementation-history.md) retain the implementation history and at-the-time plans.

## Usability and interaction principles

| Principle | Meaning in plain words | Screen and file | How applied | Screenshot name |
| --- | --- | --- | --- | --- |
| Learnability | A new user can see how to begin. | Home — `features/home/components/HeroComponent.jsx`, `features/home/components/HowItWorks.jsx` | Browse courses is the primary action; three labelled steps explain the learning path. | [home-1280.png](screenshots/accessibility/home-1280.png) |
| Efficiency | Returning users take fewer steps. | My Learning — `features/learning/pages/MyLearningPage.jsx`; `lib/learningNavigation.js` | Continue resumes the saved lesson; a completed published course opens its own quiz when available. Eligible courses link directly to the certificate. | [my-learning.png](screenshots/hci/my-learning.png) |
| Memorability | Familiar positions and words help users return. | Navigation — `components/layout/Navbar.jsx`; planner — `features/planner/pages/AssignmentsPage.jsx` | The same navigation and My Planner group remain available across screens; planner forms and lists retain their placement. | [assignments.png](screenshots/hci/assignments.png) |
| Errors | Prevent mistakes and explain corrections. | Assignments — `features/planner/components/AssignmentForm.jsx`, `features/planner/lib/validation.js` | Required fields and future dates are checked before sending; an invalid submit focuses the first field and keeps entries. | [assignment-validation.png](screenshots/hci/assignment-validation.png) |
| Satisfaction | Clear, calm achievements feel rewarding. | Certificate — `features/learning/components/CertificateReady.jsx`, `features/learning/components/CertificateDocument.jsx` | A saved completion produces a named certificate and one congratulations toast; printing removes surrounding controls. This is a design intention, not a measured user-satisfaction result. | [certificate-earned.png](screenshots/hci/certificate-earned.png) |
| Predictability | Actions have understandable outcomes. | Assignment delete — `components/ui/DeleteAction.jsx`, `components/ui/ConfirmDialog.jsx` | The dialog names the exact item and explains its five-second Undo window; recommendations retain permanent confirmed deletion. | [delete-confirmation.png](screenshots/hci/delete-confirmation.png) |
| Synthesizability | Users can see the result of their actions. | Quiz — `features/learning/components/QuizResults.jsx`; `lib/learningStore.js` | After submit, results show score, selected/correct answers, explanations and saved best score. | [quiz-results.png](screenshots/hci/quiz-results.png) |
| Familiarity | Known controls make tasks recognizable. | Quiz — `features/learning/components/QuizAttempt.jsx`; `components/ui/FormField.jsx` | Native radio options, fieldset legends and Submit quiz behave like familiar forms, with keyboard arrow selection. | [quiz-1280.png](screenshots/accessibility/quiz-1280.png) |
| Generalizability | A pattern learned once works elsewhere. | Planner — `components/ui/FormField.jsx`, `components/ui/SubmitButton.jsx`; planner form components | Timetable, assignment and reminder forms reuse labels, inline validation and pending feedback. | [reminders.png](screenshots/hci/reminders.png) |
| Consistency | Similar actions look and read the same. | Files — `features/uploads/components/Uploads.jsx`; `components/ui/Button.jsx`, `components/ui/DeleteAction.jsx` | Shared primary/secondary/danger buttons, cards and the same named confirmation are used throughout the app. | [files.png](screenshots/hci/files.png) |
| Dialogue initiative | Users choose when to act or stop. | Lesson — `features/learning/components/LessonVideo.jsx`, `features/learning/components/LessonNavigation.jsx` | Playback does not autoplay; users choose Play, Previous, Next, external YouTube or Back. | [lesson-1280.png](screenshots/accessibility/lesson-1280.png) |
| Multi-threading | Users can pause one task while handling another. | Quiz/planner — `features/learning/components/QuizAttempt.jsx`; `features/learning/lib/quizDraft.js`; `hooks/useUnsavedChanges.js` | Leave confirmation allows a switch to Planner; a per-account/course draft in the same tab restores answers on return. It is not cross-device draft sync. | [quiz-validation.png](screenshots/hci/quiz-validation.png) |
| Task migratability | The system can take over suitable routine work. | Lesson progress — `features/learning/components/CourseProgress.jsx`; `lib/learningStore.js` | The learner marks completion; the system counts valid lessons and calculates progress and certificate eligibility. It does not verify video viewing automatically. | [lesson-greyscale.png](screenshots/hci/lesson-greyscale.png) |
| Substitutivity | The same information or task has another form. | Lesson — `features/learning/components/CourseProgress.jsx`, `features/learning/components/LessonVideo.jsx`; `app/App.jsx` | Progress has a bar and text counts; unavailable embeds have an external link; keyboard controls and Skip to content supplement pointer use. | [lesson-360.png](screenshots/accessibility/lesson-360.png) |
| Customizability | Users can adapt their working view. | Courses — `features/courses/components/CourseList.jsx` | Search, category and level adapt the displayed catalogue; URL filters preserve this view through navigation. Footer text size, account role and player shortcut preferences now add saved customization. | [course-search.png](screenshots/hci/course-search.png) |
| Observability | Current state and location are visible. | Lesson chapters — `features/courses/components/SyllabusList.jsx`; `components/layout/Breadcrumbs.jsx` | Breadcrumbs name the location; Current lesson, Done and distinct icons/borders communicate state without colour alone. | [lesson-greyscale.png](screenshots/hci/lesson-greyscale.png) |
| Recoverability | Users can continue after a failure. | Assignment loading — `components/ui/ErrorState.jsx`, `components/ui/ListFeedback.jsx`; `hooks/useRemoteList.js` | A safe error explains the failed request and offers Retry loading; failed mutations retain entries/items. | [fetch-recovery.png](screenshots/hci/fetch-recovery.png) |
| Responsiveness | The app acknowledges work promptly. | Activity — `features/planner/pages/AttendancePage.jsx`, `features/planner/components/AttendanceSummary.jsx`; `lib/api.js` | Loading, study-day history and planned-today labels expose progress; bounded requests and Retry avoid indefinite silence. No latency benchmark is claimed. | [activity.png](screenshots/hci/activity.png) |
| Task conformance | Features support the learner's actual goal. | Course → lesson → quiz → certificate — `features/courses/components/SideCard.jsx`; `features/learning/pages/CertificatePage.jsx`, `components/layout/ProtectedRoute.jsx` | Enrol, study, complete, take a real authored quiz and meet explicit certificate requirements in one connected flow. | [certificate-locked.png](screenshots/hci/certificate-locked.png) |

## Shneiderman's eight rules

| Principle | Meaning in plain words | Screen and file | How applied | Screenshot name |
| --- | --- | --- | --- | --- |
| 1. Strive for consistency | Reuse words and controls. | Planner — `components/ui/Button.jsx`, `components/ui/FormField.jsx`; `features/planner/components/SubjectForm.jsx` | The same labelled fields and Add/Update/Cancel patterns are reused across forms. | [timetable.png](screenshots/hci/timetable.png) |
| 2. Seek universal usability | Support different abilities and experience. | Navigation — `components/layout/Navbar.jsx`; `app/App.jsx`; `index.css` | Keyboard navigation, Skip to content, visible focus, names/alternatives, 44px main targets and mobile layout provide multiple access paths. No claim of full WCAG conformance is made. | [mobile-navigation.png](screenshots/hci/mobile-navigation.png) |
| 3. Offer informative feedback | Acknowledge actions with useful information. | Lesson — `features/learning/components/LessonCompletion.jsx`, `features/learning/components/CourseProgress.jsx` | Completion changes the pressed button, count, percentage and Done state, with a save toast. | [lesson-greyscale.png](screenshots/hci/lesson-greyscale.png) |
| 4. Design dialogs to yield closure | Show when a sequence is finished. | Quiz — `features/learning/components/QuizSession.jsx`, `features/learning/components/QuizResults.jsx` | Submit ends the attempt with results, explanations and explicit Retry/Certificate/Back options. | [quiz-results.png](screenshots/hci/quiz-results.png) |
| 5. Prevent errors | Catch problems before they cause damage. | Quiz — `features/learning/components/QuizAttempt.jsx`, `features/learning/lib/quizAnswers.js` | Missing questions are listed and linked; no incomplete attempt is graded. | [quiz-validation.png](screenshots/hci/quiz-validation.png) |
| 6. Permit easy reversal of actions | Let users correct an action. | Lesson — `features/learning/components/LessonCompletion.jsx`; `lib/learningStore.js` | Completed - undo reverses lesson completion and recalculates progress. Planner deletion and leaving a course also share five-second Undo after named confirmation. | [lesson-greyscale.png](screenshots/hci/lesson-greyscale.png) |
| 7. Support internal locus of control | Let the user decide and cancel. | Delete dialog — `components/ui/ConfirmDialog.jsx`, `components/ui/DeleteAction.jsx` | Cancel/Escape closes the dialog and restores focus; a confirmed pending delete is guarded against duplicate requests. | [delete-confirmation.png](screenshots/hci/delete-confirmation.png) |
| 8. Reduce short-term memory load | Keep needed information on screen. | Course detail — `features/courses/components/CoursePageComponent.jsx`, `features/courses/components/SyllabusList.jsx` | Outcomes, chapter names, durations and course requirements are visible together instead of needing to be remembered. | [course-detail.png](screenshots/hci/course-detail.png) |

## Norman's seven principles

| Principle | Meaning in plain words | Screen and file | How applied | Screenshot name |
| --- | --- | --- | --- | --- |
| 1. Use knowledge in the world and in the head | Show options while respecting familiar knowledge. | Quiz — `features/learning/components/QuizAttempt.jsx` | Labelled answers and legends show available choices; native radio behavior uses familiar form knowledge. | [quiz-1280.png](screenshots/accessibility/quiz-1280.png) |
| 2. Simplify the structure of tasks | Break a task into understandable steps. | Home — `features/home/components/HowItWorks.jsx`; course sidebar — `features/courses/components/SideCard.jsx` | The learning path is explained in steps and context supplies Enrol, Continue or Take the quiz. | [home-1280.png](screenshots/accessibility/home-1280.png) |
| 3. Make things visible | Show available actions and state. | Locked certificate — `features/learning/components/LockedCertificate.jsx` | Remaining lesson count and quiz pass requirement are visible, with links to fulfil each unmet requirement. | [certificate-locked.png](screenshots/hci/certificate-locked.png) |
| 4. Get the mappings right | Connect controls naturally to their effects. | Lesson — `features/learning/components/LessonNavigation.jsx`; `lib/learningNavigation.js` | Previous/Next follow syllabus order across chapters; arrow direction and labels match the destination. | [lesson-1280.png](screenshots/accessibility/lesson-1280.png) |
| 5. Exploit constraints | Prevent invalid choices where possible. | Files — `features/uploads/components/Uploads.jsx`, `features/uploads/lib/fileValidation.js` | Visible type/size rules, accept hints and validation reject unsupported, empty or oversized files; pending saves prevent duplicate uploads. | [files.png](screenshots/hci/files.png) |
| 6. Design for error | Expect mistakes and provide recovery. | Assignment form — `features/planner/components/AssignmentForm.jsx`; `hooks/useValidatedForm.js` | Inline corrective errors retain typed data and focus the first invalid field; failed saves offer another attempt. | [assignment-validation.png](screenshots/hci/assignment-validation.png) |
| 7. When all else fails, standardize | Use familiar conventions consistently. | Navigation — `components/layout/Navbar.jsx`; `components/ui/ConfirmDialog.jsx` | Links, native disclosure summaries and standard modal Cancel/Escape/Tab behavior use established browser conventions. | [mobile-navigation.png](screenshots/hci/mobile-navigation.png) |

## Gulfs and visual design

| Principle | Meaning in plain words | Screen and file | How applied | Screenshot name |
| --- | --- | --- | --- | --- |
| Gulf of execution | Reduce the gap between a goal and finding its action. | My Learning — `features/learning/pages/MyLearningPage.jsx`; `lib/learningNavigation.js` | Course-specific Continue/Take the quiz links choose the next valid destination without asking users to reconstruct progress. | [my-learning.png](screenshots/hci/my-learning.png) |
| Gulf of evaluation | Reduce the gap between a result and understanding it. | Quiz results — `features/learning/components/QuizResults.jsx` | Pass/not passed, correct count, best saved score and answer explanations make the outcome readable. | [quiz-results.png](screenshots/hci/quiz-results.png) |
| Fitts's law | Larger, nearby targets are easier to select. | Navigation/forms — `components/ui/Button.jsx`; `components/layout/Navbar.jsx`; `index.css` | Main buttons and compact controls have 44px minimum targets; each quiz label is clickable. This is a design application, not a measured movement-time claim. | [quiz-360.png](screenshots/accessibility/quiz-360.png) |
| Grouping | Related items should be seen together. | Assignments — `features/planner/components/AssignmentForm.jsx`, `features/planner/components/AssignmentsTable.jsx`; `components/ui/Card.jsx` | A card groups the entry fields; a separate list groups saved deadlines and their row actions. | [assignments.png](screenshots/hci/assignments.png) |
| Alignment | Shared edges make relationships easier to scan. | Courses — `features/courses/components/CourseList.jsx`, `features/courses/components/CourseCard.jsx` | A responsive grid aligns card edges and filter labels; shared padding aligns titles, summaries and metadata. | [courses-1280.png](screenshots/accessibility/courses-1280.png) |

## Evidence boundaries and review

The map describes the current student flow and existing planner endpoints. Teacher authoring and delayed Undo are now implemented; the sections below and final-review.md supersede historical captures. It does not claim automatic watch verification, cross-device learning sync or human research findings. Source links and screenshot files were checked for existence. Accessibility evidence and repeatable keyboard checks are in [accessibility-review.md](accessibility-review.md); local storage scope and failure handling are in [learning-store.md](learning-store.md). Human usability evidence must be collected separately, using the [five-user usability kit](usability-testing/README.md) added by #55. Its blank observations/SUS/results sheets evaluate satisfaction, efficiency, errors and perceived memorability; no human findings are claimed.

For a viva demonstration, pick a row, open the named screen, perform the described action and compare the visible result with the screenshot. A static image alone cannot prove keyboard behavior, persistence, error recovery or satisfaction.

## Design references (#54)

[Eight low-fidelity wireframes](wireframes.md), [student/teacher/planner flows](user-flows.md) and [two design personas/scenarios](personas-scenarios.md) connect the real student screens to tasks and closure. The teacher authoring flow is explicitly proposed, not implemented, and personas are design assumptions rather than research findings. The Planner sketch identifies the #43–#45 additions in this batch. This supports the task-conformance row without claiming new teacher behavior or historical pre-development evidence.

## Shared Planner evidence (#43)

Memorability and multi-threading: `frontend/src/features/planner/pages/PlannerPage.jsx` groups Timetable, Assignments, Notes and files, Quiz reminders and Activity in the same URL-backed navigation. Old tool URLs still reach the matching section. Switching tools keeps typed drafts, selected files and edit state within the current Planner visit, and a pending save can finish while another tool remains usable. Hidden fetch/modal effects are cleaned up and re-established on return; account changes reset the tool tree. Shared fields, buttons, dialogs, loading/empty/error states and services are reused rather than replaced. Keyboard users use native navigation links and the existing skip link.

## Course-aware study slots (#44)

Substitutivity and task migratability: Timetable now shows enrolled-course choices as well as an explicit Other/custom-subject path, through `frontend/src/features/planner/components/SubjectForm.jsx` and `EnrolledCourseField.jsx`. `lib/studySlots.js` within that feature calculates the Monday–Sunday/time order, so the learner does not sort rows manually. Existing custom subjects remain editable, Saturday/Sunday are supported, and Cancel restores the saved record. Empty, loading, storage/course-error and unavailable-course feedback support recovery; the existing backend subject field stores the title.

## Assignment deadline evidence (#45)

Observability and task conformance: `frontend/src/features/planner/components/AssignmentForm.jsx` offers an optional enrolled course while retaining the existing backend field via a visible `Course: Assignment` prefix. `AssignmentsTable.jsx` and `lib/assignments.js` sort saved deadlines and pair distinct icons with Overdue, Due today, Upcoming and Deadline unavailable text. Minute/focus updates keep the state current without a reload, and editing/cancelling preserves saved data. Existing custom names remain intact; validation prevents a course prefix from making an empty assignment valid. See [the current Planner evidence](planner-course-links.md) for screenshots, choices and exact checks.

## Automatic Activity (#48)

Task migratability and satisfaction: the lesson player records local study days on opening/completion through `frontend/src/lib/learningStore.js`. Activity reuses the planner card layout for a seven-day strip, streak, real last lesson and per-course unique study-day totals; planned slots remain separate from actual engagement. It does not verify viewing or learning outcomes. Failed storage reads/writes and missing courses retain recovery paths. The former manual attendance screenshot is historical; current captures are [Activity 360px](screenshots/learning-planner/activity-360.png) and [Activity 1280px](screenshots/learning-planner/activity-1280.png), made with isolated test data.

## Upload alternatives and reminder wording (#46)

Intuitiveness and substitutivity: Notes and files offers a real drop target, a native labelled file field that works by mouse and keyboard. Selected/saved filename/type are explicit; real byte progress is separate from server-saving feedback, and errors retain the selected file for retry. Quiz reminders is labelled separately from the course assessment without changing existing URLs. See [files at 360px](screenshots/learning-planner/files-360.png) and [1280px](screenshots/learning-planner/files-1280.png). Captures use isolated fixture data, not participant observations.

## My Learning summary (#21)

Observability and satisfaction: the three summary cards derive courses with unmet requirements, completed valid lessons and saved earned certificates from the same records rendered below. Quiz passed and Certificate ready use icon/text badges; earned dates remain visible if current requirements change. Missing course outlines have an explicit partial-totals note and recovery, rather than invented zero progress. See [My Learning 360px](screenshots/learning-planner/my-learning-360.png) and [1280px](screenshots/learning-planner/my-learning-1280.png), captured with isolated test records.

## Delayed delete recovery (#36)

Recoverability and generalizability: the same confirmed deletion/Undo pattern applies to timetable slots, assignments, quiz reminders and files. The item disappears immediately, one named toast offers five seconds to Undo, and only expiry sends DELETE. Failed requests restore the record. A shared app-level queue survives tool/route navigation, filters stale list responses and cancels unsent work on account change; keyboard Undo restores focus to the row when visible or the main region otherwise. Recommendations retain the original immediate confirmation pattern. See [Undo at 360px](screenshots/learning-planner/undo-360.png) and [1280px](screenshots/learning-planner/undo-1280.png), captured with isolated records.

The combined scope, explicit counting/Undo choices and exact review steps for these four issues are in [learning-planner-recovery.md](learning-planner-recovery.md). Earlier screenshots/notes retain their historical meaning; the new captures supersede manual attendance and immediate deletion for the four Planner lists.

Role choice (#49): Customizability and dialogue initiative are shown on /role and the account menu. Selection is optional and reversible; no forced popup. See docs/remaining-issues.md for exact checks.

Teacher course drafts (#50): Errors and familiarity use labelled standard fields, inline link/duration validation, focus on the first error, a real outline preview and confirmed lesson removal. See docs/remaining-issues.md.

Publishing (#51): Task conformance and synthesizability are visible in validated preview -> Publish -> immediate own-course/catalogue update, with retryable failures retaining the draft.

Text size (#41): Customizability is shown by the footer's persisted A−/A/A+ group, blocked-storage feedback and system reduced-motion support.

Clerk/footer (#42): Consistency and memorability use the same primary/surface/field tokens in account UI and auth pages, with matching navbar/footer wording and destinations.

Reminders (#47): Dialogue initiative and customizability use explicit Turn on/off controls, scoped saved preferences, permission recovery and visible open-app delivery limits.

Guide/help (#52): Learnability and intuitiveness use three short steps, labelled Back/Next/Skip controls, account-menu reopening and concrete field hints; About describes the working flow.

Leave course (#22): Recoverability and dialogue initiative use a named card disclosure, explicit confirmation and the same five-second Undo toast. Progress remains saved until expiry; storage failure retains it.

Player shortcuts (#27): Efficiency and customizability use N/P/C accelerators, a visible Shortcuts explanation and a saved off switch; typing, controls, dialogs and video keyboard use are preserved.

Final check (#56): all 39 rows were checked against current source and observed fixture screens. Task conformance/consistency evidence and scope are recorded in [final-review.md](final-review.md), with new [audit results](screenshots/final-review/audit-summary.json). No participant research or production-service success is inferred from fixtures.

## Fixed-role and authored-quiz follow-up

- Error prevention: first sign-in requires an explicit role selection and a second confirmation stating that it is permanent. Existing roles cannot be overwritten by the application. Separate route guards explain unavailable pages and offer a dashboard return.
- Recognition and feedback: course creation has labelled Details, Lessons, Quiz and Preview steps. Inline quiz errors retain entries; removing a question requires confirmation, and leaving an unpublished draft warns. Quiz previews identify the correct answer in text as well as an icon.
- Consistency and recovery: the existing shared fields, radios, dialog, toast, retry and quiz result components remain in use. Courses without an authored quiz show Quiz unavailable; obsolete local progress stays stored without broken course rows.
- Verification: see [scope and limitations](one-role-teacher-quizzes.md). These are implementation and automated-check notes, not participant testing results.
