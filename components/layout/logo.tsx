import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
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
 *
 * `size="compact"` (30 Jul 2026, header fix): `Home Masthead.dc.html` —
 * sekarang acuan tunggal header — spek lockup logonya lebih ketat dari
 * `Home.dc.html` (40px/21px/8.5px vs 46px/23px/10.5px). Footer masih
 * memakai default lama sengaja: footer TIDAK dalam cakupan perbaikan ini,
 * dan Home.dc.html/Masthead sendiri memberi footernya treatment logo yang
 * beda total (lencana putih terpisah), jadi tidak ada satu "ukuran benar"
 * tunggal untuk dipaksakan ke footer di sini.
 */
export function Logo({
  dark = false,
  size = "default",
}: {
  dark?: boolean;
  size?: "default" | "compact";
}) {
  const compact = size === "compact";

  return (
    <Link
      href="/"
      className={cn("flex shrink-0 items-center", compact ? "gap-2.5" : "gap-3")}
    >
      {/* Decorative: the wordmark text beside it already conveys the school
          name, so the image doesn't need its own accessible name (avoids
          duplicate announcement, and avoids a WCAG 2.5.3 Label in Name
          mismatch between a custom aria-label and this visible text —
          found via Lighthouse a11y audit, 26 Jul 2026). */}
      <Image
        src="/logo.png"
        alt=""
        width={compact ? 40 : 46}
        height={compact ? 40 : 46}
        priority
        unoptimized
        className={cn(
          "shrink-0 object-contain",
          compact ? "size-10" : "size-11 md:size-12"
        )}
      />
      <span className={cn("flex flex-col leading-tight", compact && "gap-0.5")}>
        <span
          className={cn(
            "font-sans font-medium tracking-[-0.005em]",
            compact ? "text-[21px]" : "text-[19px] sm:text-[22px]",
            dark ? "text-white" : "text-primary-800"
          )}
        >
          SMK MUTU
        </span>
        <span
          className={cn(
            "font-semibold tracking-[0.1em] uppercase whitespace-nowrap overflow-hidden text-ellipsis",
            compact
              ? "text-[8.5px] font-bold tracking-[0.12em]"
              : "text-[9px] sm:text-[10.5px] sm:tracking-[0.14em]",
            dark ? (compact ? "text-white/62" : "text-white/65") : "text-slate-blue"
          )}
        >
          {/* Masthead subtitle spec pakai nama resmi lengkap ("SMK
              Muhammadiyah 7 Gondanglegi"), bukan "Muhammadiyah 7
              Gondanglegi" — dipakai `site.name` langsung supaya kalau nama
              resmi berubah, cukup ubah `lib/site.ts`. */}
          {compact ? site.name : "Muhammadiyah 7 Gondanglegi"}
        </span>
      </span>
      <span className="sr-only">, beranda</span>
    </Link>
  );
}
