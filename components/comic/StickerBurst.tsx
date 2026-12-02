import * as React from "react";

import { cn } from "@/lib/utils";

export function StickerBurst({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "burst grid size-24 place-items-center bg-flame p-5 text-center font-display text-base leading-[1.05] tracking-wide text-paper drop-shadow-[3px_3px_0_var(--ink)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
