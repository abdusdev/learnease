import { useEffect } from 'react';
import { AppShell, Anchor, Box, Burger, Divider, Drawer, Group, NavLink, ScrollArea, Stack, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useUser, UserButton } from '@clerk/clerk-react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookOpen, GraduationCap, Lightbulb, CalendarDays, ClipboardList, Files, Bell, Activity, Presentation, Info, CircleHelp } from 'lucide-react';
import Button from '../ui/Button.jsx';
import TextSizeControl from '../ui/TextSizeControl.jsx';
import { userRole } from '../../lib/userRole.js';
import usePageTitle from '../../hooks/usePageTitle.js';
const learn = [['Dashboard', '/', LayoutDashboard], ['Courses', '/courselist', BookOpen], ['My Learning', '/my-learning', GraduationCap], ['Study tips', '/recommendations', Lightbulb]];
const planner = [['Timetable', 'timetable', CalendarDays], ['Assignments', 'assignments', ClipboardList], ['Files', 'files', Files], ['Reminders', 'reminders', Bell], ['Activity', 'activity', Activity]];
function Brand() { return <Anchor component={Link} to="/" c="var(--le-ink)" fw={700} fz="lg" underline="never" style={{ minHeight: 44, display: 'inline-flex', alignItems: 'center', gap: 10 }}><GraduationCap size={26} color="var(--le-accent)" aria-hidden="true" />LearnEase</Anchor>; }
function Sidebar({ close }) {
  const { user } = useUser(); const teacher = userRole(user) === 'teacher'; const location = useLocation(); const activeTab = new URLSearchParams(location.search).get('tab') || 'timetable';
  function item(label, path, Icon, active) { return <NavLink key={path} component={Link} to={path} label={label} leftSection={<Icon size={18} aria-hidden="true" />} active={active} aria-current={active ? 'page' : undefined} onClick={close} />; }
  return <Stack h="100%" gap={0}><Box px="lg" py="sm"><Brand /></Box><Divider /><ScrollArea flex={1} offsetScrollbars><Stack component="nav" aria-label="Sidebar" gap="lg" p="sm">
    <Box><Text size="xs" fw={650} c="dimmed" px="sm" mb={4}>LEARN</Text>{(teacher ? learn.slice(0, 2) : learn).map(([label, path, Icon]) => item(label, path, Icon, (location.pathname === path || (path === '/courselist' && location.pathname.startsWith('/course-page/')) || (path === '/my-learning' && /^\/(learn|quiz|certificate)\//.test(location.pathname)))))}</Box>
    {!teacher && <Box><Text size="xs" fw={650} c="dimmed" px="sm" mb={4}>PLANNER</Text>{planner.map(([label, tab, Icon]) => item(label, `/planner?tab=${tab}`, Icon, location.pathname === '/planner' && activeTab === tab))}</Box>}
    {userRole(user) === 'teacher' && <Box><Text size="xs" fw={650} c="dimmed" px="sm" mb={4}>TEACH</Text>{item('Your courses', '/teacher', Presentation, location.pathname === '/teacher')}</Box>}
    {item('About', '/about', Info, location.pathname === '/about')}
  </Stack></ScrollArea><Divider /><Stack p="sm" gap={4}>
    <Group gap="sm" px="sm" py={4} wrap="nowrap"><UserButton afterSignOutUrl="/" /><Box style={{ minWidth: 0 }}><Text size="sm" fw={600} truncate>{user?.fullName || user?.firstName || 'Your account'}</Text><Text size="xs" c="dimmed">{userRole(user) === 'teacher' ? 'Teacher' : 'Student'}</Text></Box></Group>
    <NavLink component="button" type="button" label="Quick guide" leftSection={<CircleHelp size={18} aria-hidden="true" />} onClick={() => { close(); window.dispatchEvent(new Event('learnease:open-guide')); }} />
    <Box px="sm" pt="xs"><TextSizeControl /></Box>
  </Stack></Stack>;
}
function SignedInShell({ children }) {
  const [opened, { open, close }] = useDisclosure(false); const location = useLocation(); const title = usePageTitle();
  useEffect(() => { close(); }, [location.key, close]);
  return <AppShell layout="alt" header={{ height: 64 }} navbar={{ width: 248, breakpoint: 'md', collapsed: { mobile: true } }} padding={0}>
    <AppShell.Header><Group h="100%" px={{ base: 'md', sm: 'xl' }} gap="sm" wrap="nowrap"><Burger hiddenFrom="md" opened={opened} onClick={open} aria-label="Open navigation" size="sm" style={{ minHeight: 44, minWidth: 44 }} /><Text fw={550} size="sm" truncate>{title}</Text></Group></AppShell.Header>
    <AppShell.Navbar visibleFrom="md"><Sidebar close={close} /></AppShell.Navbar>
    <Drawer opened={opened} onClose={close} title="Navigation" size="min(320px, 100vw)" padding="md" hiddenFrom="md"><Box h="calc(100dvh - 80px)"><Sidebar close={close} /></Box></Drawer>
    <AppShell.Main component="div">{children}</AppShell.Main>
  </AppShell>;
}
function PublicShell({ children }) {
  const { pathname } = useLocation(); const authPage = pathname.startsWith('/signin') || pathname.startsWith('/signup');
  return <><Box component="header" bg="white" style={{ borderBottom: '1px solid var(--le-border)' }}><Group maw={1200} mx="auto" px="md" py="sm" justify="space-between" gap="sm"><Brand /><Group gap="xs"><Button to="/courselist" variant="subtle">Courses</Button><Button to="/about" variant="subtle">About</Button>{!authPage && <Button to="/signin">Sign in</Button>}</Group></Group></Box>{children}<Box component="footer" maw={1200} mx="auto" p="xl" style={{ borderTop: '1px solid var(--le-border)' }}><Group justify="space-between"><Text size="sm" c="dimmed">LearnEase · Learn at your pace.</Text><TextSizeControl /></Group></Box></>;
}
export default function ApplicationShell({ children }) {
  const { isSignedIn, user } = useUser();
  if (isSignedIn && !userRole(user)) return <><Box component="header" p="md"><Group justify="space-between"><Brand /><UserButton afterSignOutUrl="/" /></Group></Box>{children}</>;
  return isSignedIn ? <SignedInShell>{children}</SignedInShell> : <PublicShell>{children}</PublicShell>;
}