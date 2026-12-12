# Remaining issue delivery

This batch starts from `origin/main` at `9e3a738`, including PR #70's extra file-control and wording fix. Issues are handled in the requested order, one commit each. No human usability study is claimed.

## #49 — Role choice

The optional `/role` screen saves `student` or `teacher` in Clerk `unsafeMetadata.role`, preserving other metadata. Unknown/unset roles retain learning access and do not show Teach. Account menu → Your role allows a later change. The teacher route checks the preference and offers recovery. This is **not secure authorization**: users can change unsafe metadata themselves; existing backend endpoints are not protected by it.

How to test: sign in; open the account menu → Your role; choose Student and save. Verify Teach is absent on desktop/mobile and `/teach` offers Choose role. Choose Teacher and save; verify Teach appears and opens. Refresh to check persistence; switch back. Simulate a failed Clerk update and check the error and retained selection. Signed-out `/role` and `/teach` must return after sign-in. No forced modal or redirect interrupts browsing.
