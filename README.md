# LearnEase

LearnEase is a coding-course and study-planning web app for the CS372 Human Computer Interaction semester project. The current prototype provides a course catalogue, course details, per-account browser enrolment and My Learning, Clerk authentication, and tools for timetables, assignments, quiz reminders, automatic study activity, shared recommendations, and uploaded study files.

## Requirements

- Node.js 22.12+ (Node.js 24 LTS recommended) and npm.
- A Clerk application with email/password sign-in and sign-up enabled. Add your local frontend origin (`http://localhost:5173`) to its allowed origins if required by your Clerk configuration.
- A running local MongoDB instance or an accessible MongoDB Atlas connection string.
- A Cloudinary account for file uploads.

## Run locally

Clone this repository and open two terminals at its root. The commands below work in PowerShell.

In the first terminal, configure and start the backend:

```powershell
cd backend
npm ci
Copy-Item .env.example .env
# Edit .env with your MongoDB and Cloudinary values before starting.
npm start
```

The default backend address is `http://localhost:3000`. Opening that URL should show `Server running...`; the terminal should also show `MongoDB connected`. If MongoDB cannot connect, check `MONGO_URI`, database credentials, and network access. An empty database has no courses or planner records; course records must be supplied separately. Starting the server does not seed data.

In the second terminal, configure and start the frontend:

```powershell
cd frontend
npm ci
Copy-Item .env.example .env
# Edit .env with your Clerk publishable key and backend origin.
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Use **Sign In** or the sign-up link to create an account. Clerk handles account validation and email verification. Both the frontend and backend must be running for planner and file operations. If Clerk fails to load, check the publishable key and your Clerk application's origin settings.

## Environment variables

| File | Variable | Purpose |
| --- | --- | --- |
| `backend/.env` | `MONGO_URI` | MongoDB connection string; example uses a local `learnease` database. |
| `backend/.env` | `CLOUDINARY_NAME` | Cloudinary cloud name. |
| `backend/.env` | `CLOUDINARY_API_KEY` | Cloudinary API key. |
| `backend/.env` | `CLOUDINARY_API_SECRET` | Cloudinary API secret; keep private. |
| `backend/.env` | `PORT` | Backend port; defaults to `3000`. |
| `frontend/.env` | `VITE_CLERK_PUBLISHABLE_KEY` | Browser-safe Clerk publishable key; required. Never use a Clerk secret key here. |
| `frontend/.env` | `VITE_API_URL` | Backend origin without a trailing slash; example uses `http://localhost:3000`. If unset, the app uses the existing Render backend. |

Vite exposes `VITE_` variables to the browser. Keep private credentials in the backend only. Restart the relevant server after editing `.env`; rebuild the frontend for production configuration changes. `.env` files are ignored by Git; commit only the placeholder `.env.example` files.

## Current screens

| Route | Screen |
| --- | --- |
| `/` | Home |
| `/signin`, `/signup` | Clerk sign-in, sign-up, and verification steps |
| `/courselist` | Course catalogue |
| `/course-page/:id` | Course details |
| `/my-learning` | Enrolled courses, summary, achievements and Leave course with Undo |
| `/role` | Optional student/teacher preference, also available from the account menu |
| `/teacher` | Teacher course list, validated draft, preview and publish |
| `/teach` | Redirect to `/teacher` |
| `/learn/:courseId/:lectureId` | Lesson video, chapter list, completion/undo and Previous/Next (sign-in and enrolment required) |
| `/quiz/:courseId` | Five-question course quiz, answer review and saved best score (sign-in and enrolment required) |
| `/certificate/:courseId` | Certificate requirements, unlocked certificate and Print / Save as PDF (sign-in required) |
| `/planner` | Shared Planner with Timetable, Assignments, Notes and files, Quiz reminders and Activity (`?tab=...`) |
| `/timetable` | Redirect to Planner → Timetable |
| `/assignments` | Redirect to Planner → Assignments |
| `/quizzes` | Redirect to Planner → Quiz reminders |
| `/attendance` | Redirect to Planner → automatic study Activity |
| `/uploads` | Redirect to Planner → Notes and files |
| `/recommendations` | Shared study recommendations |
| `/about` | About LearnEase |

See [the module map](docs/module-map.md) for existing modules and [the issue list](ISSUE_LIST.md) for planned learning features. Enrolment, lesson progress, your last visited lesson and your best quiz score are saved per account in this browser using the [learning store](docs/learning-store.md). Continue resumes the saved lesson, falling back to the first unfinished lesson; completed built-in courses continue to their quiz. The final lesson also offers Take the quiz, and enrolled students can take it earlier from course details. Quizzes pass at 60%; answer drafts recover within the same tab after a refresh. Complete every lesson and save a passing quiz score to unlock the certificate. Quiz results link to its requirements or, when eligible, View certificate. The first-view date and certificate ID stay stable; use Print / Save as PDF for a one-page landscape certificate with your account name.

## Check and build

Run from `frontend/`:

```powershell
npm run lint
npm run build
node --test
npm run preview
```

`build` writes the production frontend to `frontend/dist/`. `preview` serves that build locally. Production hosting must route frontend URLs (including nested Clerk verification URLs) back to `index.html`. The backend runs separately with `npm start` and needs its own environment variables.

## HCI report and usability study

Use the [principles map](docs/hci-principles-map.md), [accessibility evidence](docs/accessibility-review.md) and [before/after screenshot checklist](docs/screenshots-checklist.md) for the report. The [five-user usability kit](docs/usability-testing/README.md) includes tasks, observations, SUS scoring, blank severity/fix/retest results and a ready-to-print HTML/PDF packet. The human study has not been conducted; automated captures are labelled test fixtures.

The Planner Activity section records a study day when an enrolled lesson is opened or completed. It shows seven-day activity, a streak, last lesson and study days per course, with planned-today timetable slots shown separately. This browser-local history does not verify how much video was watched.

My Learning summarizes courses with remaining lesson/quiz requirements, valid completed lessons and saved earned certificates. Quiz passed and Certificate ready badges reflect current requirements; a saved first-issuance date remains an earned achievement if progress is later undone. Unavailable course outlines have an explicit partial-totals notice.

After confirming deletion of a timetable slot, assignment, quiz reminder or file, you have five seconds to Undo before the request is sent. Navigation within the app keeps that window active; a failed deletion restores the item. Reloading/closing or changing accounts during the window cancels unsent deletion.

## Remaining demo features and deployment

[PR batch notes](docs/remaining-issues.md) record choices and per-issue checks; [final review](docs/final-review.md) records the complete demo script, viva questions and what remains to verify live. Role selection is a Clerk unsafeMetadata interface preference, not secure authorization. Teachers publish through POST /courses; teacher courses have no invented quiz/certificate. Footer text size, player shortcuts and opt-in open-app study reminders are saved in the browser. The account menu reopens Quick guide.

Redeploy the backend on Render for POST /courses first, then rebuild/redeploy the frontend. Existing MongoDB/Cloudinary/Clerk configuration is reused; no migration or new variables/dependencies are required. Keep SPA fallback to index.html for /teacher, /role and existing routes. Nothing in this PR deploys or merges automatically. Backend checks run with `node --test` from backend/ and isolate the database/cloud services.