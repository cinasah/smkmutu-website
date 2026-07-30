# PERFORMANCE_RULES.md — Performa

**Performa bernilai 40% dari nilai final** — kategori terbesar, dan satu-satunya
yang seluruhnya di tangan engineering (`COMPETITION_GUIDE.md` §1). Kriterianya:
*kestabilan akses, kecepatan loading, dan kemampuan menghadapi trafik tinggi tanpa
gangguan.*

Dokumen ini adalah pemilik tunggal anggaran performa dan rencana pengujian.

---

## 1. Perangkat referensi

Semua angka target diukur pada, bukan pada laptop pengembang:

| | Spesifikasi |
| --- | --- |
| **Perangkat** | Moto G Power kelas / Android mid-range, CPU throttle 4× |
| **Jaringan** | Slow 4G — 1,6 Mbps turun, 750 kbps naik, RTT 150 ms |
| **Cadangan** | Fast 3G untuk uji ketahanan |

Alasan: ini perangkat Bu Sri (`DESIGN_BIBLE.md` §2). Situs yang cepat di MacBook
dan lambat di sini gagal di kategori 40%.

---

## 2. Kondisi awal

Yang sudah baik:
- **29 route prerendered** (static + SSG). Ini fondasi terbaik yang bisa dimiliki
  untuk performa dan ketahanan trafik.
- Font self-hosted via `next/font` dengan `display: swap`.
- Tidak ada skrip pihak ketiga.

Yang buruk:
- `next.config.ts` **kosong** — tanpa `output: "standalone"` (wajib VPS), tanpa
  konfigurasi gambar, tanpa header cache.
- **`lenis` (~15 KB)** dan **`framer-motion` di 12 komponen client** untuk efek
  yang mayoritas bisa CSS.
- **`public/logo.png` 102 KB, `unoptimized`, dirender 48×48 px**;
  `app/icon.png` duplikat byte-identik → 204 KB aset untuk satu logo.
- **Enam animasi infinite** + `backdrop-filter` pada header `fixed` = compositor
  tidak pernah istirahat.
- **16 `IntersectionObserver`** di beranda.
- `embla-carousel` + `embla-carousel-autoplay` dimuat untuk carousel yang tidak
  esensial.

---

## 3. Anggaran

Mengikat. Melebihi salah satunya = PR ditolak.

### Core Web Vitals (p75, perangkat referensi)
| Metrik | Target | Batas keras |
| --- | --- | --- |
| **LCP** | ≤2,0 s | 2,5 s |
| **INP** | ≤150 ms | 200 ms |
| **CLS** | ≤0,03 | 0,05 |
| TTFB | ≤400 ms | 600 ms |
| TBT | ≤200 ms | 300 ms |

### Ukuran per halaman (terkompresi)
| Aset | Beranda | Halaman dalam |
| --- | --- | --- |
| HTML | ≤60 KB | ≤40 KB |
| CSS | ≤25 KB | ≤25 KB |
| JS (total terkirim) | **≤130 KB** | ≤100 KB |
| Gambar di atas lipatan | 1 × ≤120 KB | 1 × ≤100 KB |
| Font | ≤80 KB (3 bobot) | dibagi (cache) |
| **Total permintaan pertama** | **≤400 KB** | ≤300 KB |

### Ketahanan trafik
| Metrik | Target |
| --- | --- |
| Permintaan/detik pada halaman statis | ≥500 rps, p95 <200 ms |
| Permintaan/detik pada endpoint form | ≥50 rps, p95 <500 ms |
| Tingkat error di bawah beban target | 0% |
| Waktu pulih setelah lonjakan | <5 s |

---

## 4. Aturan

**P-1 — Statis kecuali terbukti perlu dinamis.**
Sudah 29 route static. Jaga. Halaman jurusan, profil, prestasi, dan berita semuanya
statis. Hanya form, chatbot, dan cek status yang butuh server.

**P-2 — Server Component secara default.**
Setiap `"use client"` adalah JS yang dikirim ke ponsel. Saat ini 17; target ≤8.

**P-3 — Anggaran dependency: nol tambahan tanpa pertukaran.**
Menambahkan library berarti menghapus library. Kandidat penghapusan sekarang:
`lenis` (hapus), `embla-carousel-autoplay` (hapus — autoplay carousel juga masalah
a11y), `framer-motion` (batasi ke rute yang benar-benar butuh).

**P-4 — CSS sebelum JS untuk animasi.**
Hover, transisi, dan entrance sederhana pakai CSS. `framer-motion` hanya untuk
orkestrasi yang benar-benar tidak bisa CSS. Katalog: `MOTION_SYSTEM.md` §6.

**P-5 — Setiap gambar dioptimasi, berdimensi, dan `sizes`-nya benar.**
Tanpa `width`/`height` → CLS. Tanpa `sizes` → browser mengunduh varian terlalu besar.

**P-6 — Nol animasi infinite.**
Animasi tak berujung mencegah browser mengistirahatkan compositor. Satu-satunya
pengecualian: pulse skeleton, yang berhenti begitu konten dimuat
(`MOTION_SYSTEM.md` §6).

**P-7 — Tanpa `backdrop-filter` pada elemen besar yang selalu terlihat.**
Header `fixed` memakai latar solid saat scroll.

**P-8 — Chatbot dimuat setelah interaksi, bukan di bundel awal.**
Fitur yang mungkin tidak dipakai tidak boleh dibayar semua pengunjung.

**P-9 — Ukur, jangan rasakan.**
Klaim performa tanpa angka tidak diterima dalam review. Angka juga diperlukan untuk
halaman 4 deck final (`COMPETITION_GUIDE.md` §6).

---

## 5. Arsitektur VPS

Karya wajib di-deploy di server Jagoan Hosting (`COMPETITION_GUIDE.md` §5).
Ini bukan platform serverless; konsekuensinya nyata.

### Konfigurasi Next.js

```ts
// next.config.ts
const nextConfig: NextConfig = {
  output: "standalone",          // wajib untuk VPS — bundel mandiri
  compress: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: { formats: ["image/avif", "image/webp"] },
};
```

> Verifikasi opsi ini terhadap `node_modules/next/dist/docs/` sebelum menerapkan —
> Next.js 16 mengubah beberapa konvensi (`AGENTS.md`).

### Tumpukan

```
Internet
  └─ Nginx / Caddy        TLS, HTTP/2, brotli+gzip, cache header,
     │                    rate limit, akses log
     └─ Node (standalone) systemd atau PM2, restart otomatis
```

### Keputusan penting: optimasi gambar

`next/image` mengoptimasi **saat runtime di server**. Di VPS tunggal saat stress
test, ini titik lemah CPU terbesar yang bisa kita tanam sendiri.

**Keputusan: pra-optimasi seluruh foto ke AVIF + WebP pada waktu build**, simpan di
`public/img/`, dan sajikan sebagai aset statis (`unoptimized` pada `<Image>`, tetapi
`width`/`height`/`sizes` tetap wajib).

Alasan: nol CPU saat trafik puncak, ukuran deterministik, dan tidak ada cache miss
yang bisa merusak p95 tepat saat juri menguji. Biayanya satu langkah build
tambahan. Untuk kategori bernilai 40%, ini pertukaran yang jelas.

Catat keputusan ini dan alasannya di halaman 3 deck final ("Optimasi & Strategi
Skalabilitas") — juri akan menanyakannya.

### Header cache (Nginx)

```nginx
# Aset build ber-hash — abadi
location /_next/static/ {
  add_header Cache-Control "public, max-age=31536000, immutable";
}
# Gambar & font
location /img/ {
  add_header Cache-Control "public, max-age=2592000";
}
# HTML — selalu validasi ulang
location / {
  add_header Cache-Control "public, max-age=0, must-revalidate";
}
```

### Ketahanan

- **Rate limit** pada endpoint form dan chatbot di level Nginx
  (`limit_req_zone`), bukan di aplikasi.
- **Degradasi anggun:** jika chatbot atau form backend mati, halaman statis tetap
  tersaji penuh. Jangan pernah biarkan kegagalan API menjatuhkan render halaman.
- **Restart otomatis** + health check endpoint.
- **Cadangan:** jika VPS gagal saat penjurian, siapkan HTML statis hasil export
  sebagai jaring pengaman. Ini murah dan menyelamatkan 40% nilai.

---

## 6. Pemuatan

**Urutan prioritas halaman**
1. HTML kritis (statis, di-cache reverse proxy)
2. CSS kritis — inline oleh Next.js
3. Font — `preload` satu bobot yang dipakai di atas lipatan
4. Gambar LCP — `priority`, AVIF
5. Sisanya — lazy

**Aturan:**
- `priority` **hanya** pada satu gambar per halaman (LCP). Lebih dari satu
  membatalkan manfaatnya.
- `loading="lazy"` untuk semua gambar di bawah lipatan.
- `next/dynamic` untuk chatbot, modal pencarian, carousel galeri.
- Tanpa `@import` di CSS (memblokir); Tailwind v4 `@import "tailwindcss"` diproses
  saat build — itu berbeda dan aman.
- Font: subset `latin` saja (sudah benar), 3 bobot saja.

---

## 7. Protokol pengujian

Ini menghasilkan data untuk halaman 3 dan 4 deck final. Jalankan dan **simpan
hasilnya**, bukan hanya lihat sekali.

### Setiap PR
```bash
npm run build          # perhatikan ukuran First Load JS per route
npx lighthouse http://localhost:3000 --preset=desktop --view
npx lighthouse http://localhost:3000 --form-factor=mobile --throttling.cpuSlowdownMultiplier=4
```
Gagal jika: Performance <90 mobile, atau anggaran §3 terlampaui.

### Setiap milestone
1. **Lighthouse mobile** pada 5 halaman kunci: beranda, jurusan (indeks),
   satu halaman jurusan, PPDB, BKK.
2. **WebPageTest** dari lokasi Indonesia, koneksi 4G, 3 kali jalan, ambil median.
3. **Chrome DevTools Performance** — verifikasi 60 fps saat scroll beranda, cari
   long task >50 ms.
4. **Bundle analyzer** — cari duplikasi dan dependency tak terduga.

### Stress test — wajib untuk deck final
Skema yang akan didokumentasikan:

```bash
# Halaman statis — ketahanan trafik puncak
k6 run --vus 200 --duration 3m  script-static.js

# Endpoint form — beban tulis
k6 run --vus 50  --duration 2m  script-form.js

# Lonjakan mendadak — perilaku pemulihan
k6 run --stage 0:10s,300:30s,0:10s script-spike.js
```

Yang dicatat per skenario: **rps, p50/p95/p99 latensi, tingkat error, CPU & memori
VPS, dan waktu pulih.** Sertakan grafik. Sertakan juga apa yang gagal dan bagaimana
diperbaiki — juri lebih menghargai analisis daripada angka sempurna.

Alat alternatif jika k6 tidak tersedia: `oha`, `hey`, atau `ab`. Sebutkan alat dan
skemanya di deck; brief secara eksplisit meminta "metode pengujian (tools yang
digunakan dan skema pengujian)".

### Pemantauan produksi
Setelah live: uptime check eksternal, log akses Nginx, dan `console.error` yang
dikirim ke log server. Menunjukkan pemantauan nyata memperkuat peran DevOps saat
QnA (`COMPETITION_GUIDE.md` §4).

---

## 8. Anti-pola

Berikut ini secara eksplisit dilarang di proyek ini:

- Video autoplay di hero
- Font web selain Plus Jakarta Sans
- Skrip pihak ketiga apa pun (analitik pihak ketiga, widget chat SaaS, embed peta
  yang memuat sendiri — pakai gambar statis peta + tautan)
- Animasi berbasis JS untuk hal yang bisa CSS
- Carousel yang berjalan sendiri
- Gambar tanpa dimensi
- `dangerouslySetInnerHTML` untuk konten yang bisa dirender komponen
- Mengambil data di client untuk konten yang bisa statis
- `useEffect` untuk sesuatu yang bisa dihitung saat render
