import { Stack, Text } from '@mantine/core';
import { MapPinOff } from 'lucide-react';
import Page from '../components/ui/Page.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Button from '../components/ui/Button.jsx';
export default function NotFoundPage() { return <Page size="sm"><Stack gap="lg" py="xl"><MapPinOff size={32} color="var(--le-muted)" aria-hidden="true" /><PageHeader title="Page not found" description="This address may have changed. Return to your starting point and try again." /><div><Button to="/">Back to start</Button></div><Text size="sm" c="dimmed">Your saved learning has not changed.</Text></Stack></Page>; }