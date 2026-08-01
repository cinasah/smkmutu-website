import type { NavItem, NavLink } from "@/types";
import { majors } from "@/lib/data/majors";
import { achievements } from "@/lib/data/achievements";
import { extracurricularTotal, libraryServices } from "@/lib/data/school-record";
import { photos } from "@/lib/media";

/**
 * Navigasi FINAL — dikunci oleh docs/IA_FINAL.md §7.
 *
 * Struktur berasal dari pemetaan menu resmi sekolah (arsip 2026-02-02) ke
 * navigasi target. Jangan tambah/kurangi item tanpa mengubah IA_FINAL.md
 * lebih dulu.
 *
 * Item navigasi target yang sengaja BELUM dipasang karena situs lama tidak
 * menyediakan konten apa pun untuknya — memasang link ke halaman kosong
 * lebih buruk daripada tidak memasangnya sama sekali:
 *   Tentang  → Sambutan Kepala Sekolah, Struktur Organisasi, Guru & Tendik
 * Rute + link menyusul begitu sekolah mengirim materinya. Backlog: IA_FINAL.md §8.
 *
 * DIPASANG 30 Jul 2026 (sprint desain halaman dalam): BKK, PKL, dan Alumni
 * kini punya rute — /layanan, dibangun dari `_design_import/Layanan.dc.html`.
 * Yang berubah bukan sumbernya, melainkan bahwa `lib/data/industry.ts`
 * memuat rekrutmen, penempatan PKL, dan jejak lulusan yang tiap barisnya
 * dikutip dari pos berita bertanggal di domain sekolah sendiri.
 *
 * Redesign beranda (Home Masthead.dc.html): "Beranda" dan "Kontak" dilepas
 * dari baris nav utama — logo sudah jadi tautan beranda, dan kontak pindah
 * ke footer + section penutup. Item "Prestasi" ditambah sebagai menu
 * megamenu keempat, sejajar Tentang/Program/Layanan, dengan kolom yang
 * disusun dari `lib/data/achievements.ts` (data terverifikasi) — BUKAN dari
 * daftar prestasi karangan yang ada di skrip desain aslinya.
 *
 * Perbaikan header (30 Jul 2026): pass sebelumnya salah mencampur
 * `Home.dc.html` (sentence-case, tanpa search/lang toggle, cuma "Program"
 * bermega-menu) dengan `Home Masthead.dc.html` (uppercase tracked, search
 * panel, lang toggle, keempat item bermega-menu) — klien sudah konfirmasi
 * `Home Masthead.dc.html` yang jadi acuan tunggal. `featured.kicker` dan
 * `featured.image` ditambahkan di sini supaya kartu promo mega-menu punya
 * struktur visual yang sama (gambar di atas, kicker+judul di bawah) —
 * `image` selalu foto asli dari `lib/media.ts` (Kampus/praktik/prestasi
 * yang memang sudah dipakai di halaman lain), bukan foto stok placeholder
 * seperti di skrip desain aslinya. `description`/`cta` dipertahankan
 * (dirender sebagai teks tersembunyi/`sr-only` di kartu promo) supaya
 * pengguna pembaca layar tetap dapat konteks penuh yang tidak muncul
 * secara visual di kartu bergaya Masthead.
 */
const achievementLinks: NavLink[] = achievements.map((a) => ({
  label: a.title,
  href: "/achievements",
  description: `${a.year} · ${a.scope}`,
}));

export const navigation: NavItem[] = [
  // "Beranda" diminta klien secara eksplisit (30 Jul 2026). Home Masthead.dc.html
  // sendiri mengandalkan logo sebagai satu-satunya tautan beranda, tapi tautan
  // teks eksplisit lebih mudah ditemukan — terutama di drawer seluler, tempat
  // logo tidak ikut tampil.
  {
    label: "Beranda",
    href: "/",
  },
  {
    label: "Tentang",
    href: "/about",
    columns: [
      {
        title: "Profil Sekolah",
        links: [
          {
            label: "Profil Sekolah",
            href: "/about",
            description: "Berdiri 1994, dua kampus, dan perjalanannya",
            icon: "landmark",
          },
          {
            label: "Visi & Misi",
            href: "/about#visi-misi",
            description: "Visi, lima misi, dan delapan tujuan sekolah",
            icon: "target",
          },
          {
            label: "Akreditasi",
            href: "/about#akreditasi",
            description: "Status akreditasi kompetensi keahlian",
            icon: "badge-check",
          },
        ],
      },
      {
        title: "Orang & Tempat",
        links: [
          {
            label: "Staf Kepemimpinan",
            href: "/about/leadership",
            description: "Tim yang menjalankan sekolah",
            icon: "users",
          },
          {
            label: "Fasilitas",
            href: "/facilities",
            description: "Graha Teknologi, Titanium Building, bengkel, dan lab",
            icon: "building",
          },
        ],
      },
    ],
    featured: {
      kicker: "Profil",
      title: "Kunjungi Kampus Kami",
      description:
        "Kampus I untuk ruang praktik, Kampus II untuk layanan dan ruang teori.",
      href: "/contact",
      cta: "Lihat Lokasi",
      image: photos.titanium,
    },
  },
  {
    label: "Program",
    href: "/jurusan",
    columns: [
      {
        title: "Akademik",
        links: [
          {
            label: "Jurusan",
            href: "/jurusan",
            description: `${majors.length} konsentrasi keahlian`,
            icon: "compass",
          },
          {
            label: "Kelas Industri",
            href: "/academics/programs",
            description: "Kelas kerja sama United Tractors, Daihatsu, Yamaha, Samsung, Panasonic",
            icon: "handshake",
          },
        ],
      },
      {
        title: "Di Luar Kelas",
        links: [
          {
            label: "Ekstrakurikuler",
            href: "/student-life",
            description: `${extracurricularTotal} kegiatan: bela diri, olahraga, keislaman, seni, teknologi`,
            icon: "dumbbell",
          },
          {
            label: "Boarding School",
            href: "/academics/boarding",
            description: "Asrama putra & putri, berjalan sejak 2018",
            icon: "backpack",
          },
          {
            label: "Prestasi",
            href: "/achievements",
            description: "Capaian siswa tingkat regional, nasional, internasional",
            icon: "trophy",
          },
        ],
      },
    ],
    featured: {
      kicker: "Unggulan",
      title: "Bingung Pilih Jurusan?",
      description:
        "Lihat kode kelas, bidang, dan ke mana lulusan tiap jurusan bekerja.",
      href: "/jurusan",
      cta: "Lihat Jurusan",
      image: photos.practiceTkr,
    },
  },
  {
    label: "Layanan",
    href: "/layanan",
    columns: [
      {
        title: "Layanan Siswa",
        links: [
          {
            label: "Layanan Sekolah",
            href: "/layanan",
            description: "BKK, PKL, perpustakaan, dan alumni",
            icon: "handshake",
          },
          {
            label: "Bursa Kerja Khusus",
            href: "/layanan#bkk",
            description: "Rekrutmen mitra industri di sekolah",
            icon: "hand-coins",
          },
          {
            label: "Praktik Kerja Lapangan",
            href: "/layanan#pkl",
            description: "Penempatan PKL bersama mitra industri",
            icon: "clipboard",
          },
          {
            label: "Alumni",
            href: "/layanan#alumni",
            description: "Ke mana lulusan SMK Mutu pergi",
            icon: "users",
          },
          {
            label: "Perpustakaan",
            href: "/layanan#perpustakaan",
            description: `${libraryServices.length} layanan perpustakaan sekolah`,
            icon: "library",
          },
          {
            label: "Beasiswa",
            href: "/scholarships",
            description: "Jalur beasiswa dan keringanan biaya",
            icon: "hand-coins",
          },
        ],
      },
      {
        title: "Informasi",
        links: [
          {
            label: "Berita",
            href: "/news",
            description: "Kabar dan pengumuman sekolah",
            icon: "newspaper",
          },
          {
            label: "Agenda",
            href: "/events",
            description: "Kalender kegiatan",
            icon: "calendar-days",
          },
          {
            label: "Galeri",
            href: "/gallery",
            description: "Dokumentasi kegiatan",
            icon: "camera",
          },
          {
            label: "Tanya Jawab",
            href: "/faq",
            description: "Pertanyaan yang sering diajukan",
            icon: "lightbulb",
          },
        ],
      },
    ],
    featured: {
      kicker: "Pendaftaran",
      title: "SPMB",
      description:
        "Pendaftaran siswa baru di Kampus I dan Kampus II, atau online.",
      href: "/admissions",
      cta: "Daftar Sekarang",
      image: photos.campusMood,
    },
  },
  {
    label: "Prestasi",
    href: "/achievements",
    columns: [
      {
        title: "Robotik & internasional",
        links: achievementLinks.filter((l) => l.description?.includes("Internasional")),
      },
      {
        title: "Nasional & sekolah",
        links: achievementLinks.filter((l) => !l.description?.includes("Internasional")),
      },
    ],
    featured: {
      kicker: "Capaian",
      title: "Rekaman capaian",
      description: `${achievements.length} prestasi tercatat, tiap capaian punya sumber dan tahunnya.`,
      href: "/achievements",
      cta: "Lihat semua prestasi",
      image: photos.achievements,
    },
  },
];

/** Flat index of all pages — used by the search palette. */
export const searchIndex: NavLink[] = [
  { label: "Beranda", href: "/", description: "Halaman utama" },
  { label: "Profil Sekolah", href: "/about", description: "Sejarah sejak 1994, dua kampus, visi, misi, tujuan, akreditasi" },
  { label: "Visi & Misi", href: "/about#visi-misi", description: "Visi, lima misi, dan delapan tujuan sekolah" },
  { label: "Akreditasi", href: "/about#akreditasi", description: "Status akreditasi kompetensi keahlian" },
  { label: "Staf Kepemimpinan", href: "/about/leadership", description: "Tim yang menjalankan sekolah" },
  { label: "Fasilitas", href: "/facilities", description: "Graha Teknologi, The Titanium Building, bengkel, laboratorium, perpustakaan" },
  { label: "Jurusan", href: "/jurusan", description: `${majors.length} konsentrasi keahlian SMK Mutu` },
  ...majors.map((major) => ({
    label: `${major.code} — ${major.name}`,
    href: `/jurusan/${major.slug}`,
    description: `Konsentrasi keahlian ${major.name}`,
  })),
  { label: "Kelas Industri", href: "/academics/programs", description: "Kelas kerja sama United Tractors, Daihatsu, Yamaha, Samsung, Panasonic" },
  { label: "Ekstrakurikuler", href: "/student-life", description: `${extracurricularTotal} kegiatan bela diri, olahraga, keislaman, seni, teknologi` },
  { label: "Boarding School", href: "/academics/boarding", description: "Asrama putra dan putri, berjalan sejak 2018" },
  { label: "Prestasi", href: "/achievements", description: "Capaian siswa regional, nasional, internasional" },
  { label: "SPMB", href: "/admissions", description: "Pendaftaran siswa baru: gelombang, syarat, biaya, lokasi" },
  { label: "Layanan Sekolah", href: "/layanan", description: "BKK, PKL, perpustakaan, dan jejaring alumni" },
  { label: "Bursa Kerja Khusus", href: "/layanan#bkk", description: "Rekrutmen mitra industri di sekolah" },
  { label: "Praktik Kerja Lapangan", href: "/layanan#pkl", description: "Penempatan PKL bersama mitra industri" },
  { label: "Alumni", href: "/layanan#alumni", description: "Ke mana lulusan SMK Mutu pergi" },
  { label: "Perpustakaan", href: "/layanan#perpustakaan", description: `${libraryServices.length} layanan perpustakaan sekolah` },
  { label: "Beasiswa", href: "/scholarships", description: "Jalur beasiswa dan keringanan biaya" },
  { label: "Berita", href: "/news", description: "Kabar dan pengumuman sekolah" },
  { label: "Agenda", href: "/events", description: "Kalender kegiatan sekolah" },
  { label: "Galeri", href: "/gallery", description: "Dokumentasi kegiatan" },
  { label: "Tanya Jawab", href: "/faq", description: "Pertanyaan yang sering diajukan" },
  { label: "Kontak", href: "/contact", description: "Kampus I, Kampus II, telepon, email" },
];
