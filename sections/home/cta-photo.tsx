import Link from "next/link";
import { photos } from "@/lib/media";

/**
 * SECTION — CTA PENUTUP. Home-only component, deliberately NOT the shared
 * `components/shared/cta-banner.tsx` (which renders on ~14 other pages
 * across the site — Tentang/Program/Layanan/SPMB and more, all out of scope
 * this pass). That shared component was rebuilt earlier specifically to
 * reject full-bleed-photo CTAs with filled pill buttons — see its own
 * header comment. Redesigning it here would silently change the bottom of
 * every other page too. This is a separate, home-only component instead,
 * matching Home.dc.html's closing CTA without touching the shared one.
 *
 * Copy: design's heading asserts "tahun ajaran 2026/2027" — not backed by
 * `lib/data/school-record.ts` (the only sourced admission cycle is
 * 2025/2026, and its second wave already closed 13 Jul 2025 per that same
 * file). Dropped the specific year claim rather than asserting an
 * enrollment cycle nobody has confirmed is open.
 *
 * Background is a CSS `background-attachment: fixed` band, not `next/image`
 * — the fixed-while-scrolling effect (matched to smkmuh1kepanjen.sch.id's
 * closing band) only works on a CSS background-image; an `<img>` (even
 * `fill`) can't attach to the viewport instead of the page. The photo layer
 * is a separate `aria-hidden` div, not a wrapper around the real content —
 * putting `role="img"` on a div that also contains the heading and the two
 * CTA links would hide those links from assistive tech (a `role="img"`
 * element's descendants aren't exposed individually). The photo is
 * decorative backdrop here; the heading/copy already carry the meaning.
 */
export function CtaPhoto() {
  return (
    <section className="container-hp py-16 md:py-24">
      <div className="relative flex min-h-80 items-center overflow-hidden rounded-[24px]">
        <div
          aria-hidden="true"
          style={{ backgroundImage: `url(${photos.campusCeremony.src})` }}
          className="absolute inset-0 bg-fixed bg-cover bg-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(16,26,69,.95)_10%,rgba(16,26,69,.55)_100%)]" />
        <div className="relative max-w-xl p-8 text-white sm:p-13">
          <h2 className="font-display text-[28px] leading-[1.15] font-medium tracking-[-0.01em] md:text-[34px]">
            Siap bergabung dengan SMK Mutu?
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-white/85 md:text-[17px]">
            Informasi jalur, persyaratan, dan alur pendaftaran tersedia di
            halaman SPMB.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/admissions"
              className="rounded-full bg-champagne px-6.5 py-3.5 text-[15.5px] font-extrabold text-navy-900 transition-colors hover:bg-white"
            >
              Mulai pendaftaran
            </Link>
            <Link
              href="/about"
              className="rounded-full border-[1.5px] border-white/42 px-6.5 py-3.5 text-[15.5px] font-bold text-white transition-colors hover:bg-white/14"
            >
              Profil sekolah
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
