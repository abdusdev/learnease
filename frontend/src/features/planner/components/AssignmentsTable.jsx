import { useMemo } from 'react';
import { Group, Text } from '@mantine/core';
import { AlertTriangle, CalendarClock, Clock3, CircleHelp } from 'lucide-react';
import DataTable from '../../../components/ui/DataTable.jsx';
import RowActions from '../../../components/ui/RowActions.jsx';
import { formatDateReadable, formatTime12h } from '../lib/display.js';
import { assignmentStatus, sortAssignments } from '../lib/assignments.js';
import usePlannerClock from '../hooks/usePlannerClock.js';
const statuses = { overdue: { icon: AlertTriangle, label: 'Overdue' }, today: { icon: Clock3, label: 'Due today' }, upcoming: { icon: CalendarClock, label: 'Upcoming' }, unavailable: { icon: CircleHelp, label: 'Deadline unavailable' } };
export default function AssignmentsTable({ data, onEdit, onDelete }) {
  const rows = useMemo(() => sortAssignments(data), [data]), now = usePlannerClock();
  return <DataTable label="Assignments and deadlines" minWidth={720} rows={rows} columns={[{ key: 'assignmentName', label: 'Assignment' }, { key: 'deadline', label: 'Deadline', render: row => <><Text size="sm">{formatDateReadable(row.deadlineDate)}</Text><Text size="sm" c="dimmed">{formatTime12h(row.deadlineTime)}</Text></> }, { key: 'status', label: 'Status', render: row => { const status = statuses[assignmentStatus(row, now)], Icon = status.icon; return <Group gap={6} wrap="nowrap"><Icon size={17} aria-hidden="true" /><Text size="sm">{status.label}</Text></Group>; } }, { key: 'actions', label: 'Actions', render: row => <RowActions name={row.assignmentName} actionLabel="Delete assignment" onEdit={() => onEdit(row._id)} onDelete={() => onDelete(row._id)} /> }]} />;
}