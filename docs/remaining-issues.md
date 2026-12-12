# Remaining issue delivery

This batch starts from `origin/main` at `9e3a738`, including PR #70's extra file-control and wording fix. Issues are handled in the requested order, one commit each. No human usability study is claimed.

## #49 — Role choice

The optional `/role` screen saves `student` or `teacher` in Clerk `unsafeMetadata.role`, preserving other metadata. Unknown/unset roles retain learning access and do not show Teach. Account menu → Your role allows a later change. The teacher route checks the preference and offers recovery. This is **not secure authorization**: users can change unsafe metadata themselves; existing backend endpoints are not protected by it.

How to test: sign in; open the account menu → Your role; choose Student and save. Verify Teach is absent on desktop/mobile and `/teach` offers Choose role. Choose Teacher and save; verify Teach appears and opens. Refresh to check persistence; switch back. Simulate a failed Clerk update and check the error and retained selection. Signed-out `/role` and `/teach` must return after sign-in. No forced modal or redirect interrupts browsing.

## #50 — Course form

`/teacher` is the requested teacher destination; the earlier `/teach` link redirects. The list reuses the shared loader/cards. The draft uses existing course fields, plain-text descriptions, 1–50 lessons, valid HTTPS YouTube links and positive durations (up to one day per lesson). Consecutive matching chapter names group without changing lesson order. Preview is separate from saving; no backend write is part of this issue. Removing a lesson confirms first. Leaving warns about unsaved entries. Image URLs are checked for HTTPS syntax; external image availability/rights cannot be guaranteed, and shared course cards have an image fallback.

How to test: select Teacher, open Teach. Preview an empty draft and check focused inline errors. Fill the title, description, category, level and HTTPS image. Add two lessons with chapter names, YouTube watch/short links and durations; move them both ways; cancel then confirm removal. Reject missing/invalid links, zero/negative durations and zero lessons. Preview the resulting chapter order, return to editing and check entries remain. Try leaving a dirty draft, then choose Keep editing. At 360px, all fields and controls should remain within the page.

Validation so far: #49 lint/build and 58 frontend tests passed; #50 lint/build and 60 frontend tests passed. No backend changes. Closes #49. Closes #50.
