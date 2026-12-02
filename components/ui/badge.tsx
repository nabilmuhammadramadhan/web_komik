import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border-2 border-ink px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-widest",
  {
    variants: {
      variant: {
        default: "bg-ink text-paper",
        pop: "bg-pop text-ink",
        flame: "bg-flame text-paper",
        sky: "bg-sky text-ink",
        outline: "bg-white/80 text-ink",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
