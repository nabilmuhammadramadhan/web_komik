import Link from "next/link";
import { Zap } from "lucide-react";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2.5", className)}
      aria-label="KomikVerse — beranda"
    >
      <span className="grid size-9 -rotate-6 place-items-center rounded-md border-[3px] border-ink bg-pop transition-transform group-hover:rotate-0">
        <Zap className="size-5 fill-ink text-ink" aria-hidden="true" />
      </span>
      <span className="font-display text-2xl leading-none tracking-wider">
        Komik<span className="text-flame">Verse</span>
      </span>
    </Link>
  );
}
