# AGENTS.md - instructions for Codex (and any coding agent)

## Project
**LearnEase** is an e-learning management web app for the CS372 Human Computer Interaction semester project.
**Deadline: Monday 14 December 2026, 3:00 pm. The app must be demo-ready by Sunday evening.**
The marks are for: working interactive prototype (4), report (3), demo/viva (3). The focus is **good interface design and HCI principles**, not complex backend work. A working application with 5-8+ meaningful screens, real buttons, forms, validation and feedback is required. Static screens alone are not accepted.

## What the app does
Teachers publish coding courses (lessons are YouTube links). Students enrol, watch lessons, mark them complete, see a progress bar, take a short quiz and receive a certificate. Study-planning tools (timetable, assignments, files, activity) support enrolled courses.

## Stack
- `frontend/`: React 19, Vite, Tailwind CSS 4, React Router 7, Clerk (auth), react-toastify, lucide-react
- `backend/`: Node + Express 5 + Mongoose (MongoDB), Cloudinary uploads. Deployed on Render.
- New learning data (enrolment, progress, quiz scores) is stored in the browser `localStorage` through `frontend/src/lib/learningStore.js`. A complete backend is not required.

## Rules
1. Work on **one issue at a time**, on a branch named `issue-<number>-short-name`. Open a PR with `Closes #<number>`. Do the issues in the order of `ISSUE_LIST.md` unless told otherwise; P0 first, then P1, then P2.
2. Keep changes inside what the issue needs. Do not refactor unrelated files or rename existing routes (add redirects instead).
3. Never commit `.env` files or secrets. Use `.env.example`.
4. Keep the existing look (Tailwind, current colour direction) unless an issue says to change it; use shared styles so pages stay consistent.
5. No new heavy dependencies. Small ones are fine if the issue needs them (for example `dompurify`).
6. Before every PR run `npm run lint` and `npm run build` in `frontend/`, and fix errors you introduced.
7. Every feature needs loading, empty and error states, input validation and user feedback.
8. Add a "How to test" comment to the issue or PR with exact steps.
9. Never use fake or copied template content (no "GreatStack", fake ratings or fake countdowns).
10. If something in an issue is unclear or conflicts with the code, make the simplest reasonable choice, say what you chose in the PR, and continue.

## HCI checklist (apply to every screen)
- **Consistency:** same buttons, headings, spacing and wording everywhere.
- **Visibility and feedback:** the user always knows where they are, what is happening (loading, saved, failed) and what to do next.
- **Error prevention and recovery:** validate inputs, confirm destructive actions, offer Undo, write error messages that say how to fix the problem.
- **Recognition over recall:** show options, labels and breadcrumbs instead of making users remember.
- **User control:** easy back, cancel, undo, and exit paths.
- **Simplicity:** at most about 6-7 items in a menu or group; clear primary action per screen.
- **Accessibility:** contrast 4.5:1 or better, never colour alone, keyboard operable, visible focus, labels and alt text, targets 44px or larger.
- **Aesthetics:** grouping, alignment, white space, limited use of colour and decoration.

## Definition of done
Acceptance criteria met, lint and build pass, works at 360px and 1280px widths, keyboard usable, states covered, and a short note added for the report if a new HCI principle was applied (also add it to `docs/hci-principles-map.md`).

## Working with the existing code
- Read docs/module-map.md before starting an issue. Extend existing modules; do not rewrite them unless the issue says so.
- Closely related issues may share one branch and pull request, listing Closes #n for each.
- Commit with the repository owner's git identity only. No co-author or tool attribution lines.

## Folder structure (from issue #57)
- Follow `docs/module-map.md` for current file locations; GitHub issues written before #57 name the original files. Extend the moved modules.
- Backend: `server.js` starts the server; `app.js` configures Express. Use `config/` for environment, database and Cloudinary setup; `routes/` for URL/controller mappings; `controllers/` for request/response handling; `services/` for business logic and database queries; `models/` for Mongoose schemas; `middleware/` for errors, uploads and validation; `utils/` for small shared helpers.
- Backend module files use singular camelCase names plus a layer suffix, e.g. `userRecommendation.routes.js`, `userRecommendation.controller.js`, `userRecommendation.service.js`, `userRecommendation.model.js`. Preserve model/collection names and existing endpoint contracts. Services must not depend on Express request/response objects.
- Return all API failures through `middleware/errorHandler.js` as `{ "message": "..." }` with the existing HTTP status. Use authored safe messages, log internal errors server-side, and never expose raw database, upload or configuration details.
- Frontend: `app/` owns App and routing; `components/layout/` owns shared navigation, footer and route protection; `features/<name>/pages/` and `features/<name>/components/` own feature UI. Use PascalCase names for React component files, matching import case exactly.
- Frontend API requests belong only in `services/<module>.service.js`, using `config.js`. Pages/components call those services rather than `fetch` directly. Preserve existing URL paths, request bodies and response handling.
- Use `components/ui/` for reusable controls/dialogs, `hooks/` for reusable hooks, `lib/` for small helpers and the learning store, and `data/` for datasets. Add a folder only when there is a file to put in it. Keep feature-specific logic within its feature.
