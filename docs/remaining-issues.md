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
