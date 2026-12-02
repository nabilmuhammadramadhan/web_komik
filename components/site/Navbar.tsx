import { ArrowRight, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/Logo";

const links = [
  { href: "#katalog", label: "Katalog" },
  { href: "#sorotan", label: "Sorotan" },
  { href: "#fitur", label: "Fitur" },
  { href: "#komunitas", label: "Komunitas" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ink bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <Logo />

        <nav className="hidden items-center gap-7 md:flex" aria-label="Utama">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-extrabold uppercase tracking-wide text-ink/80 transition-colors hover:text-flame"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild variant="pop" size="sm" className="hidden sm:inline-flex">
            <a href="#katalog">
              Mulai Baca
              <ArrowRight className="size-4" />
            </a>
          </Button>

          <details className="relative md:hidden">
            <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-lg border-[3px] border-ink bg-white shadow-[3px_3px_0_0_var(--ink)] [&::-webkit-details-marker]:hidden">
              <Menu className="size-5" aria-hidden="true" />
              <span className="sr-only">Buka menu</span>
            </summary>
            <div className="absolute right-0 top-12 w-48 rounded-xl border-[3px] border-ink bg-paper p-2 shadow-[5px_5px_0_0_var(--ink)]">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block rounded-md px-3 py-2 text-sm font-extrabold uppercase tracking-wide hover:bg-pop"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
