import * as React from "react";

import { cn } from "@/lib/utils";

export function SpeechBubble({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative rounded-xl border-[3px] border-ink bg-white px-4 py-2 font-display text-lg leading-[1.05] tracking-wide text-ink shadow-[4px_4px_0_0_var(--ink)]",
        className,
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className="absolute -bottom-[9px] left-7 size-4 rotate-45 border-b-[3px] border-r-[3px] border-ink bg-white"
      />
    </div>
  );
}
