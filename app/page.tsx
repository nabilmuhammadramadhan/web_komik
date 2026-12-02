import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BookOpenText,
  CalendarClock,
  Palette,
  Sparkles,
  Smartphone,
  Users,
  Zap,
} from "lucide-react";

import { GenreMarquee } from "@/components/aceternity/Marquee";
import { MovingBorder } from "@/components/aceternity/MovingBorder";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { SpeechBubble } from "@/components/comic/SpeechBubble";
import { StickerBurst } from "@/components/comic/StickerBurst";
import { ComicCard } from "@/components/site/ComicCard";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { comics } from "@/lib/comics";

const stats = [
  { value: "1.200+", label: "Judul komik" },
  { value: "85", label: "Kreator lokal" },
  { value: "240rb", label: "Pembaca aktif" },
];

const features = [
  {
    title: "Baca Gratis",
    description:
      "Chapter pertama semua judul terbuka tanpa login, selamanya.",
    icon: BookOpenText,
    accent: "bg-pop",
  },
  {
    title: "Kreator Lokal",
    description:
      "85 seniman Indonesia dengan gaya gambar yang beda-beda. Semua dibayar.",
    icon: Palette,
    accent: "bg-sky",
  },
  {
    title: "Update Tiap Jumat",
    description:
      "Chapter baru rilis rutin, plus edisi spesial di akhir bulan.",
    icon: CalendarClock,
    accent: "bg-flame text-paper",
  },
  {
    title: "Baca di Mana Saja",
    description:
      "Panel menyesuaikan HP, tablet, dan layar lebar. Tanpa aplikasi tambahan.",
    icon: Smartphone,
    accent: "bg-white",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b-[3px] border-ink">
          <div
            className="halftone pointer-events-none absolute inset-0 opacity-70"
            aria-hidden="true"
          />
          <Spotlight
            className="-top-40 left-0 md:-top-20 md:left-60"
            fill="#ffd23f"
          />

          <div className="relative z-10 mx-auto grid max-w-6xl gap-14 px-5 py-14 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:py-20">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest shadow-[3px_3px_0_0_var(--ink)]">
                <Sparkles className="size-3.5 text-flame" aria-hidden="true" />
                Edisi #09 · Rilis Jumat ini
              </div>

              <h1 className="mt-6 font-display text-[54px] leading-[0.88] tracking-wide sm:text-6xl lg:text-7xl">
                Setiap panel,
                <br />
                <span className="text-flame [text-shadow:3px_3px_0_var(--ink)]">
                  sebuah
                </span>{" "}
                <span className="relative inline-block">
                  <span
                    className="absolute inset-x-0 bottom-1.5 h-4 bg-pop"
                    aria-hidden="true"
                  />
                  <span className="relative">ledakan.</span>
                </span>
              </h1>

              <p className="mt-7 max-w-md text-base font-medium leading-relaxed text-ink/70 sm:text-lg">
                Komik lokal dari superhero kota sampai petualangan antariksa.
                Baca gratis, dukung kreatornya, dan temukan panel favoritmu
                setiap Jumat.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="pop" size="lg" className="w-full sm:w-auto">
                  <a href="#katalog">
                    Mulai Baca Gratis
                    <BookOpen className="size-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <a href="#sorotan">
                    Lihat Sorotan
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </Button>
              </div>

              <div className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t-2 border-dashed border-ink/25 pt-6">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-3xl leading-none tracking-wide">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[10px] font-extrabold uppercase tracking-widest text-ink/50">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Cover stack */}
            <div className="relative mx-auto mb-8 w-full max-w-[360px] lg:mb-0 lg:max-w-[400px]">
              <div
                className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-2xl border-[3px] border-ink bg-pop"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 -translate-x-2 translate-y-6 -rotate-2 rounded-2xl border-[3px] border-ink bg-sky/70"
                aria-hidden="true"
              />

              <div className="relative -rotate-2 rounded-2xl border-[3px] border-ink bg-white p-2.5 shadow-[10px_10px_0_0_var(--ink)]">
                <div className="relative overflow-hidden rounded-lg border-2 border-ink">
                  <Image
                    src="/images/hero-cover.jpg"
                    alt="Sampul komik Garuda: Kota Terakhir — pahlawan bertopeng melompat di antara gedung Jakarta"
                    width={880}
                    height={1184}
                    priority
                    sizes="(max-width: 1024px) 80vw, 400px"
                    className="h-auto w-full"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-ink/90 px-4 py-3">
                    <p className="font-display text-2xl leading-none tracking-wider text-paper">
                      Garuda: Kota Terakhir
                    </p>
                    <p className="mt-1 text-[10px] font-extrabold uppercase tracking-widest text-pop">
                      Edisi #09 · 12 halaman
                    </p>
                  </div>
                </div>
              </div>

              <StickerBurst className="absolute -right-5 -top-7 rotate-12 text-lg">
                Baru!
              </StickerBurst>

              <SpeechBubble className="absolute -bottom-8 -left-2 max-w-[210px] -rotate-3 sm:-left-6">
                Dunia butuh pahlawan baru!
              </SpeechBubble>
            </div>
          </div>
        </section>

        <GenreMarquee />

        {/* Catalogue */}
        <section
          id="katalog"
          className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Badge variant="pop" className="shadow-[3px_3px_0_0_var(--ink)]">
                Katalog
              </Badge>
              <h2 className="mt-3 font-display text-4xl leading-none tracking-wide sm:text-5xl">
                Panel pilihan minggu ini
              </h2>
              <p className="mt-3 max-w-xl text-sm font-medium leading-relaxed text-ink/60 sm:text-base">
                Tiga cerita, tiga dunia. Semua chapter pertama gratis — pilih
                panelmu, lalu jatuh cinta.
              </p>
            </div>
            <a
              href="#komunitas"
              className="group inline-flex shrink-0 items-center gap-2 border-b-[3px] border-ink pb-1 text-xs font-extrabold uppercase tracking-widest transition-colors hover:text-flame"
            >
              Lihat semua komik
              <ArrowUpRight
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {comics.map((comic, index) => (
              <ComicCard
                key={comic.slug}
                comic={comic}
                delay={index * 0.1}
              />
            ))}
          </div>
        </section>

        {/* Featured panel */}
        <section
          id="sorotan"
          className="relative overflow-hidden border-y-[3px] border-ink bg-ink py-16 text-paper md:py-20"
        >
          <div
            className="halftone-light pointer-events-none absolute inset-0 opacity-50"
            aria-hidden="true"
          />
          <Spotlight
            className="-top-32 right-0 lg:right-40"
            fill="#ff4b3e"
          />

          <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.35fr_1fr]">
            <div className="relative">
              <div className="-rotate-1 rounded-2xl border-[3px] border-paper bg-paper p-2 shadow-[8px_8px_0_0_var(--pop)]">
                <div className="relative overflow-hidden rounded-lg border-2 border-ink">
                  <Image
                    src="/images/feature-panel.jpg"
                    alt="Panel komik Gegana: Bangkit — pahlawan kecil terbang ke arah monster raksasa di atas kota"
                    width={1392}
                    height={752}
                    sizes="(max-width: 1024px) 90vw, 720px"
                    className="h-auto w-full"
                  />
                  <SpeechBubble className="absolute left-4 top-4 max-w-[220px] -rotate-2 text-base sm:text-lg">
                    Kota ini bukan tempatmu, Gegana!
                  </SpeechBubble>
                </div>
              </div>

              <div className="absolute -right-3 -top-6 sm:-right-5">
                <StickerBurst className="rotate-6 bg-pop text-[11px] text-ink">
                  2,4jt
                  <br />
                  pembaca
                </StickerBurst>
              </div>
            </div>

            <div>
              <Badge className="border-paper bg-flame text-paper">
                Sorotan minggu ini
              </Badge>
              <h2 className="mt-4 font-display text-5xl leading-[0.9] tracking-wide sm:text-6xl">
                Gegana: <span className="text-pop">Bangkit</span>
              </h2>
              <p className="mt-4 max-w-md text-sm font-medium leading-relaxed text-paper/70 sm:text-base">
                Ketika monster raksasa membelah langit Jakarta, satu-satunya
                pahlawan yang tersisa justru kehilangan kekuatannya. Arc baru
                dimulai dari panel paling gelap.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm font-semibold text-paper/80">
                <li className="flex items-center gap-2">
                  <Zap className="size-4 text-pop" aria-hidden="true" />
                  42 halaman penuh aksi
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="size-4 text-pop" aria-hidden="true" />
                  Panel ganda format sinematik
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="size-4 text-pop" aria-hidden="true" />
                  Kolaborasi tiga kreator
                </li>
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="pop">
                  <a href="#katalog">
                    Jelajahi Sorotan
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  className="text-paper hover:bg-paper/10"
                >
                  <a href="#komunitas">Gabung Komunitas</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          id="fitur"
          className="border-b-[3px] border-ink bg-white/50 py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="max-w-2xl">
              <Badge variant="outline">Kenapa KomikVerse</Badge>
              <h2 className="mt-3 font-display text-4xl leading-none tracking-wide sm:text-5xl">
                Lebih dari sekadar baca
              </h2>
              <p className="mt-3 text-sm font-medium leading-relaxed text-ink/60 sm:text-base">
                Dibangun untuk pembaca yang rewel dan kreator yang serius.
                Tanpa langganan, tanpa iklan yang menutupi panel.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="group rounded-xl border-[3px] border-ink bg-paper p-5 shadow-[5px_5px_0_0_var(--ink)] transition-transform hover:-translate-y-1"
                  >
                    <div
                      className={`grid size-11 place-items-center rounded-lg border-2 border-ink transition-transform group-hover:rotate-6 ${feature.accent}`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-xl tracking-wide">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium leading-relaxed text-ink/60">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Community */}
        <section
          id="komunitas"
          className="relative overflow-hidden py-16 md:py-20"
        >
          <div
            className="halftone pointer-events-none absolute inset-0 opacity-40"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-6xl px-5 md:px-8">
            <MovingBorder>
              <div className="grid gap-8 p-6 sm:p-9 md:grid-cols-[1.05fr_0.95fr] md:items-center md:p-10">
                <div>
                  <Badge variant="flame">Komunitas</Badge>
                  <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-wide sm:text-5xl">
                    Jangan ketinggalan edisi #10
                  </h2>
                  <p className="mt-3 max-w-md text-sm font-medium leading-relaxed text-ink/65 sm:text-base">
                    Satu email tiap Jumat: chapter baru, cerita di balik layar
                    kreator, dan diskon merchandise. Tanpa spam, janji.
                  </p>
                  <p className="mt-5 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-ink/50">
                    <Users className="size-4" aria-hidden="true" />
                    3.400 pembaca sudah gabung
                  </p>
                </div>

                <div className="rounded-xl border-[3px] border-ink bg-white p-5 shadow-[5px_5px_0_0_var(--ink)]">
                  <NewsletterForm />
                </div>
              </div>
            </MovingBorder>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
