import { useUser } from '@clerk/clerk-react';
import { Navigate, useLocation } from 'react-router-dom';
import { userRole } from '../../lib/userRole.js';
import Page from '../ui/Page.jsx';
import Skeleton from '../ui/Skeleton.jsx';

export default function RoleGate({ children }) {
  const { isLoaded, isSignedIn, user } = useUser();
  const location = useLocation();
  if (!isLoaded) return <Page><p role="status">Checking your account…</p><Skeleton h={100} /></Page>;
  if (isSignedIn && !userRole(user) && location.pathname !== '/role') {
    const destination = `${location.pathname}${location.search}${location.hash}`;
    return <Navigate to={`/role?redirect_url=${encodeURIComponent(destination)}`} replace />;
  }
  return children;
}