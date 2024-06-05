import { tv } from "tailwind-variants";

export const CheckboxStyles = tv({
  slots: {
    base: "peer h-5 w-5 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
    indicator: "flex items-center justify-center text-current"
  }
})