import DataTable from '../../../components/ui/DataTable.jsx';
import RowActions from '../../../components/ui/RowActions.jsx';
import { formatDateReadable, formatTime12h } from '../lib/display.js';
export default function QuizTable({ data, onEdit, onDelete }) {
  return <DataTable label="Saved quiz reminders" minWidth={620} rows={data} columns={[{ key: 'quizName', label: 'Reminder' }, { key: 'quizDate', label: 'Date', render: row => formatDateReadable(row.quizDate) }, { key: 'quizTime', label: 'Time', render: row => formatTime12h(row.quizTime) }, { key: 'actions', label: 'Actions', render: row => <RowActions name={row.quizName} actionLabel="Delete quiz reminder" onEdit={() => onEdit(row)} onDelete={() => onDelete(row._id)} /> }]} />;
}