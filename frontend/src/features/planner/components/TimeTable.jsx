import { useMemo } from 'react';
import DataTable from '../../../components/ui/DataTable.jsx';
import RowActions from '../../../components/ui/RowActions.jsx';
import { sortStudySlots } from '../lib/studySlots.js';
import { formatTime12h } from '../lib/display.js';
export default function TimeTable({ data, onEdit, onDelete }) {
  const rows = useMemo(() => sortStudySlots(data), [data]);
  return <DataTable label="Your weekly study slots" minWidth={620} rows={rows} columns={[{ key: 'subject', label: 'Subject' }, { key: 'day', label: 'Day' }, { key: 'time', label: 'Time', render: row => formatTime12h(row.time) }, { key: 'actions', label: 'Actions', render: row => <RowActions name={row.subject} actionLabel="Delete study slot" onEdit={() => onEdit(row._id)} onDelete={() => onDelete(row._id)} /> }]} />;
}