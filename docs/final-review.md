# Final review and demo check (#56)

Review completed across the app using isolated Edge browser automation, source review and the automated suites. This is engineering verification, not a participant study or a claim that a human tested the app. The blank usability-study kit remains blank.

## Results and boundaries

- Frontend lint/build and tests were run after every issue, before its commit/push. Counts: #49 58; #50 60; #51 60; #41 61; #42 61; #47 63; #52 63; #22 65; #27 66. All passed. Backend changed only for #51; its 10 tests pass, including real Express route/controller/service integration with isolated database/cloud storage.
- Full student flow: browse → enrol → player → completion/resume → quiz validation/results → eligible certificate → Leave course/Undo. Teacher flow: role save/failure → guarded workspace → inline validation → add/reorder/remove cancellation → preview → failed publish/retry → saved course/catalogue → detail/enrol/player. Draft leave warnings were exercised.
- Planner: actual form saves for study slots, assignments and quiz reminders; actual XMLHttpRequest upload with fixture response; file delete/Undo; automatic Activity without attendance requests. Reminders requested permission only after the button, delivered once at the simulated deadline, deduplicated and turned off. These notifications were a browser fixture, not OS notifications.
- Backend unavailable: six built-in courses, enrolled player, quiz and certificate remain usable after the frontend/auth load. Planner load failures offer Retry; failed saves retain fields. Publishing/files/Planner still need the backend; they report failure rather than claim offline success. Clerk and YouTube are separate online services; this app is not an offline-installed PWA.
- 17 screens × 2 widths (360px and 1280px), with A+ text and system reduced motion: zero axe WCAG A/AA/best-practice findings and no document horizontal overflow. Includes Home, Courses, course detail, My Learning, player, quiz, earned certificate, five Planner tools, recommendations, role, teacher, About and not-found. See [audit data](screenshots/final-review/audit-summary.json). This does not establish full WCAG conformance.
- Live signed-out Clerk sign-in/sign-up widgets loaded at 360px without page errors or overflow; [load results](screenshots/final-review/live-clerk-load.json). No live account creation, email verification, sign-in, authenticated role update or account menu was tested. Authenticated browser work used an explicit Clerk fixture.
- Additional automated checks cover guide completion/reopening and mobile focus, student navigation, denied notification permission/persisted opt-in, typing/dialog shortcut guards, real five-second unenrol expiry, reload cancellation, blocked-write recovery, smaller-size 44px targets and signed-out return URLs.
- No production database/cloud writes or real emails were made. Live YouTube playback, Cloudinary upload, authenticated Clerk flows, actual OS alerts, a physical phone and assistive technology need a deployment smoke check. No human study, SUS score or satisfaction/performance measurement is claimed.

## Fixes found in this review

1. Home incorrectly said certificates were still planned; it now describes the implemented requirements.
2. Teacher preview hid a failed image without explanation; it now offers a plain correction message.
3. Course Leave now has an explicit accessible name including the course.
4. A guide launched from the mobile account menu lost its original focus target when the menu closed. Shared dialog cleanup returns to the main region if the trigger no longer exists or focus had fallen to the body.
5. Small text keeps regular controls at 44px without stretching native radio/checkbox visuals (their labels remain usable targets).
6. Planner is now lazy-loaded through the existing route boundary, avoiding unnecessary startup table/form code. Existing paths/redirects/feedback are preserved.
7. Updated the HCI map's stale manual-attendance, permanent-delete and future-feature wording; the older labelled screenshots remain historical evidence. Removed an extra CSS trailing blank line.

## Every principle row

All 39 rows in [the HCI map](hci-principles-map.md) were checked against the current source and observed screens; files and screenshot links were checked for existence. The checks demonstrate implementation, not measured usability outcomes.

| Group | Rows checked | Evidence/action |
| --- | --- | --- |
| Usability and interaction | Learnability, efficiency, memorability, errors, satisfaction, predictability, synthesizability, familiarity, generalizability, consistency, dialogue initiative, multi-threading, task migratability, substitutivity, customizability, observability, recoverability, responsiveness, task conformance | Home/guide, persistent navigation, invalid teacher/quiz fields, named confirmation/Undo, preview/publish/catalogue, native options, shared forms, retained drafts, progress/activity calculations, external video link, saved text/role/shortcuts, breadcrumbs, failed requests/retained entries, complete learning/certificate flow. Satisfaction remains a design intention. |
| Shneiderman | All eight rules | Shared controls; responsive keyboard UI; completion feedback; quiz closure; missing-answer prevention; completion/delete/course Undo; modal cancel/focus; on-screen syllabus and requirements. |
| Norman | All seven principles | Visible radio options; three-step guide/learning path; explicit certificate requirements; Previous/Next mapping; validated limits; field recovery; native link/disclosure/modal conventions. |
| Gulfs and visual design | Execution, evaluation, Fitts, grouping, alignment | Continue targets; scored answer review; 44px targets; grouped forms/lists; aligned responsive course/card grids. No measured movement-time claim. |

## Short demo script (about 6 minutes)

1. Home: show Browse courses, the three steps and signed-in guide. Skip it and reopen it from the account menu. Show A+ in the footer.
2. Courses: search Java, open its outline and enrol. My Learning shows saved progress and totals. Explain that progress belongs to this browser/account.
3. Player: open a lesson, expand chapters, Mark complete; show N/P/C and the off switch in Shortcuts. Use Previous/Next and Continue. Explain that videos are YouTube links, and completion is learner-controlled.
4. Quiz: submit an unanswered quiz to show correction; answer and submit, then show score, explanations, retry and saved best. Use prepared test progress only if clearly labelled as demonstration data; do not claim the full course was watched during the demo.
5. Certificate: show unmet requirements, then an eligible named certificate with a stable earned date. Print preview → Save as PDF if desired; cancel the dialog to return.
6. Planner: show the five tools, add a study slot/deadline, switch tools with a draft intact, select/upload a supported file, delete then Undo, and open Activity. Show the explicit reminder switch and its open-app limit.
7. Teacher: account menu → Your role → Teacher → Teach. Fill a short course, reject an invalid lesson link, preview and publish. Show it in Courses. Use a test database/account for this live write.
8. Recovery: temporarily stop the API or use DevTools request blocking, refresh Courses (built-ins remain), then Planner (safe error/Retry and retained fields). Restore the connection. State the authentication/backend prototype boundaries candidly.

## Likely viva questions

| Question | Short answer |
| --- | --- |
| Why this structure? | Feature UI lives with its feature; services own requests; shared controls/hooks keep feedback and behavior consistent. Backend routes/controllers/services/models have separate jobs. |
| Which HCI principles can you demonstrate? | Recognition through the syllabus/options; feedback through progress and save results; error prevention through validation/confirmation; recovery through Undo/Retry; user control through Skip, Back and opt-in reminders. |
| Is the teacher role secure? | No. It is a user-changeable Clerk unsafeMetadata preference for this prototype. Server authorization would require trusted role/identity verification; the current createdBy is attribution. |
| What works with the backend off? | Built-in catalogue and browser learning/quiz/certificate data after auth/frontend load. Server-backed Planner/files/publishing report errors and retain entries; they do not save offline. |
| Where is progress saved? | Per-account localStorage in this browser, with checked writes and a backup before repairing damaged entries. It does not sync to another device. |
| How are certificates earned? | All valid course lessons complete plus a saved quiz best of at least 60%. First issuance keeps its date and stable opaque id. It is a prototype completion certificate, not an accredited credential. |
| What if a video cannot play? | Retry or use the external YouTube link. The app validates link shape but cannot guarantee availability or confirm viewing. |
| Why a five-second Undo? | It allows quick recovery without an immediate destructive write. The shared queue handles separate items, account changes, failure and stale list data. Reload before expiry cancels unsent removal. |
| Do reminders work with the app closed? | No. They run only while the page is open and may be delayed by browser/OS sleep. Permission is requested only by the user's button. |
| How was usability tested? | Automated browser/unit/API checks are recorded. A five-person study kit is prepared, but no participant study or SUS results have been collected. |

## Redeploy exactly these two services

1. **Backend on Render** from this PR's merged main: adds validated POST /courses and createdBy persistence. Existing GET and Planner/upload endpoints remain unchanged. Reuse existing MongoDB and Cloudinary settings. No schema migration, seed, new environment variable, package install change or destructive database operation is needed.
2. **Frontend hosting**: build frontend/ and deploy dist/. Uses the existing VITE_API_URL and VITE_CLERK_PUBLISHABLE_KEY. Preserve SPA fallback to index.html for /teacher, /role and all existing deep links. No Clerk dashboard change or separate worker/function is introduced.

Deploy backend first, then frontend. This PR itself does not merge or deploy either service. After redeploy, use a disposable account/course/file to verify live role persistence, publish → catalogue → refresh, enrol → lesson → quiz → certificate, Planner CRUD/upload/Undo and one actual OS reminder. Verify sign-in/sign-up return URLs and a physical phone; record those results separately.
Production preview also passed: ten public/protected deep links at both widths with live signed-out Clerk, no page errors or overflow; [results](screenshots/final-review/production-smoke.json). Protected teacher/role/Planner routes returned to sign-in. The final entry chunk is about 417 kB after lazy-loading Planner; the prior 500 kB build warning is resolved. Final frontend lint/build and 66 tests pass; backend 10 tests pass. All 39 HCI rows and 59 local document/evidence links checked successfully.
