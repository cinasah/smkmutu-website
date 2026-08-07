import Image from "next/image";
import { photos } from "@/lib/media";

/**
 * SECTION — LULUSAN.
 *
 * Tidak ada section "Lulusan" di Home.dc.html — draf desain melompat dari
 * Prestasi ke Berita. Section ini tetap dipertahankan karena
 * docs/UI_AUDIT.md mencatatnya sebagai salah satu deliverable lomba yang
 * belum ada ("bagian Lulusan Terbaik / Kerja Sama Industri di landing
 * page"); menghapus konten nyata dan bersumber demi kecocokan piksel
 * terhadap draf marketing justru menghidupkan lagi kekurangan yang sudah
 * diperbaiki. Karena desainnya tidak menyediakan acuan, section ini
 * mengikuti idiom kartu yang sudah dipakai section lain di beranda.
 *
 * Perombakan 30 Jul 2026 (klien: "bagian home lulusan itu kurang nyaman …
 * semua yang dibentuk tabel atau list kurang nyaman dilihat"). Versi
 * sebelumnya memakai komposisi tiga foto saling silang dengan offset
 * vertikal (`md:mt-24`, `md:-mt-8`) bersudut siku, judul diselipkan di
 * celah antar-foto, lalu daftar bergaris rambut di bawahnya. Itu idiom
 * sistem editorial lama: offset silang bikin section tinggi sekali dan
 * baris teks tidak pernah bertemu garis dasar yang sama, sementara daftar
 * bergaris terbaca seperti tabel data.
 *
 * Sekarang: judul berdiri sendiri di atas, tiga foto jadi kartu ber-radius
 * sebaris dengan tinggi sama.
 *
 * 31 Jul 2026 (klien: "hapus tabel tahun-tahun" + "terlalu banyak elemen
 * card"): daftar "Rekaman peristiwa" (`graduateOutcomes`, kartu berkelompok
 * ber-badge-tahun di bawah tiga foto ini) DIHAPUS. Tiga foto alumni di atas
 * tetap — itu tiga cerita berbeda dengan fotonya sendiri, bukan daftar
 * tahun berulang.
 *
 * TODO(aset D1): art direction meminta potret 4:5 environmental. Tiga foto
 * alumni yang ada semuanya LANDSCAPE dan kecil (789×586, 1024×554,
 * 568×486), jadi dipasang pada bingkai 4:3 seragam. Section ini baru penuh
 * setelah 6 potret 4:5 tersedia. Lihat docs/ART_DIRECTION.md §5.2.
 */
const alumniPhotos = [
  {
    photo: photos.alumniJapan,
    caption: "Alumni SMK Mutu di Jepang",
  },
  {
    photo: photos.alumniMalaysia,
    caption:
      "Alisya Hanum Pertiwi — karyawan terbaik, PT Jabil Enterprise Penang, Malaysia, 2019",
  },
  {
    photo: photos.alumniSulianto,
    caption: "Sulianto — teknisi KRI, TNI AL, 2020",
  },
];

export function OutcomesSection() {
  return (
    <section className="bg-white py-16 md:py-24" aria-labelledby="lulusan-title">
      <div className="container-hp">
        <div className="max-w-2xl">
          <p className="eyebrow-hp text-gold-600">Lulusan</p>
          <h2
            id="lulusan-title"
            className="font-sans mt-3.5 text-[26px] leading-[1.15] font-medium tracking-[-0.01em] text-primary-800 md:text-[36px]"
          >
            Ke mana lulusan kami bekerja.
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-slate-blue">
            <span className="font-semibold text-ink">
              Kejadian nyata, bukan statistik agregat.
            </span>{" "}
            Daftar di bawah adalah peristiwa penempatan lulusan yang pernah
            diberitakan sekolah, dengan tahunnya. Angka penyerapan kerja untuk
            seluruh lulusan belum tersedia dan sedang dikonfirmasi ke sekolah —
            jadi tidak dicantumkan.
          </p>
        </div>

        <ul className="reveal-stagger mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {alumniPhotos.map(({ photo, caption }) => (
            <li
              key={photo.src}
              className="group overflow-hidden rounded-2xl border border-line bg-white transition-[transform,box-shadow,border-color] duration-250 ease-out hover:-translate-y-1 hover:border-primary-800/15 hover:shadow-[0_22px_40px_-16px_rgba(16,26,69,0.26)]"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <p className="px-5 py-4 text-[13.5px] leading-relaxed text-slate-blue">
                {caption}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
