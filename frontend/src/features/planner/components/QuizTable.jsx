import Button from "../../../components/ui/Button.jsx";
import Card from "../../../components/ui/Card.jsx";
import DeleteAction from "../../../components/ui/DeleteAction.jsx";
import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { formatDateReadable, formatTime12h } from "../lib/display.js";

const columns = [
    { accessorKey: "quizName", header: "Quiz reminder" },
    {
      accessorKey: "quizDate",
      header: "Date",
      cell: ({ getValue }) => formatDateReadable(getValue()),
    },
    {
      accessorKey: "quizTime",
      header: "Time",
      cell: ({ getValue }) => formatTime12h(getValue()),
    },
    {
      header: "Actions",
      cell: ({ row, table }) => (
        <div className="flex gap-2 justify-center">
          <Button variant="secondary"
            onClick={() => table.options.meta.onEdit(row.original)}

          >
            Edit
          </Button>
          <DeleteAction undoable name={row.original.quizName} actionLabel="Delete quiz reminder" onDelete={() => table.options.meta.onDelete(row.original._id)} />
        </div>
      ),
    },
];

const QuizzesTable = ({ data, onEdit, onDelete }) => {


  const table = useReactTable({
    data: data || [], // always array
    columns,
    meta: { onEdit, onDelete },
    getRowId: (row) => row._id,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Card as="div" className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[500px] border-collapse">
        <thead className="bg-gray-800 text-gray-400 text-sm uppercase tracking-wider">
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((header) => (
                <th
                  key={header.id}
                  className="py-4 px-4 border-b border-gray-700"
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
              className={i % 2 === 0 ? "bg-gray-900" : "bg-gray-800 hover:bg-gray-700"}
            >
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  className="py-4 px-4 border-b border-gray-700 text-gray-200"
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

export default QuizzesTable;
