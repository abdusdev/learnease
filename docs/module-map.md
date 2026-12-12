# Module map: existing code and how new modules connect

## Data flow
- Clerk (main.jsx) gives the user id to every module.
- Course loader: local data/courses.js plus GET /courses. Used by catalogue, course page, player, quiz, certificate.
- lib/learningStore.js (browser): enrolment, progress, quiz best, certificate date, activity dates.
- Player writes progress and activity; My Learning, Certificate, Activity and Home read them.
- Planner (timetable, assignments, files, reminders) keeps using the existing Express routes; it reads enrolled courses from the store.

## Per issue
### #1 Repo basics: env examples and README
Keep frontend/.gitignore and both package.json scripts. Env names are the ones backend/server.js, Routes/uploadRoutes.js and frontend/src/main.jsx already read.

### #2 Use one API URL from config
Edit the fetch calls in courselist, coursecard, CoursePageComponent, recommendations, Reminder, ReminderComponent, NextAssignmentReminder, NextQuizReminder, Notification and the Timetable, Assignments, Quizzes, Attendance, Uploads and Recommendations pages. Change only the base address; paths and request bodies stay.

### #3 Fix sign-in and sign-up pages
Keep Clerk and ClerkProvider in main.jsx. Edit pages/SigninPage.jsx, pages/SignupPage.jsx and the two routes in App.jsx.

### #4 Fix protected routes, signed-out crash and file-name case
Keep components/ProtectedRouteComp.jsx and wrap more routes in App.jsx with it. This one wrapper serves every signed-in page.

### #5 Remove fake template content
Edit courselist, coursecard, sidecard, CoursePageComponent, testinomials, HomePage and assets/data.js. Keep the card and page structure; only remove the invented content.

### #6 Course dataset: six real coding courses
Start from the course shape in assets/data.js (courseTitle, courseDescription, img, courseContent[].chapterContent[] with lectureId, lectureTitle, lectureDuration, lectureUrl) so server and local courses look alike. Reuse the images in frontend/public.

### #7 Course data loader with offline fallback
Replaces the separate fetches in courselist.jsx, coursecard.jsx and CoursePageComponent.jsx. Backend Routes/CourseRoutes.js GET / and GET /:id stay unchanged; server courses use _id, so map it to id.

### #8 Design tokens and shared UI components
Build shared components from the styles already used in AssignmentForm, the two tables and sidecard, then use them in those files.

### #9 Navbar with six items
Edit components/navbar.jsx: keep its NavLink, SignedIn, SignedOut and UserButton logic and change the link list. Existing routes in App.jsx stay.

### #10 Mobile menu and responsive layout
Edit the mobile menu already in navbar.jsx. Fix the margins in courselist.jsx, testinomials.jsx and the planner pages.

### #11 Breadcrumbs, page titles and not-found page
Add a Breadcrumbs component; use it in pages/CoursePage.jsx and the new pages. Edit the catch-all route in App.jsx.

### #12 Home page: hero with working buttons
Edit HeroComponent.jsx and HomePage.jsx. Keep coursecard.jsx for the featured courses. Stop rendering HomeDashboard, Reminder, NextAssignmentReminder, NextQuizReminder and the testimonials.

### #13 Home upcoming card for signed-in students
Take the data logic from Reminder.jsx (next class) and NextAssignmentReminder.jsx (next deadline), which call /timetable/getall and /assignments/getall; take the course from the learning store. Show them in one card.

### #14 Catalogue: course cards grid
Edit courselist.jsx and coursecard.jsx into one shared CourseCard used by both. Data comes from the course loader.

### #15 Catalogue: search, filters and result count
Add the controls inside courselist.jsx, filtering the loader's list in the browser; no backend change.

### #16 Catalogue: loading, empty and error states
Edit courselist.jsx. Put the Skeleton, EmptyState and ErrorState components beside the other shared components for planner pages to reuse.

### #17 Course detail page layout
Rework CoursePageComponent.jsx (keep the details/summary chapter list) and sidecard.jsx. Route /course-page/:id stays.

### #18 Learning store (localStorage)
New file lib/learningStore.js. Reads courses through the course loader and the user id from Clerk useUser. Used by enrol, My Learning, player, quiz, certificate, activity and planner.

### #19 Working Enrol button
Edit the Enrol button in sidecard.jsx; call learningStore.enrol(userId, courseId); use the existing react-toastify ToastContainer in App.jsx.

### #20 My Learning page
New page; reuse the shared CourseCard, the ProtectedRoute wrapper and learningStore.progressPercent and nextLecture.

### #21 My Learning summary and badges
Extend the My Learning page using learningStore fields quizBest and certificateIssuedAt.

### #22 Unenrol from a course with Undo
Add learningStore.unenrol; reuse ConfirmDialog and the Undo toast.

### #23 Lesson player page
New page. Lesson data is courseContent[].chapterContent[].lectureUrl from the loader; access check uses learningStore; wrap the route in ProtectedRoute.

### #24 Lesson player: chapter sidebar
Reuse the chapter list from CoursePageComponent.jsx as one SyllabusList component used by both screens.

### #25 Lesson player: Mark complete and progress bar
Call learningStore.markComplete and unmark; My Learning, the sidebar and Activity read the same state.

### #26 Lesson player: Previous, Next and resume
Use learningStore.setLast and nextLecture, the same helper the Continue buttons use.

### #27 Lesson player: keyboard shortcuts
Add to the lesson player only.

### #28 Quiz questions for every course
New file data/quizzes.js keyed by the course ids in data/courses.js. Do not use the existing QuizzesModel: it stores reminders, not questions.

### #29 Quiz page
New page. The old pages/QuizzesPage.jsx stays as Quiz reminders in the Planner; do not mix the two.

### #30 Quiz validation and leave warning
Reuse FormField for inline messages and ConfirmDialog for leaving.

### #31 Quiz results and retry
Save with learningStore.saveQuiz; My Learning and the certificate read quizBest.

### #32 Certificate: locked state
New page; eligibility comes from learningStore.progressPercent and quizBest.

### #33 Certificate: unlocked page and printing
Student name from Clerk useUser; course from the loader; date stored by learningStore.

### #34 One toast system
App.jsx already mounts react-toastify's ToastContainer: use it everywhere and replace alert() in Uploads.jsx.

### #35 Confirm dialog for destructive actions
New shared dialog; use it in Uploads.jsx, TimeTable.jsx, AssignmentsTable.jsx and QuizTable.jsx. Delete endpoints stay the same.

### #36 Undo after delete
Wrap the delete handlers in TimeTablePage, AssignmentsPage, QuizzesPage/QuizTable and Uploads; call the existing DELETE routes after 5 seconds.

### #37 Form validation on every form
Edit SubjectForm, AssignmentForm, QuizForm, the form in RecommendationsPage and the upload form in Uploads.jsx; keep their field names, which backend models expect (subject, day, time, assignmentName, deadlineDate, deadlineTime, quizName, quizDate, quizTime).

### #38 Safe data fetching everywhere
New lib/api.js built on config.js; use it in every file that calls fetch. Backend response shapes stay the same.

### #39 Accessibility: contrast, colour and focus
Apply tokens from the Tailwind setup to all existing pages, especially TimeTable, the tables, AttendanceSummary and sidecard.

### #40 Accessibility: labels, alt text and targets
Edit navbar.jsx, Uploads.jsx, the three forms and the course cards.

### #41 Text size and reduced motion
Put the control in the user menu or footer; set a root font size in index.css.

### #42 Theme Clerk and footer to match
Edit SigninPage.jsx, SignupPage.jsx and footer.jsx.

### #43 My Planner layout with tabs
New page that renders the existing TimeTablePage, AssignmentsPage, UploadsPage, QuizzesPage and the Activity page as tabs, without rewriting them. Old URLs redirect to the matching tab.

### #44 Timetable linked to courses
Edit SubjectForm.jsx and TimeTable.jsx. Course names come from learningStore plus the loader. The /timetable routes and model stay: save the course title in the existing subject field.

### #45 Assignments linked to courses
Edit AssignmentForm.jsx and AssignmentsTable.jsx. To keep the backend unchanged, put the course name at the start of assignmentName.

### #46 Files and quiz reminders wording
Rename headings only in UploadsPage, Uploads.jsx and QuizzesPage; keep /uploads and /quizzes routes and backend endpoints.

### #47 Study reminders that actually run
Reuse components/Notification.jsx (it already finds the next class and schedules a notification 10 minutes before) and mount it once in App.jsx after the user turns reminders on.

### #48 Automatic study activity
Reuse the attendance module's screen: rename pages/AttendancePage.jsx to the Activity tab (keep route /attendance), reuse its card grid for "planned today" from /timetable/getall and the AttendanceSummary.jsx card layout for weekly totals per course. Activity data comes from learningStore.activityDates, written by the lesson player. Remove the calls to /attendance/mark, /today and /summary; leave the backend routes in place.

### #49 Choose student or teacher role
Extend the navbar and ProtectedRoute; store the role in Clerk unsafeMetadata.

### #50 Teacher: create course form
Reuse FormField and the shared buttons; use the same course shape as data/courses.js.

### #51 Teacher: publish to backend
Add POST to backend/Routes/CourseRoutes.js; Models/coursemodel.js already accepts any fields (strict: false). The course loader picks new courses up.

### #52 First-time guide and help
Reuse the shared dialog; extend AboutPage.jsx.

### #53 HCI principles map
Point each row at real files, including reused ones such as ProtectedRouteComp and the planner components.

### #54 Wireframes, user flows and personas
Base wireframes on the routes in App.jsx and note which screens are reused and which are new.

### #55 Usability test kit
Use tag baseline-v0 for the "before" screenshots.

### #56 Final review and demo check
Walk the reused modules too: sign in, planner tabs, uploads, activity.
