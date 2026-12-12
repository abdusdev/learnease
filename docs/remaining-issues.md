# Remaining issue delivery

This batch starts from `origin/main` at `9e3a738`, including PR #70's extra file-control and wording fix. Issues are handled in the requested order, one commit each. No human usability study is claimed.

## #49 — Role choice

The optional `/role` screen saves `student` or `teacher` in Clerk `unsafeMetadata.role`, preserving other metadata. Unknown/unset roles retain learning access and do not show Teach. Account menu → Your role allows a later change. The teacher route checks the preference and offers recovery. This is **not secure authorization**: users can change unsafe metadata themselves; existing backend endpoints are not protected by it.

How to test: sign in; open the account menu → Your role; choose Student and save. Verify Teach is absent on desktop/mobile and `/teach` offers Choose role. Choose Teacher and save; verify Teach appears and opens. Refresh to check persistence; switch back. Simulate a failed Clerk update and check the error and retained selection. Signed-out `/role` and `/teach` must return after sign-in. No forced modal or redirect interrupts browsing.

## #50 — Course form

`/teacher` is the requested teacher destination; the earlier `/teach` link redirects. The list reuses the shared loader/cards. The draft uses existing course fields, plain-text descriptions, 1–50 lessons, valid HTTPS YouTube links and positive durations (up to one day per lesson). Consecutive matching chapter names group without changing lesson order. Preview is separate from saving; no backend write is part of this issue. Removing a lesson confirms first. Leaving warns about unsaved entries. Image URLs are checked for HTTPS syntax; external image availability/rights cannot be guaranteed, and shared course cards have an image fallback.

How to test: select Teacher, open Teach. Preview an empty draft and check focused inline errors. Fill the title, description, category, level and HTTPS image. Add two lessons with chapter names, YouTube watch/short links and durations; move them both ways; cancel then confirm removal. Reject missing/invalid links, zero/negative durations and zero lessons. Preview the resulting chapter order, return to editing and check entries remain. Try leaving a dirty draft, then choose Keep editing. At 360px, all fields and controls should remain within the page.

Validation so far: #49 lint/build and 58 frontend tests passed; #50 lint/build and 60 frontend tests passed. No backend changes. Closes #49. Closes #50.

## #51 — Publish to backend

POST /courses validates/whitelists authored fields and 1–50 valid lessons, stores createdBy, and returns the saved record with status 201. Existing GET URLs/payloads are unchanged. The shared service inserts the returned course into the catalogue immediately. Publish is guarded against duplicate clicks; failures keep the draft/preview. No silent local-only fallback: a failure is shown truthfully and can be retried. Teacher preferences and createdBy remain prototype attribution, not verified server authorization, matching the existing app's auth boundary. No new environment variables, migration or dependencies.

**Redeploy backend on Render for POST /courses, then redeploy frontend.** Existing MongoDB configuration is reused. Production deployment is not performed by this PR.

How to test: set Teacher; fill and preview a valid course; Publish once. Check it appears in Your courses and Courses, refresh and open its detail/player. Switch to a student and enrol in it. Stop/fail the API during Publish; verify the preview is retained and no success is shown. POST malformed fields/invalid lessons and check 400 {message}; simulate database failure and check safe 500 {message}, with the original logged only on the server. Existing GET /courses and /courses/:id must continue working. Closes #51.

#51 validation: frontend lint/build passed, 60 frontend tests and 10 backend tests passed (isolated storage, real Express routes; no production writes).

## #41 — Text size and reduced motion

The footer has one three-choice text-size group (A−/A/A+), saved per browser and synchronized across tabs. Relative root sizes respect the browser's base size; controls keep 44px targets even at the smaller setting. Blocked storage still changes this visit and explains that it cannot save. System reduced-motion suppresses transitions/animation while allowing animation-end-driven toast cleanup. Decorative spinning is removed; loading feedback stays labelled.

How to test: use each footer choice by keyboard, refresh, open another tab and check the size persists/syncs. Block localStorage writes and check the visit-only message. At 360px and 1280px choose A+ and inspect navigation, forms and cards. Enable the system reduced-motion preference and check skeletons, buttons and toast transitions do not animate. Closes #41.

#41 validation: frontend lint/build and 61 frontend tests passed. Backend unchanged since the passing #51 suite.

## #42 — Shared Clerk/footer appearance

One ClerkProvider appearance uses existing CSS tokens for sign-in, sign-up, account menus and modals. Auth pages keep their Clerk routes/return URLs and responsive width. Footer wording/colors use shared styles and links only to navbar destinations, with Teach visible only to the teacher preference. No spelling variants of Testimonials remain in rendered source; historical docs/route names are preserved. Reference: Clerk appearance variables documentation https://clerk.com/docs/react/guides/customizing-clerk/appearance-prop/variables (the installed v5 SDK supports the compatibility color variable names).

How to test: compare sign-in/sign-up forms and account menu; check blue primary buttons, dark surfaces, readable labels/errors and visible focus. Follow the sign-up/sign-in switch and verify the original return destination. Check footer destinations match the navbar for student, teacher and signed-out states. Test 360px/A+ without horizontal scrolling. Closes #42.

#42 validation: frontend lint/build and 61 frontend tests passed. Backend unchanged.

## #47 — Opt-in study reminders

The existing Notification component is now one account-scoped scheduler outside route/hidden-tool boundaries. Timetable contains the sole on/off control. Permission is requested only by Turn on reminders; no request on page load. Settings are per user/browser; blocked saves explain visit-only behavior. Unsupported/denied permission has recovery text. Reminders cover all valid weekly study slots ten minutes before start, update after timetable changes, respect pending Undo deletes and refresh on focus/every minute. Late wakeups notify only while the slot is still upcoming; past slots roll to next week. A bounded sent ledger avoids repeats on refresh and normally across tabs (simultaneous-tab delivery remains best effort). Revoked permission/constructor failure falls back to the existing in-app toast. There is no service worker, email or closed-app delivery. Browser/OS throttling can delay alerts. Reference: https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API/Using_the_Notifications_API.

How to test: open Timetable and confirm no browser permission prompt. Press Turn on reminders; accept; create a slot 11 minutes from the current local time and keep the app open. Navigate to another page; verify one alert at ten minutes before start. Two slots at the same time each alert once. Edit/delete the slot before its reminder and verify stale alerts are absent; Undo keeps the slot eligible. Turn reminders off and check no alert occurs. Refresh to verify the setting and no duplicate alert. Test denied/unsupported permission, blocked storage, failed slot load with Retry and account switching. Browser automation uses an isolated notification fixture, not claimed OS notification delivery. Closes #47.

#47 validation: frontend lint/build and 63 frontend tests passed. Backend unchanged.

## #52 — First-time guide and help

The shared dialog shows a three-step guide once per signed-in user/browser on Home. A first-time deep link is left uninterrupted; the guide waits for Home. Skip/Escape dismisses, Back/Next navigates, Done closes, and the account menu reopens it anywhere. Being shown is saved immediately, so refresh does not force it again. Blocked storage gives a visit-only note. About now explains the actual learning/planning/teacher flow and browser-local progress instead of unsupported study/research claims. Complex lesson fields have short examples/hints; existing planner date/course hints are retained.

How to test: use a fresh browser account on Home; complete all three steps using keyboard and Back. Reload and check the guide stays closed. Reopen Quick guide from the account menu and use Skip/Escape; verify focus returns. Start from a lesson deep link with a fresh guide key and verify it waits for Home. Switch accounts; each gets its own guide. Block storage and check the note. Read About and follow Browse courses. Closes #52.

#52 validation: frontend lint/build and 63 frontend tests passed. Backend unchanged.

## #22 — Leave course with Undo

Each My Learning card has one native Course options disclosure with Leave course outside the card link (no nested buttons/links). Confirmation explains exactly what is removed and what stays. Reuses the existing account-scoped deletion queue and five-second toast. Learning hooks hide the pending enrolment immediately, including totals/eligibility; the full saved record is untouched until expiry. Undo restores the exact score, resume lesson, activity, enrolment and certificate dates. Storage failures restore visibility without losing the saved record. Reload/account change before expiry cancels unsent removal. After expiry, re-enrolling starts fresh. Pending removals on other tabs are not broadcast until the actual saved removal; ordinary saved-state updates still synchronize. Unavailable course cards can also be left. Planner records/files are untouched.

How to test: enrol, complete a lesson and save a quiz score; note dates/progress. Open Course options → Leave course; cancel, then confirm. Check the card and totals update; press Undo within five seconds and check every value is unchanged. Repeat and let five seconds expire; refresh, re-enrol and check a fresh record. Leave two different courses and undo only one. Navigate during the window and undo from the toast. Reload/switch account before expiry and verify cancellation. Block storage writes at expiry and verify the failure/retained record. Closes #22.

#22 validation: frontend lint/build and 65 frontend tests passed. Backend unchanged.

## #27 — Player shortcuts

The player alone supports N next, P previous and C mark complete. It uses existing lesson navigation and the exact completion button handler, including safe failure feedback. C is deliberately idempotent; it never unmarks a completed lesson. Keys are ignored while typing, focusing controls, composing, holding modifiers, repeating a key, or while a menu/dialog is open. Browser/YouTube shortcuts inside the cross-origin video are untouched. Shortcuts help lists the keys and a per-user/browser saved enable checkbox, allowing single-character shortcuts to be turned off. First/last boundaries match the existing buttons; N never invents a quiz transition.

How to test: enrol and open the first lesson, focus the main content outside controls. P does nothing; N opens the next lesson; P returns; C marks it complete and C again does not undo it. Check My Learning progress. Open Shortcuts, read the keys, turn them off and check no action, refresh and verify the choice. Re-enable. Verify typing in an input/content-editable area, focusing buttons, holding Ctrl/Alt/Shift, opening help/other dialogs and holding a key do not act. At the last lesson N does nothing; Take the quiz still works. Shortcuts are absent on other pages. Closes #27.

#27 validation: frontend lint/build and 66 frontend tests passed. Backend unchanged.

## #56 — Final review and demo check

Whole-app review, discovered fixes, all 39 principle checks, an honest demo script/viva answers and exact deployment order are in [docs/final-review.md](https://github.com/abdusdev/learnease/blob/issue-49-remaining-demo-work/docs/final-review.md). Seventeen screens passed isolated axe/overflow checks at both 360px and 1280px using A+ and reduced motion. Full student/teacher/Planner flows and backend-off recovery passed with labelled fixtures. Live signed-out Clerk forms loaded without errors; authenticated Clerk, live Cloudinary/YouTube/OS notifications and a physical phone remain deployment smoke checks. No human study or SUS result is claimed.

Review fixes: current Home certificate wording; explicit failed image preview; named Leave action; main-region focus fallback when a modal trigger disappeared with the mobile menu; small-size targets without stretched native radio/checkbox visuals; lazy Planner through existing route feedback; current HCI-map wording. No visual redesign.

How to test: follow the eight-step demo and post-deploy smoke checklist in docs/final-review.md. Repeat role → course preview/publish → catalogue; enrol → lesson → quiz → certificate; five Planner tools and delete/Undo; guide reopen; text sizes; permission denial/on/off; keyboard shortcuts/typing; backend-off Retry/retained forms. Run npm run lint, npm run build and node --test in frontend; node --test in backend. Closes #56.

## Delivery status

- [x] #49 Role choice
- [x] #50 Teacher course form and preview
- [x] #51 Backend publish and catalogue update
- [x] #41 Text size/reduced motion
- [x] #42 Shared Clerk/footer theme
- [x] #47 Opt-in running reminders
- [x] #52 First-time guide/help
- [x] #22 Leave course/Undo
- [x] #27 Player shortcuts
- [x] #56 Whole-app review, fixes and demo/viva notes

No issues are omitted. Each issue has its own owner-authored commit, in the requested order. No co-author/tool attribution; no merging or deployment performed.

**Deployment required: backend on Render first (POST /courses), then frontend hosting (dist).** Reuse existing environment settings and SPA fallback. No migration, new secret, dependency, Clerk dashboard setting or worker/function is required. Live service verification is explicitly pending deployment, not represented as already completed.

#56 final validation: frontend lint/build and all 66 frontend tests passed; backend all 10 tests passed. Production preview: 10 routes at 360px/1280px, real signed-out Clerk, no page errors/overflow. HCI map: 39 rows and 59 local evidence links checked. Additional guide/focus, permission, shortcut, real-timer leave/failure/reload and protected-return checks passed. Deployment smoke checks remain as listed above.
