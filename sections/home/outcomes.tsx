import Image from "next/image";
import { graduateOutcomes } from "@/lib/data/industry";
import { photos } from "@/lib/media";

/**
 * SECTION 4 — GRADUATE OUTCOMES, "Dinding potret". docs/ART_DIRECTION.md §3.
 *
 * Di sinilah cerita berbelok dari institusi ke manusia, jadi ritmenya `air`.
 * Latar kembali terang: band gelap sudah dipakai Section 3 tepat sebelumnya,
 * dan band gelap yang beruntun kehilangan bobotnya (§2.4 — maksimal dua kali
 * per halaman).
 *
 * Komposisi saling silang dengan offset vertikal, bukan tiga foto sebaris.
 * Offset itu memaksa mata turun alih-alih menyapu mendatar — itu yang
 * membunuh rasa "tiga kartu".
 *
 * TODO(aset D1): art direction meminta potret 4:5 environmental. Tiga foto
 * alumni yang ada semuanya LANDSCAPE dan kecil (789×586, 1024×554, 568×486).
 * Memaksanya jadi 4:5 akan memenggal kepala orangnya. Jadi rasio aslinya
 * dihormati apa adanya — komposisi silangnya tetap jalan, tapi section ini
 * baru penuh setelah 6 potret 4:5 tersedia. Lihat docs/ART_DIRECTION.md §5.2.
 *
 * Redesign beranda (30 Jul 2026): tidak ada section "Lulusan" di
 * Home.dc.html sama sekali — draf desain baru melompat langsung dari
 * Prestasi ke Berita. Section ini TETAP dipertahankan (dipindah ke sini,
 * setelah Prestasi) karena docs/UI_AUDIT.md secara eksplisit mencatatnya
 * sebagai salah satu dari lima kekurangan deliverable lomba yang belum ada
 * ("bagian Lulusan Terbaik / Kerja Sama Industri di landing page") —
 * menghapus konten nyata dan bersumber ini demi kecocokan piksel terhadap
 * draf marketing akan menghidupkan kembali kekurangan yang sudah diperbaiki.
 * Warna/label disamakan ke palet baru (`eyebrow-hp`, `bronze`, `navy-900`);
 * layout foto silang di bawah tidak diubah.
 */
export function OutcomesSection() {
  return (
    <section className="pad-air bg-canvas" aria-labelledby="lulusan-title">
      <div className="container-hp">
        <div className="grid-12 items-start">
          {/* Potret A — kolom 1–4, tanpa offset. */}
          <figure className="col-span-4 md:col-span-4">
            <div className="relative aspect-4/3 w-full">
              <Image
                src={photos.alumniJapan.src}
                alt={photos.alumniJapan.alt}
                fill
                sizes="(min-width: 768px) 30vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="photo-caption mt-3">
              Alumni SMK Mutu di Jepang
            </figcaption>
          </figure>

          {/* Judul menempati CELAH di antara potret, bukan berdiri di atasnya. */}
          <div className="col-span-4 md:col-span-3 md:self-center">
            <p className="eyebrow-hp text-bronze">Lulusan</p>
            <h2
              id="lulusan-title"
              className="font-display mt-4 text-[26px] leading-[1.15] font-medium tracking-[-0.01em] text-navy-900 md:text-[36px]"
            >
              Ke mana lulusan kami bekerja.
            </h2>
          </div>

          {/* Potret B — turun 96px di desktop. */}
          <figure className="col-span-4 md:col-span-5 md:mt-24">
            <div className="relative aspect-16/9 w-full">
              <Image
                src={photos.alumniMalaysia.src}
                alt={photos.alumniMalaysia.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="photo-caption mt-3">
              Alisya Hanum Pertiwi — karyawan terbaik, PT Jabil Enterprise
              Penang, Malaysia, 2019
            </figcaption>
          </figure>

          {/* Potret C — naik, dan keterangan jujur soal angka. */}
          <figure className="col-span-4 md:col-span-3 md:col-start-2 md:-mt-8">
            <div className="relative aspect-4/3 w-full">
              <Image
                src={photos.alumniSulianto.src}
                alt={photos.alumniSulianto.alt}
                fill
                sizes="(min-width: 768px) 24vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="photo-caption mt-3">
              Sulianto — teknisi KRI, TNI AL, 2020
            </figcaption>
          </figure>

          <p className="body-sm measure col-span-4 mt-4 text-slate-blue md:col-span-6 md:col-start-6 md:mt-24">
            <span className="text-ink">
              Kejadian nyata, bukan statistik agregat.
            </span>{" "}
            Daftar di bawah adalah peristiwa penempatan lulusan yang pernah
            diberitakan sekolah, dengan tahunnya. Angka penyerapan kerja untuk
            seluruh lulusan belum tersedia dan sedang dikonfirmasi ke sekolah —
            jadi tidak dicantumkan.
          </p>
        </div>

        {/* Rekaman peristiwa: daftar bergaris, bukan kartu. */}
        <ul className="grid-12 mt-16 md:mt-24">
          <li className="col-span-4 md:col-span-10 md:col-start-2">
            <ul>
              {graduateOutcomes.map((o) => (
                <li
                  key={o.headline}
                  className="grid grid-cols-[5rem_1fr] items-baseline gap-4 border-t border-line py-5 last:border-b md:grid-cols-[7rem_1fr]"
                >
                  <span className="num-tabular text-xs text-gold-700">
                    {o.year}
                  </span>
                  <span className="body-sm text-ink">{o.headline}</span>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </div>
    </section>
  );
}
