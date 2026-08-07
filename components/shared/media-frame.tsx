import { ImageIcon, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Proporsi final untuk foto sekolah. Layout dirancang di sekitar rasio ini
 * sekarang, sehingga `next/image` bisa menggantikan panel ini nanti tanpa
 * satu pun pergeseran tata letak.
 */
export const mediaRatio = {
  /** Foto editorial standar — kegiatan, ruang praktik. */
  editorial: "aspect-3/2",
  /** Potret — orang, ruang sempit, kartu jurusan. */
  portrait: "aspect-4/5",
  /** Sinematik — pembuka halaman, band full-bleed. */
  cinematic: "aspect-[21/9]",
  /** Persegi — mosaik galeri. */
  square: "aspect-square",
  /** Lanskap lebar — hero beranda. */
  wide: "aspect-video",
} as const;

export type MediaRatio = keyof typeof mediaRatio;

interface MediaFrameProps {
  /** Rasio final. Terima nama token, atau kelas Tailwind mentah bila perlu. */
  ratio: MediaRatio | (string & {});
  /** What's pending, shown as the placeholder caption. */
  caption: string;
  kind?: "photo" | "video";
  /** Panel terang di atas kanvas putih, atau gelap di dalam band. */
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Honest "media pending" placeholder — panel bergaris, bukan gradien yang
 * berpura-pura jadi foto.
 *
 * Sudut kembali membulat (18px) mengikuti sistem navy/gold: di keempat berkas
 * desain setiap bidang media ber-`border-radius:18px`. Sudut siku adalah
 * keputusan sistem editorial lama, yang kini tidak dipakai satu halaman pun.
 */
export function MediaFrame({
  ratio,
  caption,
  kind = "photo",
  tone = "light",
  className,
}: MediaFrameProps) {
  const Icon = kind === "video" ? PlayCircle : ImageIcon;
  const ratioClass = mediaRatio[ratio as MediaRatio] ?? ratio;
  const dark = tone === "dark";

  return (
    // No role="img"/aria-label here: this isn't an image standing in for
    // content (that was the old PlaceholderImage's dishonesty — see
    // docs/PHOTOGRAPHY_GUIDE.md §2). It's a notice that a photo/video is
    // pending, and the caption already says that in plain readable text.
    <div
      className={cn(
        ratioClass,
        "flex flex-col items-center justify-center gap-3 rounded-2xl border p-6 text-center",
        dark ? "border-white/15 bg-white/5" : "border-line bg-mist",
        className
      )}
    >
      <Icon
        className={cn("size-8", dark ? "text-white/45" : "text-primary-900/40")}
        strokeWidth={1.25}
        aria-hidden="true"
      />
      <p
        className={cn(
          "max-w-56 text-[13px] leading-[1.5] font-semibold",
          dark ? "text-white/70" : "text-slate-blue"
        )}
      >
        {caption}
      </p>
    </div>
  );
}
