import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";

export const Card = ({ className, ...props }: ComponentProps<"section">) => (
  <section
    className={cn("rounded-xl border border-border bg-background p-6 shadow-sm", className)}
    {...props}
  />
);
