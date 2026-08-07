import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Opsional — label di setiap seksi berhenti berarti apa pun. */
  eyebrow?: string;
  title: string;
  description?: string;
  /** Metadata pendukung: jumlah, tahun, sumber, kode. Dirender sebagai pil. */
  meta?: string[];
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

/**
 * Judul seksi sistem baru. Resep persis dari keempat berkas desain
 * (Tentang/Program/Layanan/SPMB.dc.html, seluruhnya memakai blok yang sama):
 *
 *   eyebrow 12,5px / 700 / .16em uppercase, gold-600 (gold-300 di band gelap)
 *   h2      Newsreader 40px / 1.1 / w500 / -.012em, primary-800
 *   deskripsi 17px / 1.7, slate-blue
 *
 * `eyebrow-hp` di globals.css sudah persis 12,5px/700/.16em, jadi dipakai
 * ulang — bukan angka baru.
 *
 * Dibuang dari versi lama: garis emas 2px di atas eyebrow, rail metadata mono
 * di kolom kiri, dan pembungkus `Reveal`. Dua yang pertama adalah tanda
 * tangan sistem editorial lama. `Reveal` dibuang karena beranda tidak
 * memakainya sama sekali dan komponen ini jadi Server Component murni —
 * ~30 pemakaian di seluruh situs berhenti mengirim JS klien.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  meta,
  align = "left",
  dark = false,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={cn(centered && "mx-auto max-w-3xl text-center", className)}>
      {eyebrow && (
        <p className={cn("eyebrow-hp", dark ? "text-gold-300" : "text-gold-600")}>
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-sans text-[26px] leading-[1.12] font-medium tracking-[-0.012em] md:text-[40px]",
          eyebrow && "mt-3.5",
          dark ? "text-white" : "text-primary-800"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4.5 max-w-[36em] text-[16px] leading-[1.7] md:text-[17px]",
            centered && "mx-auto",
            dark ? "text-white/80" : "text-slate-blue"
          )}
        >
          {description}
        </p>
      )}
      {meta && meta.length > 0 && (
        <ul
          className={cn(
            "mt-5 flex flex-wrap gap-2",
            centered && "justify-center"
          )}
        >
          {meta.map((item) => (
            <li
              key={item}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[13px] font-semibold",
                dark
                  ? "border border-white/16 bg-white/6 text-white/75"
                  : "border border-line bg-white text-slate-blue"
              )}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
