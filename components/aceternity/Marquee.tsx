import { Star } from "lucide-react";

const genres = [
  "Aksi",
  "Petualangan",
  "Fantasi",
  "Sci-Fi",
  "Horor",
  "Romantis",
  "Komedi",
  "Misteri",
];

export function GenreMarquee() {
  const items = [...genres, ...genres];

  return (
    <div className="marquee overflow-hidden border-b-[3px] border-ink bg-pop py-2.5">
      <div className="animate-marquee flex w-max items-center gap-6 whitespace-nowrap font-display text-xl tracking-widest">
        {items.map((genre, index) => (
          <span key={`${genre}-${index}`} className="flex items-center gap-6">
            <span>{genre}</span>
            <Star className="size-4 fill-ink text-ink" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
