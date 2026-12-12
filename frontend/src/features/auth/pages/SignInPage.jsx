import { ClerkLoaded, ClerkLoading, SignIn } from '@clerk/clerk-react';
import { Box, Grid, Stack, Text } from '@mantine/core';
import { useSearchParams } from 'react-router-dom';
import Page from '../../../components/ui/Page.jsx';
import Skeleton from '../../../components/ui/Skeleton.jsx';
import { getSafeReturnTo } from '../../../lib/authRedirect.js';
export default function SignInPage() {
  const [params] = useSearchParams(); const returnTo = getSafeReturnTo(params.get('redirect_url'));
  return <Page size="md"><Grid gutter="xl" align="center" py="lg"><Grid.Col span={{ base: 12, md: 5 }}><Stack gap="md"><Text fw={650} fz="1.5rem">Your next lesson is waiting.</Text><Text c="dimmed">Sign in to return to your courses, keep your progress and see today’s plan.</Text>{params.get('reason') === 'signin-required' && <Text role="status" size="sm">You’ll return to your requested page after signing in.</Text>}</Stack></Grid.Col><Grid.Col span={{ base: 12, md: 7 }}><ClerkLoading><Text role="status">Loading sign-in…</Text><Skeleton h={260} mt="md" /></ClerkLoading><ClerkLoaded><Box maw={420} mx="auto" className="auth-widget"><SignIn path="/signin" routing="path" signUpUrl={`/signup?redirect_url=${encodeURIComponent(returnTo)}`} forceRedirectUrl={returnTo} signUpForceRedirectUrl={returnTo} /></Box></ClerkLoaded></Grid.Col></Grid></Page>;
}