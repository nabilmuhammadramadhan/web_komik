"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Bookmark,
  BookmarkCheck,
  CalendarClock,
  Star,
} from "lucide-react";

import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Comic } from "@/lib/comics";

export function ComicCard({ comic, delay }: { comic: Comic; delay: number }) {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <AnimatedCard delay={delay}>
      <Card className="group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-[10px_10px_0_0_var(--ink)]">
        <div className="relative aspect-[3/4] overflow-hidden border-b-[3px] border-ink bg-ink">
          <Image
            src={comic.cover}
            alt={`Sampul komik ${comic.title}`}
            width={880}
            height={1184}
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute left-3 top-3">
            <Badge variant={comic.tone}>{comic.status}</Badge>
          </div>

          <button
            type="button"
            onClick={() => setSaved((value) => !value)}
            aria-pressed={saved}
            aria-label={
              saved
                ? `Hapus ${comic.title} dari rak`
                : `Simpan ${comic.title} ke rak`
            }
            className="absolute right-3 top-3 grid size-9 place-items-center rounded-full border-[3px] border-ink bg-paper text-ink transition-colors hover:bg-pop focus-visible:ring-2 focus-visible:ring-paper focus-visible:outline-none"
          >
            {saved ? (
              <BookmarkCheck className="size-4" aria-hidden="true" />
            ) : (
              <Bookmark className="size-4" aria-hidden="true" />
            )}
          </button>

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/85 to-transparent px-4 pb-4 pt-12">
            <p className="font-display text-2xl leading-none tracking-wider text-paper">
              {comic.title}
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-pop">
              <Star className="size-3 fill-pop" aria-hidden="true" />
              {comic.rating.toFixed(1)} · {comic.chapters} chapter
            </p>
          </div>
        </div>

        <CardHeader className="gap-3 p-5">
          <div className="flex flex-wrap gap-1.5">
            {comic.genre.map((genre) => (
              <Badge key={genre} variant="outline">
                {genre}
              </Badge>
            ))}
          </div>
          <CardDescription className="text-sm font-medium leading-relaxed text-ink/65">
            {comic.description}
          </CardDescription>
        </CardHeader>

        <CardFooter className="mt-auto items-center justify-between gap-3 border-t-2 border-dashed border-ink/15 p-5 pt-4">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-ink/50">
            {comic.schedule}
          </span>
          <Button variant="pop" size="sm" onClick={() => setOpen(true)}>
            Detail
          </Button>
        </CardFooter>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <div className="max-h-[85vh] overflow-y-auto p-6">
            <div className="flex gap-5">
              <div className="w-28 shrink-0 overflow-hidden rounded-lg border-[3px] border-ink shadow-[4px_4px_0_0_var(--ink)] sm:w-32">
                <Image
                  src={comic.cover}
                  alt={`Sampul komik ${comic.title}`}
                  width={880}
                  height={1184}
                  sizes="128px"
                  className="h-auto w-full"
                />
              </div>
              <div className="min-w-0">
                <Badge variant={comic.tone}>{comic.status}</Badge>
                <DialogTitle className="mt-2">{comic.title}</DialogTitle>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-extrabold">
                  <Star className="size-4 fill-pop" aria-hidden="true" />
                  {comic.rating.toFixed(1)}
                  <span className="font-bold text-ink/50">
                    · {comic.chapters} chapter
                  </span>
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {comic.genre.map((genre) => (
                    <Badge key={genre} variant="outline">
                      {genre}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <DialogDescription className="mt-5 leading-relaxed">
              {comic.description}
            </DialogDescription>

            <div className="mt-5 flex items-start gap-3 rounded-xl border-[3px] border-ink bg-white p-4">
              <CalendarClock
                className="mt-0.5 size-5 shrink-0 text-flame"
                aria-hidden="true"
              />
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-ink/50">
                  Jadwal rilis
                </p>
                <p className="mt-0.5 text-sm font-bold">{comic.schedule}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                variant={saved ? "outline" : "pop"}
                className="flex-1"
                onClick={() => setSaved((value) => !value)}
                aria-pressed={saved}
              >
                {saved ? (
                  <BookmarkCheck className="size-4" aria-hidden="true" />
                ) : (
                  <Bookmark className="size-4" aria-hidden="true" />
                )}
                {saved ? "Tersimpan di Rak" : "Tambah ke Rak"}
              </Button>
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Tutup
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </AnimatedCard>
  );
}
