# HCI principles applied

| Issue | Principle | Implementation | How to observe |
| --- | --- | --- | --- |
| #1 | Learnability | Root `README.md`, `frontend/.env.example`, `backend/.env.example` | Follow the two-terminal setup, identify each environment variable, and use the route list to find the current screens. |
| #2 | Consistency | `frontend/src/config.js` and the existing API callers | Set `VITE_API_URL` once; course, planner, reminder, recommendation, and file requests all use the same backend origin with their existing paths and payloads. |
| #3 | Task conformance; error prevention and recovery | `pages/SigninPage.jsx`, `pages/SignupPage.jsx`, `App.jsx`, `components/navbar.jsx`, `lib/authRedirect.js` (under `frontend/src/`) | Start sign-in from a course, switch to sign-up, finish Clerk validation/verification, and return to that course. Nested auth steps stay on the auth screen; loading text and Back to home provide feedback and an exit. Return URLs are restricted to app pages. |
| #4 | Recoverability; predictability | `components/ProtectedRouteComp.jsx`, `pages/SigninPage.jsx`, `pages/RecommendationsPage.jsx`, `App.jsx` (under `frontend/src/`) | Open any of the six user pages while signed out: sign-in explains why it is required and returns to the requested URL afterward. During session loading, show a status and Back to home instead of redirecting prematurely. Public pages remain available. |
