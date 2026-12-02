import { Camera, Code, MessageCircle, Play } from "lucide-react";

import { Logo } from "@/components/site/Logo";

const columns = [
  {
    title: "Jelajahi",
    links: [
      { label: "Katalog", href: "#katalog" },
      { label: "Sorotan", href: "#sorotan" },
      { label: "Fitur", href: "#fitur" },
      { label: "Komunitas", href: "#komunitas" },
    ],
  },
  {
    title: "Kreator",
    links: [
      { label: "Kirim Naskah", href: "#komunitas" },
      { label: "Panduan Kreator", href: "#fitur" },
      { label: "Program Royalti", href: "#fitur" },
    ],
  },
  {
    title: "Ikuti",
    links: [
      { label: "Instagram", href: "#komunitas" },
      { label: "X / Twitter", href: "#komunitas" },
      { label: "YouTube", href: "#komunitas" },
    ],
  },
];

const socials = [
  { label: "Instagram", icon: Camera },
  { label: "X / Twitter", icon: MessageCircle },
  { label: "YouTube", icon: Play },
  { label: "GitHub", icon: Code },
];

export function Footer() {
  return (
    <footer className="border-t-[6px] border-pop bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:px-8">
        <div>
          <Logo className="text-paper" />
          <p className="mt-4 max-w-xs text-sm font-medium leading-relaxed text-paper/60">
            Panggung komik lokal Indonesia. Dibaca gratis, digambar dengan
            sepenuh hati, dirilis tiap Jumat.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href="#komunitas"
                aria-label={social.label}
                className="grid size-9 place-items-center rounded-lg border-2 border-paper/30 text-paper/70 transition-colors hover:border-pop hover:bg-pop hover:text-ink"
              >
                <social.icon className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="font-display text-lg tracking-widest text-pop">
              {column.title}
            </h3>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm font-semibold text-paper/65 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-paper/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-[11px] font-semibold text-paper/45 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>© 2026 KomikVerse. Semua panel milik kreatornya.</p>
          <p>Dibangun dengan Next.js 16 · shadcn/ui · Motion · Lucide</p>
        </div>
      </div>
    </footer>
  );
}
