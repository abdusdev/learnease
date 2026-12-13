import { lazy } from 'react';
import { createBrowserRouter, createRoutesFromElements, Navigate, Outlet, Route, RouterProvider } from 'react-router-dom';
import RouteEffects from './RouteEffects.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import RouteContent from './RouteContent.jsx';
import { ToastContainer, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Pages
import HomePage from '../features/home/pages/HomePage.jsx';
import SignInPage from '../features/auth/pages/SignInPage.jsx';
import RecommendationsPage  from '../features/recommendations/pages/RecommendationsPage.jsx';
import AboutPage from '../features/about/pages/AboutPage.jsx';
import SignUpPage from '../features/auth/pages/SignUpPage.jsx';

const PlannerPage = lazy(() => import('../features/planner/pages/PlannerPage.jsx'));
import PlannerRedirect from '../features/planner/components/PlannerRedirect.jsx';

// Components
import ApplicationShell from '../components/layout/ApplicationShell.jsx';
import ProtectedRoute from '../components/layout/ProtectedRoute.jsx';
import RoleGate from '../components/layout/RoleGate.jsx';
import UndoDeleteProvider from '../components/ui/UndoDeleteProvider.jsx';
import ClassNotification from '../features/planner/components/Notification.jsx';
import FirstTimeGuide from '../features/help/components/FirstTimeGuide.jsx';
import Courselist from '../features/courses/components/CourseList.jsx';
const CoursePage = lazy(() => import('../features/courses/pages/CoursePage.jsx'));
const MyLearningPage = lazy(() => import('../features/learning/pages/MyLearningPage.jsx'));
const LessonPlayerPage = lazy(() => import('../features/learning/pages/LessonPlayerPage.jsx'));
const CourseQuizPage = lazy(() => import('../features/learning/pages/CourseQuizPage.jsx'));
const CertificatePage = lazy(() => import('../features/learning/pages/CertificatePage.jsx'));
const RolePage = lazy(() => import('../features/auth/pages/RolePage.jsx'));
const TeachPage = lazy(() => import('../features/teaching/pages/TeachPage.jsx'));

function AppLayout() {
  return (
    <UndoDeleteProvider>
      <ClassNotification>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <RouteEffects />
      <RoleGate><ApplicationShell>
      <FirstTimeGuide />
   
      <Outlet />
      </ApplicationShell></RoleGate>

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
      </ClassNotification>
    </UndoDeleteProvider>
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
        <Route path="/my-learning" element={<ProtectedRoute role="student"><RouteContent><MyLearningPage /></RouteContent></ProtectedRoute>} />
        <Route path="/role" element={<ProtectedRoute allowUnassigned><RouteContent><RolePage /></RouteContent></ProtectedRoute>} />
        <Route path="/teach" element={<Navigate to="/teacher" replace />} />
        <Route path="/teacher" element={<ProtectedRoute role="teacher"><RouteContent><TeachPage /></RouteContent></ProtectedRoute>} />
        <Route path="/learn/:courseId/:lectureId" element={<ProtectedRoute role="student"><RouteContent><LessonPlayerPage /></RouteContent></ProtectedRoute>} />
        <Route path="/quiz/:courseId" element={<ProtectedRoute role="student"><RouteContent><CourseQuizPage /></RouteContent></ProtectedRoute>} />
        <Route path="/certificate/:courseId" element={<ProtectedRoute role="student"><RouteContent><CertificatePage /></RouteContent></ProtectedRoute>} />
        <Route path="/timetable" element={<PlannerRedirect tab="timetable" />} />
        <Route path="/recommendations" element={<ProtectedRoute role="student"><RecommendationsPage /></ProtectedRoute>} />
        <Route path="/assignments" element={<PlannerRedirect tab="assignments" />} />
        <Route path="/quizzes" element={<PlannerRedirect tab="reminders" />} />
        <Route path="/attendance" element={<PlannerRedirect tab="activity" />} />
        <Route path="/uploads" element={<PlannerRedirect tab="files" />} />
        <Route path="/planner" element={<ProtectedRoute role="student"><RouteContent><PlannerPage /></RouteContent></ProtectedRoute>} />

        {/* Catch-all redirect */}
        <Route path="*" element={<NotFoundPage />} />
  </Route>
));

export default function App() {
  return <RouterProvider router={router} />;
}
