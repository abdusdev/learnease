import { useUser } from '@clerk/clerk-react';
import { Navigate, useLocation } from 'react-router-dom';
import { Text } from '@mantine/core';
import { userRole } from '../../lib/userRole.js';
import Page from '../ui/Page.jsx';
import PageHeader from '../ui/PageHeader.jsx';
import Skeleton from '../ui/Skeleton.jsx';
import Button from '../ui/Button.jsx';
export default function ProtectedRoute({ children, role, allowUnassigned = false }) {
  const { isLoaded, isSignedIn, user } = useUser(); const location = useLocation();
  const destination = `${location.pathname}${location.search}${location.hash}`;
  if (!isLoaded) return <Page><Text role="status">Checking your sign-in…</Text><Skeleton h={120} mt="lg" /></Page>;
  if (!isSignedIn) return <Navigate to={`/signin?reason=signin-required&redirect_url=${encodeURIComponent(destination)}`} replace />;
  const current = userRole(user);
  if (!current && !allowUnassigned) return <Navigate to={`/role?redirect_url=${encodeURIComponent(destination)}`} replace />;
  if (role && current !== role) return <Page size="sm"><PageHeader title={role === 'student' ? 'Student page' : 'Teacher page'} description={`This page is for ${role === 'student' ? 'students' : 'teachers'}. Your account is a ${current} account.`} /><Button to="/">Back to dashboard</Button></Page>;
  return children;
}