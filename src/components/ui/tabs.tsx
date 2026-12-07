import { type ReactNode, useId, useState } from "react";

import { cn } from "../../lib/cn.ts";

export const Tabs = ({
  tabs,
  className,
}: {
  tabs: { label: string; content: ReactNode }[];
  className?: string;
}) => {
  const [active, setActive] = useState(0);
  const id = useId();

  return (
    <div className={className}>
      <div role="tablist" className="flex gap-2 border-b border-zinc-200 dark:border-zinc-800">
        {tabs.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={active === index}
            aria-controls={`${id}-panel-${index}`}
            onClick={() => setActive(index)}
            className={cn(
              "-mb-px border-b-2 px-4 py-2 text-sm font-medium transition",
              active === index
                ? "border-accent text-zinc-900 dark:text-zinc-100"
                : "border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {tabs.map(({ label, content }, index) => (
        <div
          key={label}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={active !== index}
          className="pt-4"
        >
          {content}
        </div>
      ))}
    </div>
  );
};
