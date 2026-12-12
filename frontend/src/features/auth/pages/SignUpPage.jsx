import { ClerkLoaded, ClerkLoading, SignUp } from '@clerk/clerk-react';
import { Box, Grid, Stack, Text } from '@mantine/core';
import { useSearchParams } from 'react-router-dom';
import Page from '../../../components/ui/Page.jsx';
import Skeleton from '../../../components/ui/Skeleton.jsx';
import { getSafeReturnTo } from '../../../lib/authRedirect.js';
export default function SignUpPage() {
  const [params] = useSearchParams(); const returnTo = getSafeReturnTo(params.get('redirect_url'));
  return <Page size="md"><Grid gutter="xl" align="center" py="lg"><Grid.Col span={{ base: 12, md: 5 }}><Stack gap="md"><Text fw={650} fz="1.5rem">Make room for learning.</Text><Text c="dimmed">Create an account to enrol, save your place and build a study routine.</Text><Text size="sm" c="dimmed">Your learning progress stays in this browser for your account.</Text></Stack></Grid.Col><Grid.Col span={{ base: 12, md: 7 }}><ClerkLoading><Text role="status">Loading sign-up…</Text><Skeleton h={260} mt="md" /></ClerkLoading><ClerkLoaded><Box maw={420} mx="auto" className="auth-widget"><SignUp path="/signup" routing="path" signInUrl={`/signin?redirect_url=${encodeURIComponent(returnTo)}`} forceRedirectUrl={returnTo} signInForceRedirectUrl={returnTo} /></Box></ClerkLoaded></Grid.Col></Grid></Page>;
}