import { type ComponentProps, useId } from "react";

import { cn } from "../../lib/cn.ts";

export const Input = ({
  label,
  className,
  id,
  ...props
}: ComponentProps<"input"> & { label?: string }) => {
  const fallbackId = useId();
  const inputId = id ?? fallbackId;
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={cn(
          "h-10 rounded-lg border border-zinc-300 bg-white px-4 text-sm outline-none transition placeholder:text-zinc-400 focus:border-accent focus:ring-2 focus:ring-accent/20 dark:border-zinc-700 dark:bg-zinc-950",
          className,
        )}
        {...props}
      />
    </div>
  );
};
