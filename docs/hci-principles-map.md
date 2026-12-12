# HCI principles applied

| Issue | Principle | Implementation | How to observe |
| --- | --- | --- | --- |
| #1 | Learnability | Root `README.md`, `frontend/.env.example`, `backend/.env.example` | Follow the two-terminal setup, identify each environment variable, and use the route list to find the current screens. |
| #2 | Consistency | `frontend/src/config.js` and the existing API callers | Set `VITE_API_URL` once; course, planner, reminder, recommendation, and file requests all use the same backend origin with their existing paths and payloads. |
