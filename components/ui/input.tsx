import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-11 w-full rounded-lg border-[3px] border-ink bg-white px-3.5 text-sm font-semibold text-ink shadow-[3px_3px_0_0_var(--ink)] transition-shadow placeholder:text-ink/40 focus-visible:shadow-[5px_5px_0_0_var(--ink)] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
