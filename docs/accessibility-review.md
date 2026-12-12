# Accessibility review — issues #39 and #40

The existing blue/dark design is retained. All application pages now expose one focusable `main#main-content`. The first keyboard stop is **Skip to content**, which transfers focus past the fixed navigation to that main region. Loading and error route variants use the same target. The Files and About wrappers are main landmarks too.

Course cards use native link names, including their visible text, and configurable h2/h3 headings: catalogue cards follow its h1; Home/My Learning cards follow section h2s. Footer branding is text rather than another h1. About's feature group has a section heading. Existing course/file images have descriptive alternatives; the redundant brand image and decorative icons are hidden from assistive technology. File preview names include the file and new-tab behavior. Shared form labels, hints, inline errors and quiz fieldsets remain wired to their controls.

Shared buttons have a minimum 44 × 44 CSS pixel target. Navigation, footer and breadcrumb links, the account trigger and toast close controls meet that size too. Quiz radio controls use their entire padded, labelled option as the pointer target; the native radio still supports keyboard arrow keys. File chooser buttons have a 44px minimum height. Global focus uses two contrasting bands and supports forced colours. Status text accompanies state icons; progress includes percentages/counts rather than colour alone.

## Recorded evidence

Captured 12 December 2026 with Edge headless on the local Vite application. Lighthouse 12.8.2 **snapshot accessibility** scores are 100 for Home, Courses, Lesson and Quiz. The snapshot report displays passed/total audit counts rather than a navigation-mode gauge. [Audit summary](screenshots/accessibility/audit-summary.json) records the actual category scores and audit mode. Report screenshots:

- [Home](screenshots/accessibility/home-lighthouse.png)
- [Courses](screenshots/accessibility/courses-lighthouse.png)
- [Lesson](screenshots/accessibility/lesson-lighthouse.png)
- [Quiz](screenshots/accessibility/quiz-lighthouse.png)

Rendered-screen captures for each are beside those reports at 360px and 1280px. Automated axe WCAG A/AA/best-practice checks found no violations on Home, Courses, course detail, Lesson, Quiz, My Learning, Timetable, Assignments, Reminders, Files, Recommendations, Activity, locked Certificate and About. Skip-link focus transfer and page-width checks passed at both widths on all fourteen routes.

These local checks isolate Clerk, backend and YouTube with deterministic fixtures. Enrolments are created only in the test browser. The video frame is a labelled local placeholder; third-party video controls and live Clerk dialogs are **not** covered by these scores. Automated scores do not establish complete accessibility or replace assistive-technology and human testing.

## How to repeat

1. Follow README setup; run `npm run dev` in `frontend/`. Sign in with a test account and enrol in Java. Use `/learn/java-basics/java-basics-lesson-1` and `/quiz/java-basics` for the protected audit screens. Do not use a real student's private data for screenshots.
2. In Chromium DevTools Lighthouse, choose **Snapshot**, **Accessibility**, desktop. Audit Home, `/courselist`, the lesson and quiz. Save reports and screenshots; identify whether third-party widgets were live or isolated. Do not compare snapshot accessibility results with performance scores.
3. At 360px and 1280px, press Tab from a fresh page. Skip to content must be visible; Enter must focus main content. Continue through navigation, forms, chapter summaries, lesson links and quiz options. Use Enter/Space, radio arrows and Escape in dialogs. Verify the focus indicator remains visible and the fixed header does not cover the focused control.
4. Check active navigation underline, Current lesson/Done text, study-day markers and study-day labels, progress counts, quiz Correct/Incorrect and certificate requirements in greyscale. Status must remain understandable without colour.
5. Check field labels and invalid-input descriptions in the browser accessibility tree. Confirm icon-only menu/account/close buttons have names; images have meaningful alternatives or are decorative. Main actions and option labels must be at least 44px high, with at least 44px width for compact buttons/links.
6. Run `npm run lint`, `npm run build` and `node --test` in `frontend/`. Complete live Clerk/video and screen-reader checks separately before the demo; their results must be recorded honestly.

Final #56 review: seventeen screens at 360px and 1280px, A+ and reduced motion, passed isolated axe/overflow checks. Mobile guide focus fallback was verified after the originating menu disappeared. Live signed-out Clerk widgets loaded separately; authenticated account menus and assistive-technology testing remain outside this automated evidence. See [final-review.md](final-review.md).
