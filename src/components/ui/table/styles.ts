import { tv } from "tailwind-variants";

export const TableStyles = tv({
  slots: {
    base: "w-full caption-bottom text-sm",
    header: "[&_tr]:border-b",
    body: "[&_tr:last-child]:border-0",
    footer: "bg-primary font-medium text-primary-foreground",
    row: "border-b border-border transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
    head: "h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
    cell: "max-w-full whitespace-nowrap p-4 align-middle [&:has([role=checkbox])]:pr-0",
    caption: "mt-4 text-sm text-muted-foreground"
  },
})