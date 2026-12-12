# LearnEase UI redesign (#72)

Base: `d708026` from latest main, including the reminder refresh and pending Leave/reenrol fixes. The pushed `pre-redesign` tag preserves that state. No backend changes. Existing routes, payloads and browser keys remain the source of behavior.

## Delivery

1. Theme, shell and dashboards — implemented. Mantine core/hooks **9.9.1**, pinned to the latest verified React 19.2-compatible registry release. CSS order is Tailwind theme/base → Mantine layer → app components → utilities. One theme owns palette/type/spacing/radius and supplies CSS variables/Clerk appearance. AppShell supplies the desktop sidebar, a focus-trapped mobile drawer and a slim title bar. Public visitors retain a simple header/landing. The student dashboard derives resume/progress, deadlines, today's slots and streak; the teacher dashboard lists only their real published records and can switch to the student view. No invented enrolment numbers/statistics.
2. Courses and learning — implemented. Course rows replace image-card grids; course details group the outline and a single next-step panel (above details on mobile). My Learning uses progress rows and course menus; player uses a video workspace and persistent chapter outline; quizzes use native labelled radio options and divider-based answer reviews; certificate screen and one-page landscape printing are rebuilt.
3. Planner — implemented. Timetable, assignments and reminders use one shared table/row-action pattern and focused editor drawers. File selection/drop is one controlled Mantine field with real transfer/save progress and a saved-file table. Activity is a seven-day strip, recent lesson and course study-day table. The sidebar selects the existing URL-backed panels; the duplicate tool tab strip is removed. Hidden panels and mounted editors keep drafts during tool switching.
4. Teach, auth, help and remaining pages — implemented. Teacher course lists reuse the dashboard table; creation is a three-step Details/Lessons/Preview workspace with per-step validation, lesson menus and the existing publish service/leave guard. Role is a labelled choice setting; sign-in/up use a coordinated public layout and flat, branded Clerk widgets. Study tips are divider-based entries with one shared tip dialog. About, guide, not-found, route loading/errors and Undo notices use the new primitives. All help points to the sidebar/mobile Navigation, not the removed navbar/footer/account-menu controls.
5. Remove unused UI/styles and final review — pending.

The foundation also moves shared fields/buttons/dialog/feedback primitives to Mantine and applies semantic light colors to the remaining screens so intermediate commits remain usable. Each subsequent step rebuilds the actual page hierarchy, lists and actions; this is not the completed redesign yet.

## Checks so far

Step 1: frontend lint/build passed; 67 frontend tests and 10 backend tests passed. Isolated Edge checks at 360px/1280px passed for the dashboard, mobile drawer/Escape, runtime errors and document overflow. Backend/cloud/authenticated Clerk are fixtures in these browser checks. Final per-page captures and exact test steps will be added as screens are rebuilt.

## Decisions

- Teacher role remains a user-changeable interface preference, preserving the prototype's existing auth boundary.
- A teacher's Student view uses `/?view=student`; it does not alter their saved role or learning.
- The existing Planner URLs/query tabs remain canonical so deep links and preserved drafts keep working.
- React Toastify remains the single toast system; Mantine supplies controls/dialogs, not a second notification system.
- Mantine style-layer reference: https://mantine.dev/styles/mantine-styles/ . AppShell reference: https://mantine.dev/core/app-shell/ .

Closes #72.

Step 2: lint/build and 67 frontend tests passed. Browser checks exercised filtering, enrolment, completion, C shortcut/help, a fully graded quiz/results, issuance and every learning route at both widths. Print produced one landscape PDF page with no sidebar/header. Mobile layout checks wait for responsive offsets to settle. No production writes.

Step 3: lint/build and 67 frontend tests passed. Isolated browser checks saved all three forms, switched tools with a retained closed-editor draft, uploaded through actual XMLHttpRequest, confirmed/deleted/undid a file, and checked all five tools at both widths. Drawer close controls have explicit accessible labels. Existing main's reminder refresh and reenrol/Undo fixes remain intact.

Step 4: lint/build and 67 frontend tests passed. Isolated browser checks exercised role saving, teacher/student view switching, draft validation/reordering/removal cancellation, unsaved navigation and publish failure/retry/success, then the remaining pages at both widths. Separate live signed-out Clerk sign-in/sign-up load/layout checks passed at both widths without account writes. Provider controls show text labels; default app-name wording, button gradients and card shadows are overridden through the shared appearance, while Clerk's development notice is retained.
