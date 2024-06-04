import { ColumnDef } from "@tanstack/react-table";

type SymbolInfo = {
  symbol: string;
  lastPrice: number;
  bidPrice: number;
  askPrice: number;
  priceChange: number;
}

export const columns: ColumnDef<SymbolInfo>[] = [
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