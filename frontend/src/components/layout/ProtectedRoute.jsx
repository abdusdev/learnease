import { useUser } from '@clerk/clerk-react';
import { Navigate, useLocation } from 'react-router-dom';
import { Text } from '@mantine/core';
import { userRole } from '../../lib/userRole.js';
import Page from '../ui/Page.jsx';
import PageHeader from '../ui/PageHeader.jsx';
import Skeleton from '../ui/Skeleton.jsx';
import Button from '../ui/Button.jsx';
export default function ProtectedRoute({ children, role }) {
  const { isLoaded, isSignedIn, user } = useUser(); const location = useLocation();
  if (!isLoaded) return <Page><Text role="status">Checking your sign-in…</Text><Skeleton h={120} mt="lg" /></Page>;
  if (!isSignedIn) return <Navigate to={`/signin?reason=signin-required&redirect_url=${encodeURIComponent(`${location.pathname}${location.search}${location.hash}`)}`} replace />;
  if (role && userRole(user) !== role) return <Page size="sm"><PageHeader title="Choose your role" description="Choose Teacher to open the teaching workspace. You can keep using all learning tools." /><Button to="/role">Choose role</Button></Page>;
  return children;
}