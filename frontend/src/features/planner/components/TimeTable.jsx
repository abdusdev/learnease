import Button from "../../../components/ui/Button.jsx";
import { useMemo } from "react";
import { sortStudySlots } from "../lib/studySlots.js";
import Card from "../../../components/ui/Card.jsx";
import DeleteAction from "../../../components/ui/DeleteAction.jsx";
import { formatTime12h } from "../lib/display.js";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

const columns = [
    { accessorKey: "subject", header: "Subject" },
    { accessorKey: "day", header: "Day" },
    {
      accessorKey: "time",
      header: "Time",
      cell: ({ getValue }) => formatTime12h(getValue()) //  12h format
    },
    {
      header: "Actions",
      cell: ({ row, table }) => (
        <div className="flex gap-2 justify-center">
          <Button variant="secondary"
            onClick={() => table.options.meta.onEdit(row.original._id)}

          >
            Edit
          </Button>
          <DeleteAction undoable name={row.original.subject} actionLabel="Delete study slot" onDelete={() => table.options.meta.onDelete(row.original._id)} />
        </div>
      ),
    },
];

const TimeTable = ({ data, onDelete, onEdit }) => {
  const sorted = useMemo(() => sortStudySlots(data), [data]);



  const table = useReactTable({
    data: sorted,
    columns,
    meta: { onEdit, onDelete },
    getRowId: (row) => row._id,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Card as="div" className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[500px] border-collapse">
        <thead className="bg-surface text-muted text-sm uppercase tracking-wider">
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((header) => (
                <th
                  key={header.id}
                  className="py-4 px-4 border-b border-outline"
                >
                  {flexRender(header.column.columnDef.header)}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row, i) => (
            <tr
              key={row.id}
              className={i % 2 === 0 ? "bg-surface" : "bg-surface hover:bg-gray-700"}
            >
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  className="py-4 px-4 border-b border-outline text-ink"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
};

export default TimeTable;
