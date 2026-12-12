# HCI principles applied

Issue #5: Familiarity and satisfaction — course cards and details show Free without invented ratings, urgency, instructor claims or testimonials. Existing course layout remains recognizable; unavailable enrolment is explained. See `features/courses/components/` and `features/home/pages/HomePage.jsx` under `frontend/src/`.

| Issue | Principle | Implementation | How to observe |
| --- | --- | --- | --- |
| #6 | Task conformance; familiarity | `frontend/src/data/courses.js` | Six coding subjects each have two named chapters with three distinct YouTube lessons, durations and outcomes. LearnEase Team curates the paths; each video credits its creator. Links were checked against YouTube oEmbed on 12 December 2026. |
| #1 | Learnability | Root `README.md`, `frontend/.env.example`, `backend/.env.example` | Follow the two-terminal setup, identify each environment variable, and use the route list to find the current screens. |
| #2 | Consistency | `frontend/src/config.js` and the existing API callers | Set `VITE_API_URL` once; course, planner, reminder, recommendation, and file requests all use the same backend origin with their existing paths and payloads. |
| #3 | Task conformance; error prevention and recovery | `features/auth/pages/SignInPage.jsx`, `features/auth/pages/SignUpPage.jsx`, `app/App.jsx`, `components/layout/Navbar.jsx`, `lib/authRedirect.js` (under `frontend/src/`) | Start sign-in from a course, switch to sign-up, finish Clerk validation/verification, and return to that course. Nested auth steps stay on the auth screen; loading text and Back to home provide feedback and an exit. Return URLs are restricted to app pages. |
| #4 | Recoverability; predictability | `components/layout/ProtectedRoute.jsx`, `features/auth/pages/SignInPage.jsx`, `features/recommendations/pages/RecommendationsPage.jsx`, `app/App.jsx` (under `frontend/src/`) | Open any of the six user pages while signed out: sign-in explains why it is required and returns to the requested URL afterward. During session loading, show a status and Back to home instead of redirecting prematurely. Public pages remain available. |
