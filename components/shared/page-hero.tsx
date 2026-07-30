import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/shared/breadcrumbs";
import type { Photo } from "@/lib/media";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  crumbs: Crumb[];
  /**
   * Metadata ringkas — angka, tahun, sumber, jumlah. Dirender sebagai deretan
   * pil di bawah deskripsi, bukan rail mono di sisi kiri (rail itu milik
   * sistem editorial lama).
   */
  meta?: { label: string; value: string }[];
  /**
   * Pembuka halaman tetap punya tiga watak, TAPI ketiganya kini berbagi satu
   * bahasa visual: band navy + judul Newsreader, persis seperti keempat berkas
   * desain (Tentang/Program/Layanan/SPMB.dc.html) yang memakai pembuka
   * identik. Yang dibedakan variant sekarang hanya bobotnya:
   *
   * `record`    — standar. Judul 50px, pil metadata bila ada.
   * `editorial` — judul lebih besar (56px), tanpa pil; untuk halaman bercerita.
   * `statement` — judul terbesar + eyebrow bertitik champagne, meniru pembuka
   *               SPMB.dc.html. Dipakai hemat: SPMB dan kontak.
   *
   * Perbedaan lama (kanvas putih vs band navy) dihapus: klien menyetujui satu
   * pembuka navy untuk seluruh situs, dan halaman putih-berpembuka-putih
   * adalah justru yang membuat halaman dalam terasa beda dari beranda.
   */
  variant?: "record" | "editorial" | "statement";
  /**
   * Foto latar di balik scrim navy. Opsional dan aditif — halaman tanpa foto
   * asli yang relevan memakai gradien navy polos, bukan foto pinjaman.
   */
  image?: Photo;
  /**
   * Tombol/tautan di dalam band navy, di bawah deskripsi. Hanya SPMB yang
   * memakainya (SPMB.dc.html menaruh dua pil di dalam pembukanya); prop ini
   * aditif sehingga 17 pemakai lain tidak perlu disentuh.
   */
  actions?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  meta,
  variant = "record",
  image,
  actions,
}: PageHeroProps) {
  const isStatement = variant === "statement";
  const isEditorial = variant === "editorial";
  const showMeta = Boolean(meta?.length) && !isEditorial;

  return (
    <section
      data-surface="dark"
      className="relative isolate overflow-hidden bg-navy-900 pt-30 pb-14 text-white md:pt-[164px] md:pb-18"
    >
      {image ? (
        <>
          {/* Dekoratif: judul di atasnya sudah menyampaikan isi halaman, jadi
              alt kosong — bukan alt duplikat yang dibacakan dua kali.
              `enter-settle` menurunkan skala 1,04 → 1 selama 0,9 detik: foto
              seperti mengendap pada tempatnya, bukan melompat muncul. Durasi
              paling panjang di halaman sengaja diberikan ke lapisan paling
              belakang supaya teks di atasnya terbaca lebih dulu. */}
          <Image
            src={image.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="enter-settle -z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(16,26,69,.95)_0%,rgba(16,26,69,.64)_100%)]" />
        </>
      ) : (
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(155deg,#1B2A6B_0%,#101A45_100%)]" />
      )}

      {/* Masuk bertingkat, murni CSS (kelas `.enter-fade` + `.delay-*` di
          globals.css). Tanpa framer-motion, jadi pembuka 18 halaman ini
          tetap Server Component — nol JavaScript terkirim untuk animasi
          yang tampil paling awal dan paling sering dilihat. */}
      <div className="container-hp relative">
        <div className="enter-fade">
          <Breadcrumbs items={crumbs} />
        </div>

        <p
          className={cn(
            "enter-fade delay-1 eyebrow-hp mt-5 text-champagne",
            isStatement && "flex items-center gap-2.5"
          )}
        >
          {isStatement && (
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-champagne"
            />
          )}
          {eyebrow}
        </p>

        <h1
          className={cn(
            "enter-fade delay-2 font-display mt-4 max-w-[19ch] leading-[1.06] font-medium tracking-[-0.012em]",
            isEditorial || isStatement
              ? "text-[32px] sm:text-[44px] md:text-[54px]"
              : "text-[30px] sm:text-[40px] md:text-[50px]"
          )}
        >
          {title}
        </h1>

        {description && (
          <p className="enter-fade delay-3 mt-4.5 max-w-[36em] text-[16.5px] leading-[1.65] text-white/80 md:text-[18px]">
            {description}
          </p>
        )}

        {actions && (
          <div className="enter-fade delay-4 mt-8 flex flex-wrap gap-3">
            {actions}
          </div>
        )}

        {showMeta && (
          <dl className="enter-fade delay-4 mt-7 flex flex-wrap gap-2.5">
            {meta?.map((item) => (
              <div
                key={item.label}
                className="rounded-full border border-white/16 bg-white/8 px-4 py-2 transition-colors duration-200 hover:border-champagne/40 hover:bg-white/12"
              >
                <dt className="inline text-[12px] font-semibold text-white/60">
                  {item.label}
                </dt>{" "}
                <dd className="inline text-[13.5px] font-bold text-champagne">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
