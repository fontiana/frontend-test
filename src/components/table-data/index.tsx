import { getCoreRowModel, useReactTable, flexRender, ColumnDef } from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "../ui/table";
import { Button } from "../ui/button";
import { CirclePlus, Save } from "lucide-react";
import { useSymbolInfoContext } from "../../contexts/symbol-info-context";

type SymbolInfo = {
  symbol: string;
  lastPrice: string;
  bidPrice: string;
  askPrice: string;
  priceChange: string;
}

const tableColumns: ColumnDef<SymbolInfo>[] = [
  {
    accessorKey: "symbol",
    header: "Symbol"
  },
  {
    accessorKey: "lastPrice",
    header: "Last Price"
  },
  {
    accessorKey: "bidPrice",
    header: "Bid Price"
  },
  {
    accessorKey: "askPrice",
    header: "Ask Price"
  },
  {
    accessorKey: "priceChange",
    header: "Price Change"
  },
]

export function TableData() {
  const {symbolsData, handleCreatedLists, selectValue, handleSaveEdit} = useSymbolInfoContext()

  const table = useReactTable({
    data: symbolsData,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel()
  });
  //console.log(symbolsData);

  return (
    <>
    <div className="space-y-4 min-[370px]:flex min-[370px]:justify-between min-[370px]:items-center">
      <h1 className="text-2xl font-bold">List of symbols</h1>
      {
        selectValue ? (
          <Button className="w-full justify-center flex gap-2 min-[370px]:w-auto" onClick={handleSaveEdit}>
            <Save />
            Save edit 
          </Button>
        ): (
          <Button className="w-full justify-center flex gap-2 min-[370px]:w-auto" onClick={handleCreatedLists}>
            <CirclePlus /> 
            New list
          </Button>
        )
      }
      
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
                colSpan={tableColumns.length}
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