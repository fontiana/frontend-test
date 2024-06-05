import { tv } from "tailwind-variants";

export const SelectStyles = {
  Trigger: tv({
    base: "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1"
  }),
  ScrollButton: tv({
    base: "flex cursor-default items-center justify-center py-1"
  }),
  Content: tv({
    base: "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-background text-background-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
    variants: {
      position: {
        popper: "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        "item-aligned": ""
      }
    }
  }),
  Viewport: tv({
    base: "p-1",
    variants: {
      position: {
        popper: "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]",
        "item-aligned": ""
      }
    }
  }),
  Label: tv({
    base: "py-1.5 pl-8 pr-2 text-sm font-semibold"
  }),
  Item: tv({
    base: "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
  }),
  Separator: tv({
    base: "-mx-1 my-1 h-px bg-muted"
  })
}