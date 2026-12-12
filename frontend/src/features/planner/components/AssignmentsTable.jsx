import Button from "../../../components/ui/Button.jsx";
import Card from "../../../components/ui/Card.jsx";
import DeleteAction from "../../../components/ui/DeleteAction.jsx";
import { formatDateReadable, formatTime12h } from "../lib/display.js";
import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useMemo } from "react";
import { AlertTriangle, CalendarClock, Clock3, CircleHelp } from "lucide-react";
import { assignmentStatus, sortAssignments } from "../lib/assignments.js";
import usePlannerClock from "../hooks/usePlannerClock.js";

const statuses = {
  overdue: { icon: AlertTriangle, label: "Overdue", style: "text-red-200" },
  today: { icon: Clock3, label: "Due today", style: "text-amber-200" },
  upcoming: { icon: CalendarClock, label: "Upcoming", style: "text-muted" },
  unavailable: { icon: CircleHelp, label: "Deadline unavailable", style: "text-muted" },
};

const columns = [
    { accessorKey: "assignmentName", header: "Assignment" },
    {
      id: "status", header: "Status",
      cell: ({ row, table }) => {
        const status = statuses[assignmentStatus(row.original, table.options.meta.now)];
        const Icon = status.icon;
        return <span className={`inline-flex items-center gap-2 font-semibold ${status.style}`}><Icon size={20} className="shrink-0" aria-hidden="true" />{status.label}</span>;
      },
    },
    { 
      accessorKey: "deadlineDate", 
      header: "Deadline Date",
      cell: ({ getValue }) => formatDateReadable(getValue())
    },
    { 
      accessorKey: "deadlineTime", 
      header: "Deadline Time",
      cell: ({ getValue }) => formatTime12h(getValue())
    },
    {
      header: "Actions",
      cell: ({ row, table }) => (
        <div className="flex gap-2 justify-center">
          <Button variant="secondary" onClick={() => table.options.meta.onEdit(row.original._id)}>Edit</Button>
          <DeleteAction undoable name={row.original.assignmentName} actionLabel="Delete assignment" onDelete={() => table.options.meta.onDelete(row.original._id)} />
        </div>
      ),
    },
];

const AssignmentsTable = ({ data, onEdit, onDelete }) => {
  const sorted = useMemo(() => sortAssignments(data), [data]);
  const now = usePlannerClock();


  const table = useReactTable({ data: sorted, columns, meta: { now, onEdit, onDelete }, getRowId: (row) => row._id, getCoreRowModel: getCoreRowModel() });

  return (
    <Card as="div" className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[650px] border-collapse">
        <thead className="bg-gray-800 text-gray-400 text-sm uppercase tracking-wider">
          {table.getHeaderGroups().map(hg => (
            <tr key={hg.id}>
              {hg.headers.map(header => (
                <th key={header.id} className="py-4 px-4 border-b border-gray-700">{flexRender(header.column.columnDef.header)}</th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row, i) => (
            <tr key={row.id} className={i % 2 === 0 ? "bg-gray-900" : "bg-gray-800 hover:bg-gray-700"}>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className="py-4 px-4 border-b border-gray-700 text-gray-200">{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
};

export default AssignmentsTable;
