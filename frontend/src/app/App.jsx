import { lazy } from 'react';
import { createBrowserRouter, createRoutesFromElements, Outlet, Route, RouterProvider } from 'react-router-dom';
import RouteEffects from './RouteEffects.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import RouteContent from './RouteContent.jsx';
import { ToastContainer, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Pages
import HomePage from '../features/home/pages/HomePage.jsx';
import TimeTablePage from '../features/planner/pages/TimeTablePage.jsx';
import UploadPage from '../features/uploads/pages/UploadsPage.jsx';
import SignInPage from '../features/auth/pages/SignInPage.jsx';
import RecommendationsPage  from '../features/recommendations/pages/RecommendationsPage.jsx';
import AboutPage from '../features/about/pages/AboutPage.jsx';
import AssignmentsPage from '../features/planner/pages/AssignmentsPage.jsx';
import QuizzesPage from '../features/planner/pages/QuizzesPage.jsx';
import Attendance from '../features/planner/pages/AttendancePage.jsx';
import SignUpPage from '../features/auth/pages/SignUpPage.jsx';

// Components
import Navbar from '../components/layout/Navbar.jsx';
import ProtectedRoute from '../components/layout/ProtectedRoute.jsx';
import Footer from '../components/layout/Footer.jsx';
import Courselist from '../features/courses/components/CourseList.jsx';
const CoursePage = lazy(() => import('../features/courses/pages/CoursePage.jsx'));
const MyLearningPage = lazy(() => import('../features/learning/pages/MyLearningPage.jsx'));
const LessonPlayerPage = lazy(() => import('../features/learning/pages/LessonPlayerPage.jsx'));
const CourseQuizPage = lazy(() => import('../features/learning/pages/CourseQuizPage.jsx'));
const CertificatePage = lazy(() => import('../features/learning/pages/CertificatePage.jsx'));

function AppLayout() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <RouteEffects />
      <Navbar />
   
      <Outlet />
      <Footer />

      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        toastStyle={{ marginTop: '65px' }}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Slide}
      />
    </>
  );
}

// A data router enables useBlocker for quiz leave confirmation, including Back/Forward.
// The existing paths, route guards and shared layout are preserved.
const router = createBrowserRouter(createRoutesFromElements(
  <Route element={<AppLayout />}>
        {/* Public routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/signin/*" element={<SignInPage />} />
        <Route path="/signup/*" element={<SignUpPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/courselist" element={<Courselist />} />
        <Route path="/course-page/:id" element={<RouteContent><CoursePage /></RouteContent>} />

        {/* Pages that need a signed-in user share the same loading and redirect behavior. */}
        <Route path="/my-learning" element={<ProtectedRoute><RouteContent><MyLearningPage /></RouteContent></ProtectedRoute>} />
        <Route path="/learn/:courseId/:lectureId" element={<ProtectedRoute><RouteContent><LessonPlayerPage /></RouteContent></ProtectedRoute>} />
        <Route path="/quiz/:courseId" element={<ProtectedRoute><RouteContent><CourseQuizPage /></RouteContent></ProtectedRoute>} />
        <Route path="/certificate/:courseId" element={<ProtectedRoute><RouteContent><CertificatePage /></RouteContent></ProtectedRoute>} />
        <Route path="/timetable" element={<ProtectedRoute><TimeTablePage /></ProtectedRoute>} />
        <Route path="/recommendations" element={<ProtectedRoute><RecommendationsPage /></ProtectedRoute>} />
        <Route path="/assignments" element={<ProtectedRoute><AssignmentsPage /></ProtectedRoute>} />
        <Route path="/quizzes" element={<ProtectedRoute><QuizzesPage /></ProtectedRoute>} />
        <Route path="/attendance" element={<ProtectedRoute><Attendance /></ProtectedRoute>} />
        <Route
          path="/uploads"
          element={
            <ProtectedRoute>
              <UploadPage />
            </ProtectedRoute>
          }
        />

        {/* Catch-all redirect */}
        <Route path="*" element={<NotFoundPage />} />
  </Route>
));

export default function App() {
  return <RouterProvider router={router} />;
}
