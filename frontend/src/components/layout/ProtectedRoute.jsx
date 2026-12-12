import { useUser } from "@clerk/clerk-react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { userRole } from '../../lib/userRole.js';

const ProtectedRoute = ({ children, role }) => {
  const { isLoaded, isSignedIn, user } = useUser();
  const location = useLocation();

  if (!isLoaded) {
    return (
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-[#070229] px-4 pb-12 pt-28 text-center text-white" aria-busy="true">
        <p role="status">Checking your sign-in…</p>
        <Link to="/" className="mt-4 inline-flex min-h-11 items-center rounded px-3 underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          Back to home
        </Link>
      </main>
    );
  }

  if (!isSignedIn) {
    const returnTo = `${location.pathname}${location.search}${location.hash}`;
    return <Navigate to={`/signin?reason=signin-required&redirect_url=${encodeURIComponent(returnTo)}`} replace />;
  }

  if (role && userRole(user) !== role) return <main id="main-content" tabIndex={-1} className="min-h-screen px-4 pb-12 pt-28"><h1 className="text-page-title font-bold">Choose your role</h1><p className="my-4">Choose Teacher to use this workspace.</p><Link to="/role" className="inline-flex min-h-11 items-center rounded px-3 underline">Choose role</Link><Link to="/" className="inline-flex min-h-11 items-center rounded px-3 underline">Back to home</Link></main>;
  return children;
};
 
export default ProtectedRoute;
