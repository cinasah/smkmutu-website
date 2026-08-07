# COMPONENT_SYSTEM.md — Sistem komponen

Pemilik tunggal untuk **inventaris komponen, kontrak API, dan aturan komposisi**.
Perilaku antarmuka ada di `UX_GUIDELINES.md`; token visual ada di
`COLOR_SYSTEM.md` / `TYPOGRAPHY_GUIDE.md` / `MOTION_SYSTEM.md`.

---

## 1. Diagnosis

Repo punya **34 komponen**. Kerangkanya bagus — `ui/` untuk primitif, `layout/`
untuk kerangka, `shared/` untuk komposit, `forms/` untuk form. Masalahnya bukan
struktur, melainkan **inflasi kosakata**:

- **8 komponen kartu** berbagi resep visual identik
  (`rounded-3xl border-line bg-white shadow-soft hover:-translate-y-1.5`).
  Berita, guru, fasilitas, dan prestasi punya bobot visual yang sama persis —
  jadi tidak ada hierarki.
- **`rounded-3xl` dipakai 103 kali di 39 file** — satu radius untuk chip, kartu,
  panel mega menu, dan blok CTA raksasa.
- **5 varian tombol** (`primary`, `gold`, `outline`, `ghost`, `outline-light`)
  untuk situs yang butuh 3.
- **5 "tone" gambar** yang seluruhnya akan usang begitu foto asli masuk.
- `sections/home/news-events.tsx` mengekspor **dua** section yang secara struktur
  identik dan dirender berdampingan.

`DESIGN_BIBLE.md` P4: *kurangi kosakata, bukan tambah*. Bagian §3–§6 di bawah
adalah pelaksanaannya.

---

## 2. Aturan lapisan

```
components/ui/       Primitif. Tanpa logika bisnis, tanpa impor data.
components/layout/   Kerangka situs. Boleh mengimpor navigasi.
components/shared/   Komposit lintas halaman. Menerima data lewat props.
components/features/ BARU — komponen milik satu domain (jurusan, ppdb, bkk, blud).
sections/            Perakit khusus halaman. Boleh mengimpor data langsung.
```

Aturan:
- **Ketergantungan mengalir satu arah**: `sections → features → shared → ui`.
  Tidak pernah sebaliknya.
- **`ui/` tidak pernah mengimpor dari `lib/data/`.**
- **Komponen `shared/` menerima data lewat props**, tidak mengimpornya. Saat ini
  `sections/home/*` mengimpor data langsung — itu benar untuk lapisan section.
- Server Component secara default. `"use client"` hanya jika ada state, effect,
  atau event handler. Saat ini 17 komponen client; setelah motion diturunkan ke
  CSS, targetnya **≤8** (`FRONTEND_RULES.md` §2).

---

## 3. Primitif (`components/ui/`)

| Komponen | Status | Perubahan yang diperlukan |
| --- | --- | --- |
| `button.tsx` | Pertahankan | Kurangi 5 varian → **3**: `primary` (biru), `accent` (emas, aksi utama saja), `ghost`. Hapus `outline` dan `outline-light` — di atas foto gunakan `ghost` dengan lapisan pelindung. Hover 300 ms → 100 ms. |
| `badge.tsx` | Pertahankan | Tambahkan varian semantik (`success`/`warning`/`danger`) memakai token baru di `COLOR_SYSTEM.md` §3. |
| `field.tsx` | Pertahankan | Sudah punya label eksplisit + `error`. Tambahkan `hint`, `optional`, dan `inputMode`. Ganti `text-red-500` → `--color-danger`. |
| `accordion.tsx` | Pertahankan | Ganti animasi tinggi dengan `grid-template-rows: 0fr→1fr`. |
| `tabs.tsx` | Pertahankan | Verifikasi pola roving tabindex + `aria-controls`. |
| `modal.tsx` | Pertahankan | Verifikasi focus trap, pengembalian fokus, dan `aria-modal`. |
| `skeleton.tsx` | Pertahankan | Ganti shimmer bergerak → pulse opacity (`MOTION_SYSTEM.md` §6). |
| **`table.tsx`** | **Baru** | Jadwal PPDB, biaya, lowongan BKK, daftar prestasi. Wajib scroll horizontal + `<caption>` + `scope` pada header. |
| **`disclosure.tsx`** | **Baru** | Show/hide sederhana tanpa semantik akordeon. |

**Kontrak `Button` yang sudah benar dan harus dijaga:** ia merender `<Link>` saat
ada `href`, `<button>` saat tidak. Jangan pernah membuat `<div onClick>`.

---

## 4. Sistem kartu — 8 → 3

Ganti delapan kartu dengan **tiga tingkat prominence**. Perbedaannya struktural,
bukan sekadar warna.

### `FeatureCard` — satu per section, maksimal
Untuk satu hal terpenting di sebuah section: jurusan unggulan, prestasi utama,
alumni sorotan.
Struktur: gambar besar · judul `heading-3` · deskripsi · aksi eksplisit.
Boleh asimetris, boleh mengambil 2 kolom grid.

### `ContentCard` — kerja utama
Untuk daftar sejenis: jurusan, berita, mitra, produk BLUD, lowongan.
Struktur: gambar 3:2 · meta · judul `heading-4` · ringkasan 2 baris · stretched link.
Radius **16 px** (bukan 24). Hover: `translateY(-2px)` + bayangan preset.

### `ListItem` — padat
Untuk data yang sifatnya daftar: prestasi sekunder, agenda, dokumen, FAQ.
Tanpa gambar, tanpa border kartu, hanya pemisah. Ini yang paling hilang sekarang —
delapan prestasi menjadi delapan kartu besar padahal seharusnya satu daftar padat.

**Aturan radius berbasis ukuran** (menggantikan `rounded-3xl` universal):

| Ukuran elemen | Radius |
| --- | --- |
| Chip, badge, input | 8 px |
| Tombol | penuh (pill) |
| ContentCard, panel kecil | 16 px |
| FeatureCard, blok besar | 24 px |
| Blok layar penuh | 32 px |

---

## 5. Komposit (`components/shared/`)

| Komponen | Nasib |
| --- | --- |
| `cards.tsx` (6 kartu) | **Diganti** oleh §4 |
| `placeholder-image.tsx` | **Dihapus** — lihat `PHOTOGRAPHY_GUIDE.md` §2 |
| `parallax.tsx` | **Dihapus** — melanggar `MOTION_SYSTEM.md` M3 |
| `smooth-scroll.tsx` | **Dihapus** — lihat `MOTION_SYSTEM.md` §5 |
| `counter.tsx` | **Dihapus** — menganimasikan data yang tidak diverifikasi |
| `reveal.tsx` | Disederhanakan → **CSS-only**, satu varian (`fade-up`, 16 px, 420 ms). Mekanismenya di `FRONTEND_RULES.md` §2. Aturan penting: kegagalan dukungan browser berarti konten **tampil**, bukan tersembunyi. |
| `carousel.tsx` | Dipertahankan **hanya untuk galeri foto**. Jangan dipakai untuk konten penting — konten dalam carousel jarang dilihat. |
| `section-heading.tsx` | Dipertahankan, tetapi `eyebrow` menjadi **opsional**. Ketika setiap section punya eyebrow, eyebrow berhenti berarti. |
| `cta-banner.tsx` | Diserap ke section PPDB |
| `gallery-grid.tsx`, `faq-explorer.tsx`, `breadcrumbs.tsx`, `page-hero.tsx`, `json-ld.tsx` | Dipertahankan |

---

## 6. Komponen baru untuk scope lomba

Ini yang belum ada dan wajib. Kontrak API di bawah adalah kontrak — implementasi
boleh berbeda, bentuk data tidak.

```ts
// features/jurusan/
MajorCard      { major: Major; prominence?: "feature" | "content" }
MajorGrid      { majors: Major[]; groupBy?: "bidang" }
CareerPathList { paths: string[] }        // profil pekerjaan lulusan
CompetencyList { items: string[]; certifications?: string[] }

// features/ppdb/
AdmissionTimeline { waves: AdmissionWave[] }
AdmissionForm     { onSubmit: (v) => Promise<Result> }   // nyata, bukan setTimeout
FeeTable          { rows: Sourced<FeeRow>[] }            // hormati status verifikasi
StatusChecker     { }                                     // cek status pendaftaran

// features/industri/
PartnerLogoWall { partners: IndustryPartner[] }
JobBoard        { postings: JobPosting[]; filterBy?: "jurusan" }
AlumniSpotlight { alumni: Alumnus[] }
PartnershipForm { }                                       // untuk Pak Budi

// features/blud/
ProductCard { product: Product }
ProductGrid { products: Product[]; groupBy?: "unitProduksi" }
OrderCta    { product: Product }                          // WhatsApp deep link

// shared/
SponsorStrip { }   // 5 logo wajib lomba, monokrom, footer
ChatWidget   { }   // lazy, tidak pernah membuka sendiri
```

**`SponsorStrip` catatan implementasi:** kelima logo SVG inline atau satu sprite,
total ≤20 KB, `alt` menyebut nama organisasi. Aturan penempatan:
`BRAND_GUIDE.md` §7.

---

## 7. Aturan penulisan komponen

1. **Props polos.** Terima data, bukan konfigurasi. `<MajorCard major={m} />`
   bukan `<Card title=… image=… icon=… variant=… tone=… />`.
2. **Tanpa prop `variant` untuk perbedaan kosmetik.** Jika dua varian punya
   struktur berbeda, itu dua komponen. Jika hanya berbeda warna, itu prop
   `tone` — dan kemungkinan besar tidak perlu ada.
3. **Batas maksimal 150 baris.** `navbar.tsx` saat ini **478 baris** dengan tiga
   komponen di dalamnya; pecah menjadi `navbar/`, `mega-menu.tsx`,
   `mobile-drawer.tsx`, `search-modal.tsx`.
4. **Elemen semantik.** `<article>` untuk kartu konten, `<nav>` untuk navigasi,
   `<figure>`/`<figcaption>` untuk media bertakarir. Sudah dilakukan di
   `cards.tsx` — pertahankan.
5. **Stretched link, bukan div yang diklik.** Pola di `cards.tsx:49-53` benar;
   replikasi.
6. **Ikon selalu `aria-hidden="true"`** kecuali ia satu-satunya isi kontrol —
   dan dalam kasus itu kontrolnya butuh `aria-label`.
7. **Jangan `transition-all`.** Sebutkan properti: `transition-[transform,opacity]`.
8. **Tanpa nilai ajaib.** `text-[15px]`, `size-[560px]`, `duration-400` harus
   menjadi token.

---

## 8. Definition of Done komponen

- [ ] Server Component, kecuali ada alasan tertulis di komentar
- [ ] Semua ukuran, warna, dan durasi memakai token
- [ ] Dapat dioperasikan dengan keyboard; ring fokus terlihat di latar terang & gelap
- [ ] Tidak ada informasi yang hanya muncul saat hover
- [ ] Bekerja pada 360 px tanpa kehilangan konten
- [ ] Bekerja saat teks di-zoom 200%
- [ ] Menghormati `prefers-reduced-motion`
- [ ] Menangani state kosong dan error, bukan hanya state terisi
- [ ] `npm run build` dan `npm run lint` bersih
