import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * School wordmark: official logo + name.
 *
 * Redesign beranda (30 Jul 2026): naik ukuran ("nav text/logo sizing
 * bumped" — salah satu dari "Empat Perubahan" klien) dan kartu bundar putih
 * di belakang lambang dibuang. Header sekarang navy permanen (lihat
 * navbar.tsx), jadi lambang bisa duduk langsung di atasnya seperti di
 * Home Masthead.dc.html — bidang putih pada berkas logo itu sendiri sudah
 * cukup jadi latarnya, tanpa kartu tambahan.
 */
export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-3">
      {/* Decorative: the wordmark text beside it already conveys the school
          name, so the image doesn't need its own accessible name (avoids
          duplicate announcement, and avoids a WCAG 2.5.3 Label in Name
          mismatch between a custom aria-label and this visible text —
          found via Lighthouse a11y audit, 26 Jul 2026). */}
      <Image
        src="/logo.png"
        alt=""
        width={46}
        height={46}
        priority
        unoptimized
        className="size-11 shrink-0 object-contain md:size-12"
      />
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "font-display text-[19px] font-medium tracking-[-0.005em] sm:text-[22px]",
            dark ? "text-white" : "text-navy-900"
          )}
        >
          SMK MUTU
        </span>
        <span
          className={cn(
            "text-[9px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap sm:text-[10.5px] sm:tracking-[0.14em]",
            dark ? "text-white/65" : "text-slate-blue"
          )}
        >
          Muhammadiyah 7 Gondanglegi
        </span>
      </span>
      <span className="sr-only">, beranda</span>
    </Link>
  );
}
