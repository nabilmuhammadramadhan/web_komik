export type ComicTone = "pop" | "sky" | "flame";

export type Comic = {
  slug: string;
  title: string;
  description: string;
  genre: string[];
  rating: number;
  chapters: number;
  status: string;
  tone: ComicTone;
  cover: string;
  schedule: string;
};

export const comics: Comic[] = [
  {
    slug: "neon-jakarta",
    title: "Neon Jakarta",
    description:
      "Kurir malam tanpa nama membongkar konspirasi hologram yang mengendalikan seluruh distrik. Satu paket, satu nyawa, satu kota.",
    genre: ["Aksi", "Sci-Fi"],
    rating: 4.9,
    chapters: 12,
    status: "Rilis Baru",
    tone: "pop",
    cover: "/images/cover-neon.jpg",
    schedule: "Update setiap Jumat",
  },
  {
    slug: "rimba-bayang",
    title: "Rimba Bayang",
    description:
      "Penjaga keris terakhir menelusuri hutan yang menyimpan gerbang dunia lain — dan rahasia keluarganya sendiri.",
    genre: ["Fantasi", "Petualangan"],
    rating: 4.8,
    chapters: 24,
    status: "Populer",
    tone: "sky",
    cover: "/images/cover-rimba.jpg",
    schedule: "Update setiap Rabu",
  },
  {
    slug: "orbit-kecil",
    title: "Orbit Kecil",
    description:
      "Bima dan robot berkaratnya tersesat di cincin Saturnus. Pulang ke rumah? Nanti dulu, masih banyak planet yang belum dijelajahi.",
    genre: ["Petualangan", "Komedi"],
    rating: 4.7,
    chapters: 8,
    status: "Selesai",
    tone: "flame",
    cover: "/images/cover-angkasa.jpg",
    schedule: "Tamat · 8 chapter",
  },
];
