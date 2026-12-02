import * as React from "react";

import { cn } from "@/lib/utils";

export function MovingBorder({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border-[3px] border-ink p-[3px] shadow-[8px_8px_0_0_var(--ink)]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="animate-border-spin absolute inset-[-120%] bg-[conic-gradient(from_0deg,var(--pop),var(--flame),var(--sky),var(--pop))]"
      />
      <div className="relative rounded-[21px] bg-paper">{children}</div>
    </div>
  );
}
