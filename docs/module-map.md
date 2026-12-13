# Module map: existing code and how new modules connect

## Data flow
Fixed roles: `lib/userRole.js` validates Clerk unsafeMetadata and refuses to overwrite an existing Student/Teacher role. `RoleGate` requires first-sign-in selection; `ProtectedRoute` enforces the student/teacher route split. `/role` confirms a permanent choice and returns to an allowed requested page. This is interface access control, not backend authorization. `features/teaching/` owns teacher UI.
- Clerk (main.jsx) gives the user id to every module.
- Course loader: teacher-published records from GET /courses and GET /courses/:id only. Used by catalogue, course page, player, quiz, certificate.
- lib/learningStore.js stores per-user enrolment, completed lessons, resume cursor, quiz best, certificate date and per-course activity dates at `learnease:<userId>:learning`. The #13 recent-course history remains separate. hooks/useLearning.js connects Clerk, the shared course loader and same-tab/cross-tab store updates; see docs/learning-store.md for the schema and recovery contract.
- The player saves completion/activity and the last visited lesson. Course quizzes save the best valid score. Certificates read those requirements and save a first-view issuance date. My Learning reads enrolment and calculates progress; later Activity screens will reuse the same records.
- Planner (timetable, assignments, files, reminders) keeps using the existing Express routes; it reads enrolled courses from the store.

## Current structure (issue #57)

Use the locations below when an older GitHub issue mentions an original path. Routes, rendered markup, models and successful API payloads are unchanged. Failure responses now use a safe `{ "message": "..." }` body, preserve HTTP status codes, and log internal details on the server.

- Backend: `server.js` starts the server; `app.js` configures middleware and mounts existing URLs. `config/` owns environment loading, MongoDB and Cloudinary setup. Each module has a `routes/<name>.routes.js`, `controllers/<name>.controller.js`, `services/<name>.service.js` and `models/<name>.model.js`. The modules are `course`, `timetable`, `assignment`, `quiz` (reminders), `attendance`, `upload`, `recommendation` and `userRecommendation`. The unused attendance summary model is retained too.
- Backend middleware: `middleware/upload.js` owns multipart storage, `middleware/validate.js` contains the existing required-field/file checks, and `middleware/errorHandler.js` formats failures. `utils/httpError.js` supplies safe errors and controller error forwarding. No request or response objects belong in services.
- Frontend: `main.jsx` mounts Clerk and `app/App.jsx` owns the same route definitions. Shared navigation, footer and guard live in `components/layout/`. Feature pages and components live under `features/<name>/pages/` and `features/<name>/components/`. API calls live only in `services/<module>.service.js` and return the original Response objects so consumers keep their existing parsing/error behaviour. `config.js` still owns the API origin; `lib/` holds small helpers; published course records, including quizzes, come from the existing course service.
- Future files: create shared controls/dialogs in `components/ui/`, reusable hooks in `hooks/`, learning pages/components in `features/learning/`, the store in `lib/learningStore.js`, and test-only course fixtures in `testFixtures/courses.js`. Course quizzes belong on database course records. These folders/files are created only when implemented; this issue adds no future features.

### Original paths → current paths

| Original path | Current path |
| --- | --- |
| `frontend/src/App.jsx` | `frontend/src/app/App.jsx` |
| `frontend/src/pages/SigninPage.jsx` | `frontend/src/features/auth/pages/SignInPage.jsx` |
| `frontend/src/pages/SignupPage.jsx` | `frontend/src/features/auth/pages/SignUpPage.jsx` |
| `frontend/src/pages/HomePage.jsx` | `frontend/src/features/home/pages/HomePage.jsx` |
| `frontend/src/pages/AboutPage.jsx` | `frontend/src/features/about/pages/AboutPage.jsx` |
| `frontend/src/pages/ContactPage.jsx` | `frontend/src/features/contact/pages/ContactPage.jsx` |
| `frontend/src/pages/CoursePage.jsx` | `frontend/src/features/courses/pages/CoursePage.jsx` |
| `frontend/src/pages/RecommendationsPage.jsx` | `frontend/src/features/recommendations/pages/RecommendationsPage.jsx` |
| `frontend/src/pages/UploadsPage.jsx` | `frontend/src/features/uploads/pages/UploadsPage.jsx` |
| `frontend/src/assets/data.js` | `frontend/src/data/legacyData.js` |
| `frontend/src/components/navbar.jsx` | `frontend/src/components/layout/Navbar.jsx` |
| `frontend/src/components/footer.jsx` | `frontend/src/components/layout/Footer.jsx` |
| `frontend/src/components/ProtectedRouteComp.jsx` | `frontend/src/components/layout/ProtectedRoute.jsx` |
| `frontend/src/components/courselist.jsx` | `frontend/src/features/courses/components/CourseList.jsx` |
| `frontend/src/components/coursecard.jsx` | `frontend/src/features/courses/components/CourseCard.jsx` |
| `frontend/src/components/sidecard.jsx` | `frontend/src/features/courses/components/SideCard.jsx` |
| `frontend/src/components/CoursePageComponent.jsx` | `frontend/src/features/courses/components/CoursePageComponent.jsx` |
| `frontend/src/components/HeroComponent.jsx` | `frontend/src/features/home/components/HeroComponent.jsx` |
| `frontend/src/components/HomeDashboard.jsx` | `frontend/src/features/home/components/HomeDashboard.jsx` |
| `frontend/src/components/Homeprefoot.jsx` | `frontend/src/features/home/components/HomePrefooter.jsx` |
| `frontend/src/components/testinomials.jsx` | `frontend/src/features/home/components/Testimonials.jsx` |
| `frontend/src/components/recommendations.jsx` | `frontend/src/features/recommendations/components/Recommendations.jsx` |
| `frontend/src/components/Uploads.jsx` | `frontend/src/features/uploads/components/Uploads.jsx` |
| `frontend/src/pages/TimeTablePage.jsx` | `frontend/src/features/planner/pages/TimeTablePage.jsx` |
| `frontend/src/pages/AssignmentsPage.jsx` | `frontend/src/features/planner/pages/AssignmentsPage.jsx` |
| `frontend/src/pages/QuizzesPage.jsx` | `frontend/src/features/planner/pages/QuizzesPage.jsx` |
| `frontend/src/pages/AttendancePage.jsx` | `frontend/src/features/planner/pages/AttendancePage.jsx` |
| `frontend/src/components/AttendanceSummary.jsx` | `frontend/src/features/planner/components/AttendanceSummary.jsx` |
| `frontend/src/components/AssignmentForm.jsx` | `frontend/src/features/planner/components/AssignmentForm.jsx` |
| `frontend/src/components/AssignmentsTable.jsx` | `frontend/src/features/planner/components/AssignmentsTable.jsx` |
| `frontend/src/components/NextAssignmentReminder.jsx` | `frontend/src/features/planner/components/NextAssignmentReminder.jsx` |
| `frontend/src/components/NextQuizReminder.jsx` | `frontend/src/features/planner/components/NextQuizReminder.jsx` |
| `frontend/src/components/Notification.jsx` | `frontend/src/features/planner/components/Notification.jsx` |
| `frontend/src/components/QuizForm.jsx` | `frontend/src/features/planner/components/QuizForm.jsx` |
| `frontend/src/components/QuizTable.jsx` | `frontend/src/features/planner/components/QuizTable.jsx` |
| `frontend/src/components/Reminder.jsx` | `frontend/src/features/planner/components/Reminder.jsx` |
| `frontend/src/components/ReminderComponent.jsx` | `frontend/src/features/planner/components/ReminderComponent.jsx` |
| `frontend/src/components/SubjectForm.jsx` | `frontend/src/features/planner/components/SubjectForm.jsx` |
| `frontend/src/components/TimeTable.jsx` | `frontend/src/features/planner/components/TimeTable.jsx` |
| `frontend/src/components/Assignments_Quiezes.jsx` | `frontend/src/features/planner/components/AssignmentsQuizzes.jsx` |
| `backend/Models/AssignmentsModel.js` | `backend/models/assignment.model.js` |
| `backend/Models/AttendanceModel.js` | `backend/models/attendance.model.js` |
| `backend/Models/AttendanceSummaryModel.js` | `backend/models/attendanceSummary.model.js` |
| `backend/Models/coursemodel.js` | `backend/models/course.model.js` |
| `backend/Models/QuizzesModel.js` | `backend/models/quiz.model.js` |
| `backend/Models/RecommendationsModel.js` | `backend/models/recommendation.model.js` |
| `backend/Models/TimeTableModel.js` | `backend/models/timetable.model.js` |
| `backend/Models/UploadModel.js` | `backend/models/upload.model.js` |
| `backend/Models/UserRecommendationsModel.js` | `backend/models/userRecommendation.model.js` |
| `backend/Routes/AssignmentsRoutes.js` | `backend/routes/assignment.routes.js` |
| `backend/Routes/attendanceRoutes.js` | `backend/routes/attendance.routes.js` |
| `backend/Routes/CourseRoutes.js` | `backend/routes/course.routes.js` |
| `backend/Routes/QuizzesRoutes.js` | `backend/routes/quiz.routes.js` |
| `backend/Routes/recommendationsRoutes.js` | `backend/routes/recommendation.routes.js` |
| `backend/Routes/timetableRoutes.js` | `backend/routes/timetable.routes.js` |
| `backend/Routes/uploadRoutes.js` | `backend/routes/upload.routes.js` |
| `backend/Routes/userRecommendationsRoutes.js` | `backend/routes/userRecommendation.routes.js` |

## Per issue
### #1 Repo basics: env examples and README
Keep frontend/.gitignore and both package.json scripts. Env names are loaded by backend/config/env.js and frontend/src/main.jsx.

### #2 Use one API URL from config
Edit the fetch calls in courselist, coursecard, CoursePageComponent, recommendations, Reminder, ReminderComponent, NextAssignmentReminder, NextQuizReminder, Notification and the Timetable, Assignments, Quizzes, Attendance, Uploads and Recommendations pages. Change only the base address; paths and request bodies stay.

### #3 Fix sign-in and sign-up pages
Keep Clerk and ClerkProvider in main.jsx. Edit features/auth/pages/SignInPage.jsx, features/auth/pages/SignUpPage.jsx and the two routes in app/App.jsx.

### #4 Fix protected routes, signed-out crash and file-name case
Keep components/layout/ProtectedRoute.jsx and wrap more routes in app/App.jsx with it. This one wrapper serves every signed-in page.

### #5 Remove fake template content
Edit courselist, coursecard, sidecard, CoursePageComponent, testinomials, HomePage and data/legacyData.js. Keep the card and page structure; only remove the invented content.

### #6 Course dataset: six real coding courses
Start from the course shape in data/legacyData.js (courseTitle, courseDescription, img, courseContent[].chapterContent[] with lectureId, lectureTitle, lectureDuration, lectureUrl) so server and local courses look alike. Reuse the images in frontend/public.

### #7 Course data loader with offline fallback
Replaces the separate fetches in features/courses/components/CourseList.jsx, features/courses/components/CourseCard.jsx and features/courses/components/CoursePageComponent.jsx. Backend backend/routes/course.routes.js GET / and GET /:id stay unchanged; server courses use _id, so map it to id.

### #8 Design tokens and shared UI components
Build shared components from the styles already used in AssignmentForm, the two tables and sidecard, then use them in those files.

### #9 Navbar with six items
Edit components/layout/Navbar.jsx: keep its NavLink, SignedIn, SignedOut and UserButton logic and change the link list. Existing routes in app/App.jsx stay.

### #10 Mobile menu and responsive layout
Edit the mobile menu already in components/layout/Navbar.jsx. Fix the margins in features/courses/components/CourseList.jsx, features/home/components/Testimonials.jsx and the planner pages.

### #11 Breadcrumbs, page titles and not-found page
Add a Breadcrumbs component; use it in features/courses/pages/CoursePage.jsx and the new pages. Edit the catch-all route in app/App.jsx.

### #12 Home page: hero with working buttons
Edit features/home/components/HeroComponent.jsx and features/home/pages/HomePage.jsx. Keep features/courses/components/CourseCard.jsx for the featured courses. Stop rendering HomeDashboard, Reminder, NextAssignmentReminder, NextQuizReminder and the testimonials.

### #13 Home upcoming card for signed-in students
Take the data logic from features/planner/components/Reminder.jsx (next class) and features/planner/components/NextAssignmentReminder.jsx (next deadline), which call /timetable/getall and /assignments/getall; take the course from the learning store. Show them in one card.

### #14 Catalogue: course cards grid
Edit features/courses/components/CourseList.jsx and features/courses/components/CourseCard.jsx into one shared CourseCard used by both. Data comes from the course loader.

### #15 Catalogue: search, filters and result count
Add the controls inside features/courses/components/CourseList.jsx, filtering the loader's list in the browser; no backend change.

### #16 Catalogue: loading, empty and error states
Edit features/courses/components/CourseList.jsx. Put the Skeleton, EmptyState and ErrorState components beside the other shared components for planner pages to reuse.

### #17 Course detail page layout
Rework features/courses/components/CoursePageComponent.jsx (keep the details/summary chapter list) and features/courses/components/SideCard.jsx. Route /course-page/:id stays.

### #18 Learning store (localStorage)
New file lib/learningStore.js. Reads courses through the course loader and the user id from Clerk useUser. Used by enrol, My Learning, player, quiz, certificate, activity and planner.

### #19 Working Enrol button
Edit the Enrol button in features/courses/components/SideCard.jsx; call learningStore.enrol(userId, courseId); use the existing react-toastify ToastContainer in app/App.jsx.

### #20 My Learning page
New page; reuse the shared CourseCard, the ProtectedRoute wrapper and learningStore.progressPercent and nextLecture.

### #21 My Learning summary and badges
Extend the My Learning page using learningStore fields quizBest and certificateIssuedAt.

### #22 Unenrol from a course with Undo
Add learningStore.unenrol; reuse ConfirmDialog and the Undo toast.

### #23 Lesson player page
New page. Lesson data is courseContent[].chapterContent[].lectureUrl from the loader; access check uses learningStore; wrap the route in ProtectedRoute.

### #24 Lesson player: chapter sidebar
Reuse the chapter list from features/courses/components/CoursePageComponent.jsx as one SyllabusList component used by both screens.

### #25 Lesson player: Mark complete and progress bar
Call learningStore.markComplete and unmark; My Learning, the sidebar and Activity read the same state.

### #26 Lesson player: Previous, Next and resume
Use learningStore.setLast and nextLecture, the same helper the Continue buttons use.

### #27 Lesson player: keyboard shortcuts
Add to the lesson player only.

### #28 Quiz questions for every course
New file data/quizzes.js keyed by the course ids in data/courses.js. Do not use the existing QuizzesModel: it stores reminders, not questions.

### #29 Quiz page
New page. The old features/planner/pages/QuizzesPage.jsx stays as Quiz reminders in the Planner; do not mix the two.

### #30 Quiz validation and leave warning
Reuse FormField for inline messages and ConfirmDialog for leaving.

### #31 Quiz results and retry
Save with learningStore.saveQuiz; My Learning and the certificate read quizBest.

### #32 Certificate: locked state
New page; eligibility comes from learningStore.progressPercent and quizBest.

### #33 Certificate: unlocked page and printing
Student name from Clerk useUser; course from the loader; date stored by learningStore.

### #34 One toast system
app/App.jsx already mounts react-toastify's ToastContainer: use it everywhere and replace alert() in features/uploads/components/Uploads.jsx.

### #35 Confirm dialog for destructive actions
New shared dialog; use it in features/uploads/components/Uploads.jsx, features/planner/components/TimeTable.jsx, features/planner/components/AssignmentsTable.jsx and features/planner/components/QuizTable.jsx. Delete endpoints stay the same.

### #36 Undo after delete
Wrap the delete handlers in TimeTablePage, AssignmentsPage, QuizzesPage/QuizTable and Uploads; call the existing DELETE routes after 5 seconds.

### #37 Form validation on every form
Edit SubjectForm, AssignmentForm, QuizForm, the form in RecommendationsPage and the upload form in features/uploads/components/Uploads.jsx; keep their field names, which backend models expect (subject, day, time, assignmentName, deadlineDate, deadlineTime, quizName, quizDate, quizTime).

### #38 Safe data fetching everywhere
New lib/api.js built on config.js; use it inside services/, where all fetch calls now live. Backend response shapes stay the same.

### #39 Accessibility: contrast, colour and focus
Apply tokens from the Tailwind setup to all existing pages, especially TimeTable, the tables, AttendanceSummary and sidecard.

### #40 Accessibility: labels, alt text and targets
Edit components/layout/Navbar.jsx, features/uploads/components/Uploads.jsx, the three forms and the course cards.

### #41 Text size and reduced motion
Put the control in the user menu or footer; set a root font size in index.css.

### #42 Theme Clerk and footer to match
Edit features/auth/pages/SignInPage.jsx, features/auth/pages/SignUpPage.jsx and components/layout/Footer.jsx.

### #43 My Planner layout with tabs
New page that renders the existing TimeTablePage, AssignmentsPage, UploadsPage, QuizzesPage and the Activity page as tabs, without rewriting them. Old URLs redirect to the matching tab.

### #44 Timetable linked to courses
Edit features/planner/components/SubjectForm.jsx and features/planner/components/TimeTable.jsx. Course names come from learningStore plus the loader. The /timetable routes and model stay: save the course title in the existing subject field.

### #45 Assignments linked to courses
Edit features/planner/components/AssignmentForm.jsx and features/planner/components/AssignmentsTable.jsx. To keep the backend unchanged, put the course name at the start of assignmentName.

### #46 Files and quiz reminders wording
Rename headings only in UploadsPage, features/uploads/components/Uploads.jsx and QuizzesPage; keep /uploads and /quizzes routes and backend endpoints.

### #47 Study reminders that actually run
Reuse features/planner/components/Notification.jsx (it already finds the next class and schedules a notification 10 minutes before) and mount it once in app/App.jsx after the user turns reminders on.

### #48 Automatic study activity
Reuse the attendance module's screen: rename features/planner/pages/AttendancePage.jsx to the Activity tab (keep route /attendance), reuse its card grid for "planned today" from /timetable/getall and the features/planner/components/AttendanceSummary.jsx card layout for weekly totals per course. Activity data comes from learningStore.activityDates, written by the lesson player. Remove the calls to /attendance/mark, /today and /summary; leave the backend routes in place.

### #49 Choose student or teacher role
Extend the navbar and ProtectedRoute; store the role in Clerk unsafeMetadata.

### #50 Teacher: create course form
Reuse FormField and the shared buttons; use the same course shape as data/courses.js.

### #51 Teacher: publish to backend
Add POST to backend/routes/course.routes.js; backend/models/course.model.js already accepts any fields (strict: false). The course loader picks new courses up.

### #52 First-time guide and help
Reuse the shared dialog; extend features/about/pages/AboutPage.jsx.

### #53 HCI principles map
Point each row at real files, including reused ones such as ProtectedRouteComp and the planner components.

### #54 Wireframes, user flows and personas
Base wireframes on the routes in app/App.jsx and note which screens are reused and which are new.

### #55 Usability test kit
Use tag baseline-v0 for the "before" screenshots.

### #56 Final review and demo check
Walk the reused modules too: sign in, planner tabs, uploads, activity.

## Course foundations (#5–#8)
The template dataset, testimonials, empty contact page and unused assignment/quiz banner were removed in #5. The six-course dataset is in frontend/src/data/courses.js, with creator sources in docs/course-sources.md. The shared loader is services/course.service.js; hooks/useCourses.js supplies immediate local courses and background server updates to catalogue, featured courses and details. Course descriptions use lib/courseDescription.js. Shared UI controls live in components/ui/ and theme tokens in index.css. Future screens should reuse these components.

## Navigation and Home (#9–#12)
Shared navigation is components/layout/Navbar.jsx; it groups the five existing planner routes and now includes My Learning (#20). components/layout/Breadcrumbs.jsx supplies deep-page navigation. app/RouteEffects.jsx owns browser titles and scroll restoration, and app/NotFoundPage.jsx handles unknown URLs. Home uses features/home/components/HeroComponent.jsx, HowItWorks.jsx and the existing featured-course section. Planner/reminder modules are retained for later issues but no longer stacked on Home.

## Home and catalogue (#13–#16)
features/home/components/UpcomingCard.jsx combines the recent course, next future deadline and next weekly study slot. features/home/lib/upcoming.js contains date selection; hooks/useRecentCourse.js reads the per-user course-history cursor, preserved separately when #18 extended lib/learningStore.js.
features/courses/components/CourseCard.jsx is now the single card. FeaturedCourses.jsx owns Home's featured section, while CourseList.jsx owns catalogue filters/results. features/courses/lib/filterCourses.js combines text/category/level filters. Filters live in URL parameters and are passed back through course breadcrumbs. components/ui/Skeleton.jsx, EmptyState.jsx and ErrorState.jsx supply reusable feedback. Existing requests still live only in services/.

## Course details and learning (#17–#20)
features/courses/lib/courseOverview.js supplies lesson/duration calculations and safe YouTube links for CoursePageComponent.jsx and SideCard.jsx. The sidebar enrols through hooks/useLearning.js and the existing toast system, with sign-in return and storage-error recovery.
features/learning/pages/MyLearningPage.jsx owns protected `/my-learning`, reusing CourseCard.jsx and features/learning/components/CourseProgress.jsx. Missing teacher courses retain their saved records and offer a course-loader retry. app/RouteContent.jsx supplies loading and reload recovery for the lazy course-detail and My Learning routes.
lib/learningNavigation.js is the shared Continue target, updated by #23–#26 for player resume and #29 for completed-course quizzes (see below). Legacy course-page lesson query/anchor links still expand and highlight the chapter list. P1 summary/badges and unenrolment (#21–#22) remain outside the P0 batches.

## Lesson player (#23–#26)
features/learning/pages/LessonPlayerPage.jsx owns protected `/learn/:courseId/:lectureId`. The shared course loader supplies lessons; hooks/useLearning.js supplies the user-scoped enrolment gate. Unenrolled users return to the existing course page with a signposted enrolment action. Missing courses/lessons and unavailable storage have recovery paths.
features/learning/components/LessonVideo.jsx and lib/lessonVideo.js (within that feature) validate YouTube watch/short links, build a responsive non-autoplay embed, and offer an external YouTube link. An invalid URL offers an encoded YouTube lesson search without rendering the supplied URL. A stalled embed can be retried; an embed that loads but cannot play always has the external fallback.
features/courses/components/SyllabusList.jsx is the single chapter accordion for course details and the player. features/learning/components/PlayerSyllabus.jsx adds the desktop sidebar/mobile collapse, preserving open chapters across lesson changes. RouteContent keys the player boundary by course, so navigating within a course does not reset this UI state.
features/learning/components/LessonCompletion.jsx reuses CourseProgress.jsx and the store's complete/unmark helpers. The player, My Learning and course overview receive the same completion updates; local study dates are saved for later Activity work without changing the existing attendance screen.
features/learning/components/LessonResume.jsx saves the last visited lesson independently of completion. lib/learningNavigation.js prefers a valid saved lesson for incomplete-course Continue, falling back to the first unfinished lesson, then the first lesson for review. LessonNavigation.jsx uses its adjacentLessons helper to cross chapters and explain disabled ends. Since #29, the final lesson offers Take the quiz when questions exist, and completed-course Continue goes to that quiz. The course sidebar then also offers Review lessons, so finished students can still reach the player. Custom keyboard shortcuts (#27) remain outside the P0 batches.

## Course quizzes (#28–#31)
data/quizzes.js owns five original questions for each of the six curated course ids, with four options, a correctIndex and a one-line explanation. docs/quiz-content-review.md records the answer checks and references. These course assessments are separate from the existing backend quiz reminder model/service and `/quizzes` Planner route.
features/learning/pages/CourseQuizPage.jsx owns protected `/quiz/:courseId`. It uses the course loader and learning-store enrolment gate without requiring lesson completion. Missing teacher questions, unknown courses, auth loading and storage errors have explicit feedback and recovery. The sidebar and final lesson expose real quiz links; hasCourseQuiz/courseQuizPath in lib/learningNavigation.js prevent invented quiz destinations for teacher courses.
features/learning/components/QuizAttempt.jsx renders native radio groups through the shared FormField, answered counts, inline validation and a missing-question summary that focuses the first unanswered input. features/learning/lib/quizAnswers.js validates submitted options; quizDraft.js stores per-user/course tab drafts and tolerates unavailable storage.
hooks/useUnsavedChanges.js uses the React Router data router's blocker for app links/Back/Forward and beforeunload for refresh/close. app/App.jsx now configures createBrowserRouter with the existing paths, guards and shared layout. components/ui/ConfirmDialog.jsx is the shared native modal with labelled content and keyboard focus containment; #35 and #37 extend it to deletes and recommendation entry without changing quiz leave behavior.
features/learning/lib/quizScore.js grades complete attempts at a 60% pass threshold. QuizSession.jsx saves the best score through learningStore.saveQuiz; QuizResults.jsx distinguishes current score from saved best, reviews each selected/correct answer with icons/text and explanations, and supports retry and failed-save recovery. Certificate eligibility uses actual completed lesson counts and saved best score; #32–#33 now supply Certificate requirements and eligible View certificate links. P1 My Learning badges/summary (#21) remain untouched.
The quiz route remains lazy. vite.config.js separates the routing framework into a cacheable chunk after enabling navigation blocking; the entry and lazy course/quiz modules are verified against a production preview.

## Certificates (#32–#33)
features/learning/pages/CertificatePage.jsx owns protected `/certificate/:courseId`, reusing the shared loader, learning hook, breadcrumbs and feedback components. lib/learningStore.js exports certificateStatus for exact eligibility and async issueCertificate for a saved first-view date. lib/learningRules.js supplies the shared pass threshold, re-exported by quizScore.js for compatibility.
features/learning/components/LockedCertificate.jsx lists enrolment, exact missing lesson count and the quiz pass requirement. Finish lessons opens the first unfinished lesson, Pass the quiz opens the real quiz, and absent teacher quizzes/zero lessons provide course recovery without inventing progress.
features/learning/components/CertificateReady.jsx saves first issuance, celebrates once, and prepares the document with the Clerk name and a stable opaque id from lib/certificateDetails.js within the feature. Blocked writes or preparation errors offer retry before any printable certificate appears; missing names open the existing Clerk account modal. CertificateDocument.jsx and styles/certificate.css own the screen/print document. The captured local calendar day and saved timestamp are retained across views/timezones; unmarking/re-completing a lesson retains the original date. A named landscape print page hides navigation, footer, toasts and actions only for the unlocked certificate, leaving other pages' print layout alone. QuizResults.jsx links to View certificate when eligible, including a previously saved passing best score after a lower retry.

## Planner feedback, forms and fetching (#34, #35, #37, #38)
The existing ToastContainer is the only toast system. Planner, files, recommendations and retained reminder components use react-toastify for authored success/error/info feedback. Unused toast/notification/email packages and browser alerts are removed.
components/ui/DeleteAction.jsx wraps ConfirmDialog.jsx for study slots, assignments, quiz reminders, files and owned recommendations. Pending requests are guarded, failed deletes retain their targets and table edits/deletes use stable ids. No delayed Undo behavior (#36) is added.
hooks/useValidatedForm.js and components/ui/SubmitButton.jsx support the three planner forms and recommendation entry; FormField.jsx also supports select/textarea. features/planner/lib/validation.js owns required/future-date checks; features/uploads/lib/fileValidation.js owns the visible file policy. Recommendation entry reuses ConfirmDialog and updates its list after save. See docs/frontend-feedback.md for the choices and exact behavior.
lib/api.js is the single checked fetch layer under every services/*.service.js module, preserving URLs, request bodies and successful Response/payload contracts. hooks/useRemoteList.js and components/ui/ListFeedback.jsx provide abortable user-scoped loads, safe errors, Retry and empty states for planner/files/recommendations. API JSON parsing happens only through the shared readers. features/planner/lib/display.js safely formats damaged date/time fields instead of crashing a table. Home and course loading retain their partial-failure/offline behavior. The existing attendance/manual reminder behavior is retained for #47/#48; neither issue is started here.
Once eligible, the course sidebar, the My Learning card and the quiz results all offer View certificate (lib/learningNavigation.js certificatePath), so students can return to it without retaking the quiz.

## Accessibility and report evidence (#39, #40, #53)
`index.css` owns global focus and skip-link styles. `components/ui/StatusText.jsx` pairs state shapes with text; existing lesson/quiz/certificate states retain their explicit labels. AppLayout supplies the skip link, and every route/state main region uses `main-content`. Shared Button, navigation/account, footer/breadcrumb links, file chooser and toast controls use 44px targets. CourseCard supports h2/h3 to fit its containing heading hierarchy. `docs/accessibility-review.md` records automated audit scope and limits; `docs/hci-principles-map.md` maps the 39 requested principles/rules to current files and captured screens, with older notes in `docs/hci-implementation-history.md`. `docs/screenshots/` holds identified local-fixture evidence, not human study results.

## Usability study kit (#55)
`docs/usability-testing/` contains the five-person plan, participant tasks, observations, original ten-item SUS and scoring, blank results/severity/fix/retest tables, and a self-contained printable HTML/PDF packet. `docs/screenshots-checklist.md` links eight baseline-v0/after pairs and new learning-flow states. Baseline came from an untouched archive, not a second working branch; fixture substitutions and exact source commits are recorded. The study has not been conducted and results remain blank.

## Design references (#54)
`docs/wireframes.md` sketches eight main student screens and identifies reused learning screens and the new Planner wrapper. `docs/user-flows.md` supplies GitHub Mermaid student/planner flows and a separately labelled proposed teacher flow. `docs/personas-scenarios.md` records two fictional design personas and scenarios, with explicit implementation boundaries and links to the test kit. No authoring or role-selection code is introduced.

## Shared Planner (#43)
`features/planner/pages/PlannerPage.jsx` owns protected `/planner`, with URL-backed navigation at `?tab=timetable|assignments|files|reminders|activity`. `features/planner/lib/plannerNavigation.js` defines the five destinations; `components/PlannerRedirect.jsx` retains all five old URLs with replace redirects, preserving other query parameters and hashes. The global navigation has one My Planner link. `app/RouteEffects.jsx` includes the selected tool in the browser title. Native navigation links use current-page semantics and keyboard Tab/Enter, rather than claiming an ARIA tab widget.
The existing five tool pages accept an `embedded` layout option: they retain their forms/services/feedback and use section headings inside one Planner main region. React 19.2 Activity boundaries preserve typed fields, edit state and file selection between tools, clean up hidden fetch subscriptions/modal effects, and refetch lists on return. In-flight saves complete with existing toasts without disabling Planner navigation. The entire tool tree is keyed by account id so drafts cannot carry into another account. No new persistence for unsaved planner forms or new backend operations are added.

## Course-aware timetable (#44)
`features/planner/hooks/usePlannerCourses.js` combines the existing learning-store enrolments and course loader. `components/EnrolledCourseField.jsx` reuses FormField and feedback controls for enrolled options, course loading/storage errors, missing teacher courses and empty enrolments. `lib/courseChoices.js` owns the enrolled title projection; `lib/studySlots.js` maps form choices to the existing `{subject, day, time}` payload and sorts rows Monday–Sunday, then time. SubjectForm offers enrolled course titles plus Other with a validated custom field; existing unrecognised subjects open as Other without data loss. All seven days are valid; Cancel edit remains. No timetable backend/model/service contract changes or hidden course-id fields are introduced.

## Course-linked assignment scanning (#45)
`features/planner/lib/assignments.js` owns optional `Course: Assignment` name encoding/decoding, combined 160-character validation, strict local deadline parsing, chronological sorting and status calculation. AssignmentForm reuses the enrolled-course field and keeps bare names required; recognized enrolled-title prefixes are decoded once for editing, while unknown/legacy names remain whole. Only the existing assignmentName/deadlineDate/deadlineTime/userId fields go to the unchanged backend.
AssignmentsTable orders deadlines oldest/soonest first (overdue rows included), preserves equal-deadline order and puts malformed deadlines last. Overdue takes precedence for elapsed times on the current day; future times today show Due today, later dates Upcoming and invalid values Deadline unavailable, each with icon and text. `hooks/usePlannerClock.js` refreshes at minute boundaries and on focus/visibility changes; Activity cleanup suspends hidden timers. Stable table columns keep an open confirmation intact when time changes. Cancel edit, pending guards and failed-save retention are preserved.

## Automatic study activity (#48)
`lib/learningStore.js` records activityDates and optional lastActivity metadata when the player opens or completes a lesson; legacy records remain valid. The existing LessonResume reports a failed visit save and offers Retry. `features/planner/lib/studyActivity.js` derives the seven-day strip, streak, per-course study-day totals and latest lesson without inventing watch time. AttendancePage and the reused AttendanceSummary card grid now read useLearning; only planned-today slots use getTimetable. No frontend Activity calls to attendance today/mark/summary remain; the backend/service endpoints are preserved. Shared Planner routing, drafts and the smaller embedded heading styles from main are retained.

## Notes/files and quiz-reminder clarity (#46)
Planner labels/headings now read Notes and files and Quiz reminders while all route/tab ids and backend paths remain unchanged. Uploads reuses the native labelled, keyboard-operable file input and adds real one-file drag/drop, displaying selected/saved names and types with existing validation. `lib/apiUpload.js` is the checked XMLHttpRequest transport under upload.service.js: actual byte events drive progress; a separate server-saving state follows transfer completion. It retains the 90-second upload timeout, safe authored errors and Response/JSON-reader contract. `features/uploads/lib/fileDetails.js` owns readable type/size labels. There is no fabricated timer or success before a valid saved record; failed uploads retain the selection.

## My Learning summary and achievements (#21)
`features/learning/lib/learningSummary.js` derives available courses with unmet certificate requirements, actual completed lesson counts and saved certificate first-issuance counts. `components/LearningSummary.jsx` renders three summary cards; missing outlines are explicitly excluded from progress/lesson totals until loaded, with a visible partial-data note. `CourseAchievements.jsx` reuses Badge for icon/text Quiz passed and Certificate ready, plus a saved earned date. MyLearningPage keeps existing cards, Continue/certificate destinations and recovery states. Issued certificates remain historically earned after unmarking a lesson, while readiness/actions reflect current eligibility; unavailable course cards retain saved dates and quiz achievements. No new store fields or backend calls are needed for these metrics.

## Delayed delete Undo (#36)
`lib/deletionQueue.js` owns account/resource/item-scoped five-second operations, duplicate/stale-action guards, failed-record restoration and successful-delete tombstones. `components/ui/UndoDeleteProvider.jsx` lives in AppLayout outside hidden Planner tools and uses the existing react-toastify container; `lib/deletionContext.js` shares the queue with `hooks/useUndoableList.js`. Timetable, assignments, quiz reminders and uploads stage confirmed deletion instead of sending DELETE immediately. Lists derive visibility from the queue, including Activity planned-today slots, so late fetches/navigation do not resurrect pending/deleted records. Undo and failures restore the record; timers continue through app navigation. Account changes and page reload before the deadline cancel unsent deletion. Recommendations retain their existing immediate confirmed deletion. Backend DELETE routes and success payloads are unchanged.

Teacher form (#50): features/teaching/components/CourseForm.jsx uses FormField, ConfirmDialog, useUnsavedChanges and SyllabusList; lib/courseDraft.js owns validation, ordering and conversion. TeachPage lists own loader records. /teacher is canonical; /teach redirects.

Publishing (#51): course.routes/controller/service add POST /courses; utils/courseInput.js whitelists and validates without altering legacy GET contracts. Frontend publishCourse in the existing course service updates its shared catalogue immediately; CourseForm retains failed entries. Render/backend and frontend redeploy required; role metadata is not secure authorization.

Text preferences (#41): lib/textSize.js reads/applies bounded relative sizes, initialized in main.jsx. Footer TextSizeControl saves and syncs the setting; index.css respects system reduced motion and keeps 44px control targets.

Clerk/footer theme (#42): lib/clerkAppearance.js is provided once by main.jsx; local appearance overrides are removed. Auth page wrappers retain responsive widths. Footer reuses tokens and the navbar's destinations/teacher preference.

Study reminders (#47): the retained Notification.jsx now wraps AppLayout once under UndoDeleteProvider and provides ReminderContext. Timetable ReminderControl owns permission/on-off actions; reminderSchedule.js handles weekly deadlines/dedup. It reuses useUndoableList/getTimetable and service change events. No permission request occurs on mount or background service worker delivery.

Help (#52): features/help/components/FirstTimeGuide.jsx uses the shared dialog once outside route boundaries; Navbar dispatches its reopen event. Guide visibility is per account/browser; About explains implemented flows and limits. Complex teacher lesson fields reuse FormField hints.

Unenrolment (#22): CourseMenu in My Learning reuses ConfirmDialog and the existing learning resource in UndoDeleteProvider/deletionQueue. useLearning filters only pending removals; learningStore.unenrol commits after five seconds with existing checked storage writes. Undo therefore retains the entire original record, including legacy/unavailable course progress.

Player shortcuts (#27): LessonShortcuts.jsx adds the scoped listener/help dialog and saved enable preference; lessonShortcuts.js filters events. It reuses adjacentLessons/lessonPlayerPath and the existing completion button ref/handler, with C marking only. ConfirmDialog accepts null cancelLabel for a single Done control.

Final review (#56): docs/final-review.md records all 39 HCI row checks, automated/live scope, recovery tests, demo/viva notes and backend-first/frontend-second redeployment. Planner is lazy under existing RouteContent; shared dialog focus falls back to main when its trigger disappears. Existing APIs/routes remain.

## Fixed roles and teacher-authored quizzes

`components/layout/RoleGate.jsx` runs before all signed-in app content. The shell and retained navigation expose each role's destinations; direct student/teacher URLs are guarded too. Teachers browse courses without enrolment controls; the reminder scheduler runs for students only. Quick guide and About explain the permanent choice and role-specific flow.

`features/teaching/components/QuizEditor.jsx` adds a required Quiz step to the existing course wizard. `lib/courseQuiz.js` owns client validation/normalization and the student quiz reader. Course previews and dirty tracking include questions, options, correct answers and explanations. `useUnsavedChanges` optionally includes hash changes so leaving the creation view also warns. `backend/utils/courseInput.js` validates/whitelists the same quiz shape before the existing POST /courses save.

The former shipped courses/quizzes/source files are removed. `services/course.service.js` normalizes Mongo `_id` as the canonical course id and preserves a valid authored quiz. Catalogue loads use a 15-second timeout and retry; successful lists are authoritative, while failed refreshes retain already loaded courses. `lib/courseCatalog.js` projects available learning records without deleting saved orphan progress. The store requires the loaded course explicitly and certificate eligibility requires an available quiz, all actual lessons and at least 60% best score. `testFixtures/courses.js` is imported by tests only.

See [verification and exact test steps](one-role-teacher-quizzes.md). Earlier issue sections below/above describe their original scope; this section supersedes references to optional roles and local course/quiz datasets.
