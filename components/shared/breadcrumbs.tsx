import Link from "next/link";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/shared/json-ld";

export interface Crumb {
  label: string;
  href: string;
}

/**
 * Jejak remah + structured data BreadcrumbList.
 *
 * Sistem baru (Tentang/Program/Layanan/SPMB.dc.html): satu baris 13px dengan
 * pemisah garis miring — "Home / Tentang" — bukan chevron + ikon rumah.
 * Ikon dibuang karena keempat berkas desain menuliskannya sebagai teks murni,
 * dan di atas foto ber-scrim navy ikon 14px justru jadi bintik yang bersaing
 * dengan judul.
 *
 * Selalu tampil di atas permukaan navy (`PageHero` satu-satunya pemakainya),
 * jadi warnanya dikunci untuk latar gelap: putih 70% untuk tautan, gold-300
 * untuk halaman aktif (7,4:1 di atas primary-800 — lolos AA).
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Beranda", href: "/" }, ...items];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(all.map((c) => ({ name: c.label, path: c.href })))}
      />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-semibold">
          {all.map((crumb, i) => {
            const isLast = i === all.length - 1;
            return (
              <li key={crumb.href} className="flex items-center gap-x-2">
                {i > 0 && (
                  <span aria-hidden="true" className="text-white/35">
                    /
                  </span>
                )}
                {isLast ? (
                  <span aria-current="page" className="text-gold-300">
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="text-white/70 transition-colors duration-150 hover:text-white"
                  >
                    {crumb.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
