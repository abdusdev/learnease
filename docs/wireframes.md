# Low-fidelity wireframes

Issue #54 design reference, 12 December 2026. These eight sketches describe the current student flow and the Planner consolidation in this batch. They are low-fidelity layout explanations, not historical evidence that wireframes were made before implementation. Current screenshots are indexed in [screenshots-checklist.md](screenshots-checklist.md); [user-flows.md](user-flows.md) shows the decisions and recovery paths.

The shared shell has Home, Courses, My Learning, My Planner, About and account access. On mobile, a named menu replaces the horizontal navigation. Skip to content, visible keyboard focus and the same footer apply throughout. At 360px columns stack; at 1280px related panels sit side by side. Form controls and primary actions have at least 44px targets. Each screen has one main region and one page heading.

## 1. Home — reused `/`

```text
+-------------------------------------------------------+
| LearnEase       shared navigation             Account |
+-------------------------------------------------------+
| Learn to code, one lesson at a time                    |
| Short purpose statement                               |
| [ Browse courses ]   [ Sign up / Open planner ]        |
+-------------------------------------------------------+
| YOUR NEXT STEPS (signed in)                            |
| Continue course | Next deadline | Next study slot      |
+-------------------------------------------------------+
| YOUR LEARNING PATH                                    |
| 1. Choose       | 2. Study       | 3. Check progress    |
+-------------------------------------------------------+
| FEATURED COURSES: [Card] [Card] [Card] [Card]           |
| [ View all courses ]                                  |
+-------------------------------------------------------+
```

Reuse `frontend/src/features/home/pages/HomePage.jsx`, its hero/steps/upcoming components and shared course cards. Each upcoming item has a real destination. Independent loading/errors keep usable items visible; empty planner items offer Add/Plan actions. On mobile the three next-step items and cards stack.

## 2. Course catalogue — reused `/courselist`

```text
+-------------------------------------------------------+
| Courses                                               |
| Choose a free coding path                             |
| [ Search courses........ ] [ Category v ] [ Level v ]  |
| Showing N of M courses                [ Clear filters ]|
| [ Loading / server fallback explanation / Retry ]      |
+-------------------------------------------------------+
| [ Image          ] [ Image          ] [ Image        ] |
| [ Title + level  ] [ Title + level  ] [ Title + level ] |
| [ Lessons / Free ] [ Lessons / Free ] [ Lessons / Free] |
| [ Short summary  ] [ Short summary  ] [ Short summary] |
+-------------------------------------------------------+
```

Reuse `features/courses/components/CourseList.jsx` and `CourseCard.jsx` under `frontend/src/`. Search/filter state stays in the URL. No matches offers Show all courses; backend failure retains the built-in catalogue and offers Retry. At 360px filters and cards become a single column.

## 3. Course detail — reused `/course-page/:id`

```text
+-------------------------------------------------------+
| Home > Courses > Course                               |
| Course title / summary                                |
| [ Level ] [ Lesson count ] [ Approximate time ]        |
+----------------------------------+--------------------+
| WHAT YOU WILL LEARN              | Course image       |
| - Outcome                        | Free course        |
| - Outcome                        | Enrolment status   |
|                                  | [ Enrol / Continue ]|
| COURSE CHAPTERS                  | [ Take the quiz ]  |
| > Chapter / number of lessons    | [ View certificate ]|
| v Chapter                        | Included features  |
|   Lesson / duration / Done       |                    |
| ABOUT THIS COURSE                |                    |
+----------------------------------+--------------------+
```

Reuse `features/courses/components/CoursePageComponent.jsx`, `SideCard.jsx` and `SyllabusList.jsx`. Show certificate links only when eligible and quiz links only where questions exist. Signed-out enrolment returns through Clerk to this course. A failed save stays unenrolled with recovery; missing courses offer catalogue/retry. Mobile places the action card above the details.

## 4. My Learning — existing new learning screen `/my-learning`

```text
+-------------------------------------------------------+
| My Learning                                           |
| Courses and progress saved in this browser             |
+-------------------------------------------------------+
| [ Course image ] [ Course image ] [ Course image ]     |
| [ Title/level  ] [ Title/level  ] [ Title/level  ]     |
| [ ===----  40% ] [ --------  0% ] [ ======== 100%]     |
| [ 2/6 complete] [ 0/6 complete] [ 6/6 complete ]     |
| [ Continue    ] [ Continue    ] [ Take the quiz ]     |
|                                [ View certificate ]   |
+-------------------------------------------------------+
```

Reuse `features/learning/pages/MyLearningPage.jsx`, `CourseProgress.jsx` and `lib/learningNavigation.js`. Continue uses a saved valid lesson or the first unfinished one; completed built-in courses go to their quiz. Empty state offers Browse courses. Storage/course failures retain saved records and expose recovery. Cards stack on mobile; no P1 summary badges or unenrolment features are implied by this sketch.

## 5. Lesson player — existing new learning screen `/learn/:courseId/:lectureId`

```text
+-------------------------------------------------------+
| My Learning > Course > Lesson                         |
| Lesson title                                          |
+----------------------------------+--------------------+
|                                  | COURSE CHAPTERS    |
|       16:9 VIDEO (no autoplay)    | v Chapter          |
|                                  |   Current lesson   |
| [ Open on YouTube ] [ Reload ]   |   Done lesson      |
+----------------------------------+--------------------+
| YOUR PROGRESS: ====---- 2 of 6 complete                |
| [ Mark as complete / Completed - undo ]               |
| [ Previous lesson ]                 [ Next lesson ]   |
| Final lesson: [ Take the quiz ]                       |
+-------------------------------------------------------+
```

Reuse `features/learning/pages/LessonPlayerPage.jsx` and its components. Enrolment is required. Invalid/stalled embeds offer safe retry or external playback/search; lesson changes save a resume cursor without implying completion. On mobile the chapter list is a labelled collapsible panel. Completion and Done remain readable without colour.

## 6. Course quiz and results — existing new screen `/quiz/:courseId`

```text
+-------------------------------------------------------+
| My Learning > Course > Course quiz                    |
| Course quiz / 5 questions / answered count             |
| [ Missing-answer summary, if needed ]                 |
+-------------------------------------------------------+
| Question 1 (fieldset legend)                          |
| ( ) labelled option A                                 |
| ( ) labelled option B                                 |
| ... repeat for all five questions                     |
| [ Submit quiz ]                                       |
+-------------------------------------------------------+
| AFTER SUBMIT: score / Passed or Not passed yet         |
| Saved best / answer review / explanations              |
| [ Retry quiz ] [ Requirements / View certificate ]     |
| [ Back to course ] [ My Learning ]                    |
+-------------------------------------------------------+
```

Reuse `features/learning/pages/CourseQuizPage.jsx`, `QuizAttempt.jsx` and `QuizResults.jsx`. The five-question assessment is separate from Planner's `/quizzes` reminders. Missing answers focus the first problem; drafts restore within the same tab. Leaving an unfinished attempt asks Stay/Leave. Failed result saves offer retry and remain visibly unsaved. The form uses the same single-column layout on both widths.

## 7. Certificate — existing new learning screen `/certificate/:courseId`

```text
+-------------------------------------------------------+
| My Learning > Course > Certificate                    |
| Course certificate                                    |
+--------------------------+----------------------------+
| LOCKED                   | ELIGIBLE                   |
| [Lock] Requirements      | LearnEase                  |
| N lessons left           | Certificate of completion  |
| [ Finish lessons ]       | Account name / course      |
| Best score / pass mark   | Stable date / document ID  |
| [ Pass the quiz ]        | [ Print / Save as PDF ]    |
| [ Back to course ]       | [ Back ] [ My Learning ]   |
+--------------------------+----------------------------+
```

These are alternate states, not simultaneous columns in the product. Reuse `CertificatePage.jsx`, `LockedCertificate.jsx`, `CertificateReady.jsx` and `CertificateDocument.jsx` within `features/learning/`. Eligibility requires all actual lessons and a saved passing score. Issuance/save failures offer retry; a missing name opens account settings. The unlocked print view is one landscape page without navigation/buttons.

## 8. My Planner — new wrapper `/planner`, reused tools

```text
+-------------------------------------------------------+
| My Planner                                            |
| Timetable | Assignments | Files | Reminders | Activity |
+-------------------------------------------------------+
| ACTIVE TOOL HEADING                                    |
|                                                       |
| Timetable: [ Enrolled course / Other v ]               |
|            [ Other subject, when needed ]              |
|            [ Day v ] [ Time ] [ Add / Update ] [Cancel]|
|                                                       |
| Assignments: [ Optional course v ] [ Assignment name ] |
|              [ Date ] [ Time ] [ Add / Update ] [Cancel]|
|                                                       |
| [ Loading / Empty with next action / Error + Retry ]   |
| Saved rows, soonest first, with labelled status/actions|
+-------------------------------------------------------+
```

This batch (#43–#45) adds the shared wrapper and course-aware timetable/assignment entry; it reuses the five existing feature pages, fields, feedback and dialogs. Only the active tool is shown. Timetable covers seven days and sorts by day/time. Assignments keep the optional course title inside the existing assignment name and show Due today/Overdue with text and icons. Old `/timetable`, `/assignments`, `/uploads`, `/quizzes` and `/attendance` links redirect to the matching tool. The five navigation choices wrap on mobile; tables scroll within their cards. Individual saves expose pending feedback without blocking the entire planner.

## Scope and design traceability

The main student screens above are already implemented. Planner's new wrapper and course linkage are the planned additions in this PR; source locations and actual URL encoding are recorded in [module-map.md](module-map.md) as each issue is implemented. Teacher authoring is a separate proposed flow in [user-flows.md](user-flows.md), not a ninth implemented screen. These sketches introduce no route renames or backend schema changes. Personas are explicitly design assumptions in [personas-scenarios.md](personas-scenarios.md).
