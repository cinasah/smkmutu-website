import Link from "next/link";
import {
  campusAddressNeedsConfirmation,
  campuses,
  totalAreaSqm,
} from "@/lib/data/school-record";
import { site } from "@/lib/site";

/**
 * SECTION 10 — CONTACT, "Kolofon". docs/ART_DIRECTION.md §3.
 *
 * Pelat institusional gelap, padat, faktual. Bukan form — form ada di
 * /contact, tempatnya memang di sana.
 *
 * Focal point-nya dua alamat kampus BERDAMPINGAN: kenyataan bahwa sekolah ini
 * punya dua kampus adalah informasi yang tidak diketahui kebanyakan
 * pengunjung, dan menaruhnya bersebelahan menyatakannya tanpa satu kata pun.
 *
 * Cerita institusi berakhir di tempat yang seharusnya: alamatnya.
 *
 * DIBUANG: "peta" SVG palsu — pola grid biru dengan dua kurva yang
 * berpura-pura jadi jalan, plus pin lokasi. Itu ornamen karangan yang
 * menggambarkan tempat yang tidak ada, persis yang dilarang §2.8. Diganti
 * alamat sungguhan + tautan ke peta.
 * TODO(aset N4): peta lokasi statis yang di-host sendiri (SVG/raster),
 * bukan iframe pihak ketiga — iframe peta merusak anggaran performa.
 *
 * Mengalir langsung ke footer tanpa jarak: kontak dan footer terbaca sebagai
 * satu pelat.
 */
export function ContactSection() {
  return (
    <section
      className="band-dark pad-normal"
      data-surface="dark"
      aria-labelledby="kontak-title"
    >
      <div className="container-site">
        <div className="grid-12">
          <div className="col-span-4 md:col-span-10 md:col-start-2">
            <p className="eyebrow text-gold-300">Kontak</p>
            <h2 id="kontak-title" className="heading-2 mt-4 max-w-xl text-white">
              Dua kampus, {totalAreaSqm.toLocaleString("id-ID")} m², satu
              sekolah.
            </h2>

            <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-12">
              {/* Dua alamat berdampingan — focal point section ini. */}
              {campuses.map((campus) => (
                <div key={campus.name} className="md:col-span-4">
                  <p className="eyebrow text-white/60">{campus.name}</p>
                  <p className="rail-meta mt-3 text-white/85">
                    {campus.address}
                  </p>
                  <dl className="mt-4 border-t border-white/15 pt-4">
                    <div className="flex justify-between gap-4">
                      <dt className="rail-meta text-white/60">Luas</dt>
                      <dd className="num-tabular text-xs text-gold-300">
                        {campus.areaSqm.toLocaleString("id-ID")} m²
                      </dd>
                    </div>
                    <div className="mt-2">
                      <dd className="rail-meta text-white/70">{campus.role}</dd>
                    </div>
                  </dl>
                </div>
              ))}

              {/* Kanal kontak. */}
              <div className="md:col-span-4">
                <p className="eyebrow text-white/60">Kanal</p>
                <dl className="mt-3">
                  {[
                    ["Telepon", site.phone],
                    ["WhatsApp", site.whatsapp],
                    ["Surel", site.email],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex flex-wrap justify-between gap-x-4 border-t border-white/15 py-2.5 first:border-t-0 first:pt-0"
                    >
                      <dt className="rail-meta text-white/60">{label}</dt>
                      <dd className="rail-meta text-white/85">{value}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  href="/contact"
                  className="mt-6 inline-block border-b border-gold-400 pb-1 text-sm font-semibold text-white transition-colors hover:text-gold-300"
                >
                  Kirim pesan
                </Link>
              </div>
            </div>

            {campusAddressNeedsConfirmation && (
              <p className="photo-caption mt-12 border-t border-white/15 pt-5 text-white/60">
                Alamat Kampus II tercatat dalam tiga versi berbeda di situs
                lama sekolah; yang ditampilkan adalah versi terbaru (footer,
                2026) dan sedang dikonfirmasi ulang.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
