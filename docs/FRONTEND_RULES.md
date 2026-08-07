# FRONTEND_RULES.md — Aturan kode

Pemilik tunggal untuk **aturan tingkat kode**: batas Server/Client, lapisan data,
TypeScript, routing, form, dan API. Bentuk komponen ada di `COMPONENT_SYSTEM.md`;
anggaran ada di `PERFORMANCE_RULES.md`.

---

## 1. Peringatan versi

`AGENTS.md` benar dan berlaku: **Next.js 16 mengandung breaking change terhadap
konvensi yang mungkin ada di memori model.** Sebelum menulis kode yang menyentuh
API framework — route handler, `params`, caching, konfigurasi image, middleware —
**baca `node_modules/next/dist/docs/` di repo ini.** Jangan menebak dari ingatan.

Yang sudah terverifikasi berjalan di repo ini:
- App Router dengan `page.tsx`, `layout.tsx`, `loading.tsx`
- `generateStaticParams` untuk `/academics/[level]` dan `/news/[slug]`
- `metadata` / `viewport` export
- `sitemap.ts`, `robots.ts`
- `next/font/google`
- Tailwind v4 CSS-first via `@theme`

---

## 2. Batas Server / Client

Aturan tunggal terpenting untuk performa.

**Default: Server Component.** `"use client"` hanya jika komponen butuh salah satu:
`useState`, `useEffect`, `useRef` ke DOM, event handler, atau API browser.

Saat ini **17 komponen client**. Target **≤8** setelah:
- `smooth-scroll.tsx` dihapus (`MOTION_SYSTEM.md` §5)
- `counter.tsx` dihapus (`COMPONENT_SYSTEM.md` §5)
- `parallax.tsx` dihapus
- `reveal.tsx` menjadi CSS-only: satu varian `fade-up` lewat
  `animation-timeline: view()` di dalam `@supports`, tanpa animasi sebagai fallback.
  Jika `@supports` gagal, konten tampil langsung — bukan tersembunyi. Satu
  `IntersectionObserver` bersama diizinkan sebagai alternatif jika `@supports`
  terbukti terlalu sempit; **16 observer terpisah tidak.**
- `logo.tsx` sudah Server Component — pertahankan (hanya `next/image` + `Link`)

**Pola yang benar:** dorong batas client sedalam mungkin.

```tsx
// ✅ Section adalah server; hanya tombolnya client
export function FaqSection({ items }: { items: FaqItem[] }) {
  return (
    <section>
      <SectionHeading title="Tanya Jawab" />
      {items.map((i) => <FaqDisclosure key={i.question} item={i} />)}
    </section>
  );
}
```

```tsx
// ❌ Seluruh section menjadi client karena satu tombol
"use client";
export function FaqSection() { const [open, setOpen] = useState(0); /* … */ }
```

**Jangan** meneruskan fungsi, kelas, atau `Date` melalui batas server→client.
Registry ikon berbasis string (`lib/icon-map.ts`) sudah menyelesaikan ini dengan
benar untuk ikon — pertahankan polanya untuk hal lain.

---

## 3. Lapisan data

Struktur saat ini (`lib/data/*.ts` sebagai TS const) **benar untuk skala ini** dan
harus dipertahankan. Ia memberi type safety, nol biaya runtime, dan konten yang
sepenuhnya statis.

Aturan:

1. **Satu file per domain.** `lib/data/misc.ts` saat ini 18 KB berisi enam domain
   berbeda (events, faqs, achievements, gallery, values, timeline, schedule,
   admissions, scholarships). Pecah: `events.ts`, `faq.ts`, `achievements.ts`,
   `gallery.ts`, `admissions.ts`.
2. **Setiap fakta punya `verification`.** Tipe dan aturan render di
   `CONTENT_STRATEGY.md` §2. Ini bukan opsional — build harus gagal jika data
   `pending` dirender ke JSON-LD.
3. **Tanpa duplikasi fakta.** Setiap fakta hidup di satu tempat. Pelanggaran saat
   ini: NPSN ada di `lib/site.ts` **dan** hardcode di `footer.tsx:150` (dengan nilai
   berbeda). Tahun berdiri ada di `site.ts` **dan** di `misc.ts` timeline (nilai
   berbeda).
4. **`lib/site.ts` tetap sumber tunggal identitas.** Semua komponen membacanya;
   tidak ada yang hardcode.
5. **Data mentah bukan data terformat.** Tanggal disimpan ISO, diformat di render
   (`lib/utils.ts` sudah benar).
6. **Ketika data pindah ke CMS/database** (untuk BKK, PPDB, BLUD yang berubah
   sering), pertahankan bentuk tipe yang sama sehingga komponen tidak berubah.

---

## 4. Routing

Struktur URL yang direkomendasikan, mengikuti IA di `UX_GUIDELINES.md` §1:

```
/                              beranda
/jurusan                       indeks 10 kompetensi keahlian
/jurusan/[slug]                halaman jurusan  ← SEO lokal terpenting
/profil                        tentang, visi-misi, sejarah
/profil/pimpinan
/profil/fasilitas
/prestasi
/kehidupan-siswa
/kehidupan-siswa/boarding
/ppdb                          alur, syarat, jadwal
/ppdb/biaya
/ppdb/beasiswa
/ppdb/formulir
/ppdb/status                   cek status pendaftaran
/industri                      kerja sama industri
/industri/pkl
/industri/bkk                  bursa kerja khusus
/industri/lulusan              lulusan terbaik & penempatan
/produk                        unit produksi / BLUD
/berita  /berita/[slug]
/agenda
/faq
/kontak
/kebijakan-privasi             wajib sebelum form aktif
```

Aturan:
- **Slug bahasa Indonesia**, huruf kecil, tanda hubung.
- **Rute lama harus di-redirect**, bukan dihapus.
  `/about`→`/profil`, `/academics`→`/jurusan`, `/admissions`→`/ppdb`,
  `/achievements`→`/prestasi`, `/student-life`→`/kehidupan-siswa`,
  `/facilities`→`/profil/fasilitas`, `/news`→`/berita`, `/events`→`/agenda`,
  `/contact`→`/kontak`, `/scholarships`→`/ppdb/beasiswa`.
  Rute `/academics/boarding` dan `/academics/smk` dihapus konsepnya — redirect
  ke `/kehidupan-siswa/boarding` dan `/jurusan`.
- **`generateStaticParams`** untuk semua rute dinamis. Sudah dilakukan — pertahankan.
- **`generateMetadata`** untuk semua halaman dinamis; `createMetadata()` di
  `lib/seo.ts` sudah menyediakan bentuknya.
- **`sitemap.ts` harus diperbarui** setiap kali rute ditambah. Saat ini ia
  mendaftar rute lama.

---

## 5. TypeScript

`strict: true` sudah aktif. Tambahan yang direkomendasikan di `tsconfig.json`:

```json
"noUncheckedIndexedAccess": true,
"noImplicitOverride": true,
"exactOptionalPropertyTypes": true
```

Aturan:
- **`any` dilarang.** Gunakan `unknown` + penyempitan.
- **Tanpa `as` kecuali setelah validasi.** Zod adalah jalur yang benar.
- **Tipe diturunkan dari data** bila memungkinkan: `typeof navigation[number]`
  (sudah dipakai di `navbar.tsx:362` — benar).
- **`satisfies` untuk objek konfigurasi**, agar literal tetap sempit
  (sudah dipakai di `icon-map.ts:110` — benar).
- **Tanpa `React.FC`.** Deklarasikan props sebagai interface bernama.
- **Tanpa enum.** Gunakan union literal.
- `as const` untuk objek data yang tidak berubah (`lib/site.ts` sudah benar).

---

## 6. Form & mutasi

Form saat ini **mensimulasikan** submit — `setTimeout(1100)` lalu menampilkan sukses
(`admission-form.tsx:24-28`), sambil menjanjikan kontak dalam 1×24 jam. Ini harus
diganti sebelum apa pun yang lain.

### Arsitektur

```
Client (RHF + Zod)  → validasi UX cepat
       ↓
Server Action / route handler
       ↓
Validasi ulang dengan skema Zod yang SAMA   ← wajib
       ↓
Simpan (DB / Sheets / email)  +  kirim tanda terima
       ↓
Kembalikan hasil bertipe { ok } | { error, fieldErrors }
```

Aturan:

1. **Validasi ulang di server, selalu.** Validasi client adalah kenyamanan, bukan
   keamanan. Skema yang sama di `lib/validators.ts` dipakai di kedua sisi.
2. **Tanpa `alert()`/`confirm()`.**
3. **Idempotensi.** Klik ganda tidak boleh menghasilkan dua pendaftaran. Gunakan
   token idempoten atau deduplikasi berbasis (email, tanggal).
4. **Rate limit di server**, bukan hanya di UI.
5. **Honeypot + delay minimum**, bukan CAPTCHA. Situs sekolah tidak boleh memasang
   CAPTCHA yang menghalangi orang tua.
6. **Kembalikan error per-field** ke UI, bukan satu pesan umum.
7. **Kirim tanda terima** ke email/WhatsApp pendaftar. Tanpa ini pengguna tidak
   punya bukti.
8. **Log kegagalan ke server**, jangan telan diam-diam.
9. **Data pribadi anak di bawah umur**: minimalkan yang dikumpulkan, enkripsi
   transport dan penyimpanan, batasi akses, dokumentasikan retensi
   (`UX_GUIDELINES.md` §4).

---

## 7. Endpoint API

Untuk chatbot, BKK, dan cek status.

- Route handler di `app/api/*/route.ts`, dengan validasi input Zod.
- **Tanpa kunci API di client.** Chatbot memanggil route handler kita; route handler
  memanggil penyedia model. Kunci hanya di env server.
- Timeout eksplisit pada semua panggilan keluar. Panggilan tanpa timeout adalah
  kebocoran yang akan muncul tepat saat stress test.
- Rate limit per IP di Nginx (`PERFORMANCE_RULES.md` §5).
- **Degradasi anggun:** kegagalan API tidak boleh menjatuhkan render halaman.
- Variabel lingkungan: dokumentasikan di `.env.example`, jangan pernah commit
  `.env.local`.
- Batasi ruang lingkup jawaban chatbot ke konten situs; sertakan penafian
  (`UX_GUIDELINES.md` §7).

---

## 8. Higiene repo

- **Hapus dari version control:** `tsconfig.tsbuildinfo` (146 KB build artifact),
  `.vercel/` (arsitektur yang salah untuk lomba — `COMPETITION_GUIDE.md` §5).
  Tambahkan ke `.gitignore`.
- **Hapus** `public/logo.png` 102 KB dan `app/icon.png` duplikatnya; ganti dengan
  SVG (`BRAND_GUIDE.md` §6).
- **`npm run dev` memakai `--webpack`** (`package.json:6`) padahal build memakai
  Turbopack. Perbedaan dev/prod adalah sumber bug yang sulit dilacak — selaraskan
  keduanya.
- **Tidak ada test sama sekali.** Minimum yang layak sebelum final:
  - Unit test untuk `lib/validators.ts` (skema form) — ini yang paling berisiko
  - Smoke test bahwa setiap rute merender 200
  - `npm run build` di CI pada setiap push
- **Tidak ada CI.** Satu GitHub Action yang menjalankan `lint` + `build` cukup, dan
  memberi bukti nyata untuk peran DevOps saat QnA.

---

## 9. Aturan yang tidak boleh dilanggar

1. Jangan `"use client"` tanpa alasan yang bisa dinamai.
2. Jangan `<img>` untuk foto konten — `next/image` dengan dimensi.
3. Jangan mengambil data di client untuk konten yang bisa statis.
4. Jangan `useEffect` untuk sesuatu yang bisa dihitung saat render.
5. Jangan hardcode fakta yang sudah ada di `lib/site.ts`.
6. Jangan tambah dependency tanpa menghapus dependency.
7. Jangan `transition-all` — sebutkan propertinya.
8. Jangan nilai ajaib — pakai token.
9. Jangan `console.log` di kode yang dikirim.
10. Jangan merge jika `npm run build` atau `npm run lint` gagal.
