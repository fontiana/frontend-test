import { getCoreRowModel, useReactTable, flexRender } from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "../ui/table";
import { columns } from "./columns";
import { Button } from "../ui/button";
import { CirclePlus } from "lucide-react";

export function TableData() {

  const table = useReactTable({
    data: [],
    columns: columns,
    getCoreRowModel: getCoreRowModel()
  });

  return (
    <>
    <div className="space-y-4 min-[370px]:flex min-[370px]:justify-between min-[370px]:items-center">
      <h1 className="text-2xl font-bold">List of symbols</h1>
      <Button className="w-full justify-center flex gap-2 min-[370px]:w-auto">
        <CirclePlus /> 
        New list
      </Button>
    </div>

    <Table>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => {
              return (
                <TableHead key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </TableHead>
              )
            })}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {
          table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
              >
                {
                  row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {
                        flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )
                      }
                    </TableCell>
                  ))
                }
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="h-24 text-center"
              >
                Sem nenhum dado
              </TableCell>
            </TableRow>
          )
        }
      </TableBody>
    </Table>
    </>
  )
}