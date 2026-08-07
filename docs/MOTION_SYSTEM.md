# MOTION_SYSTEM.md — Gerak

Pemilik tunggal untuk durasi, easing, dan anggaran animasi.

---

## 1. Posisi

Motion di proyek ini dibatasi ketat karena tiga alasan yang saling menguatkan:

1. **Performa bernilai 40%** (`COMPETITION_GUIDE.md` §1). Setiap animasi adalah
   pekerjaan compositor.
2. **Pengguna utama memakai Android kelas menengah di 4G** (`DESIGN_BIBLE.md` §2).
3. **Animasi yang seragam sama dengan tidak ada animasi, hanya lebih lambat.**
   Beranda saat ini menjalankan 16 fade-up yang identik.

Aturan induk: **motion menjelaskan hubungan, atau motion tidak ada.**

---

## 2. Apa yang salah sekarang

| Masalah | Lokasi | Dampak |
| --- | --- | --- |
| Smooth scroll ganda: `scroll-behavior: smooth` **dan** Lenis | `globals.css:114` + `smooth-scroll.tsx:20` | Anchor jump bertabrakan |
| Lenis merampas scroll native | `smooth-scroll.tsx` | ~15 KB, memutus scroll-anchoring, mengubah kecepatan roda |
| Enam animasi infinite terdaftar | `globals.css:60-65` | Compositor tidak pernah istirahat, baterai terkuras |
| `float` CSS infinite pada 3 kartu hero | `hero.tsx:159` | GPU aktif selama hero terlihat |
| Dua `useTransform` scroll-linked di hero | `hero.tsx:21-22` | Layout/paint per frame scroll |
| 16 `IntersectionObserver` dari `whileInView` | `sections/home/*` | Overhead + 16 entrance identik |
| `framer-motion` di 12 komponen client | seluruh repo | Bundel besar untuk efek yang mayoritas bisa CSS |
| `transition-all duration-400` pada semua kartu | `cards.tsx` | `all` memaksa browser memantau semua properti |

---

## 3. Prinsip

**M1 — Motion punya tugas.** Setiap animasi harus menjawab salah satu:
*dari mana ini datang · ke mana ini pergi · apa yang berubah · apakah tindakan
saya diterima.* Jika tidak menjawab satu pun, hapus.

**M2 — Yang penting bergerak, yang lain tidak.** Jika semua bergerak, tidak ada
yang menonjol. Maksimal **4 dari 9 section** beranda menganimasikan saat masuk
viewport. Sisanya muncul begitu saja.

**M3 — Hanya `transform` dan `opacity`.** Properti lain memicu layout atau paint.
Larangan keras: menganimasikan `width`, `height`, `top`, `left`, `margin`,
`box-shadow`, `filter`, `backdrop-filter`.
Pengecualian tunggal: `height: auto` pada accordion — dan itupun pakai
`grid-template-rows: 0fr → 1fr` yang lebih murah.

**M4 — Feedback lebih penting daripada dekorasi.** Anggaran motion pertama-tama
dibelanjakan untuk state tombol, validasi form, dan transisi menu — bukan untuk
entrance section.

**M5 — Reduced motion adalah jalur setara, bukan jalur rusak.** Bukan sekadar
memperpendek durasi; sediakan versi statis yang lengkap.

---

## 4. Token

```css
@theme {
  /* Durasi */
  --duration-instant: 100ms;  /* hover, focus, active */
  --duration-fast:    180ms;  /* dropdown, tooltip, tab */
  --duration-base:    260ms;  /* accordion, drawer, modal */
  --duration-slow:    420ms;  /* entrance section */

  /* Easing */
  --ease-out:  cubic-bezier(0.16, 1, 0.3, 1);      /* masuk / muncul */
  --ease-in:   cubic-bezier(0.7, 0, 0.84, 0);      /* keluar / hilang */
  --ease-soft: cubic-bezier(0.4, 0, 0.2, 1);       /* perubahan state */
}
```

Perubahan dari sekarang: durasi entrance turun dari **700 ms → 420 ms**, hover dari
**300–400 ms → 100 ms**. Hover 400 ms terasa lamban dan berat; itu penyebab kesan
"template" pada kartu.

Easing kustom `[0.21, 0.65, 0.36, 1]` yang dipakai di `reveal.tsx:51` dan
`hero.tsx:12` diganti `--ease-out` agar ada satu kurva di seluruh situs.

**Jarak gerak:** entrance maksimal **16 px** (sekarang 36 px). Gerakan besar
menarik perhatian ke animasinya, bukan ke kontennya.

---

## 5. Keputusan: hapus Lenis

**Rekomendasi: hapus `lenis` dan hapus `scroll-behavior: smooth`.**

Alasan:
- Menambah ~15 KB gzip ke setiap halaman untuk efek yang tidak diminta pengguna.
- Merampas scroll native: memutus scroll-anchoring browser, mengubah momentum yang
  sudah dikenal pengguna, dan berinteraksi buruk dengan pemulihan posisi scroll.
- `SmoothScroll` sudah harus menambal masalah yang dibuatnya sendiri —
  `smooth-scroll.tsx:38-44` me-reset scroll ke atas tiap perpindahan rute karena
  "Lenis otherwise keeps the previous page's scroll position, which makes
  navigation feel broken". Itu pengakuan dalam kode.
- Di Android kelas menengah, RAF loop terus-menerus berkompetisi dengan render.

Yang hilang: efek scroll yang halus di desktop kelas atas. Yang didapat: 15 KB,
satu RAF loop, satu client component, dan perilaku scroll yang benar. Untuk
kategori bernilai 40%, ini pertukaran yang mudah.

Jika efek halus tetap diinginkan untuk anchor internal, cukup:
```css
@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
}
```

---

## 6. Katalog gerak yang diizinkan

| Elemen | Gerak | Durasi | Easing |
| --- | --- | --- | --- |
| Tombol hover | `background-color` | instant | soft |
| Tombol active | `scale(0.98)` | instant | soft |
| Tautan hover | `color` | instant | soft |
| Kartu hover | `translateY(-2px)` + bayangan **preset**, bukan transisi bayangan | fast | out |
| Dropdown / mega menu | `opacity` 0→1, `translateY(-4px→0)` | fast | out |
| Drawer mobile | `translateX(100%→0)` | base | out |
| Modal | `opacity` + `scale(0.98→1)` | base | out |
| Accordion | `grid-template-rows: 0fr→1fr` | base | soft |
| Tab indicator | `translateX` | fast | soft |
| Entrance section | `opacity` 0→1, `translateY(16px→0)` | slow | out |
| Stagger daftar | jeda **50 ms**, maks. **6 item** | slow | out |
| Loading | skeleton pulse (bukan shimmer bergerak) | 1,2s | soft |

**Yang dihapus dari katalog:** `float` infinite, `marquee`, `spin-slow`,
`scroll-dot`, `shimmer` bergerak, parallax hero, `animate-ping` pada badge PPDB,
scale pada gambar saat hover kartu (`scale-105`/`scale-108` — memaksa repaint
gambar besar).

**Animasi infinite yang tersisa: nol.** Skeleton pulse memakai `opacity` dan
berhenti saat konten dimuat, jadi tidak dihitung.

---

## 7. Reduced motion

`Reveal`, `Stagger`, dan `Counter` sudah menangani ini dengan benar — mereka
mengembalikan varian statis, bukan versi cepat. Pertahankan polanya.

Blok CSS global di `globals.css:134-145` memaksa `animation-duration: 0.01ms` pada
semua elemen. Ini kasar tetapi efektif sebagai jaring pengaman. Pertahankan,
dengan satu perbaikan: jangan matikan transisi yang menyampaikan *state* (mis.
perubahan warna fokus) — pengguna reduced-motion tetap butuh umpan balik.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  /* Umpan balik interaksi tetap hidup */
  a, button, input, select, textarea, [tabindex] {
    transition-duration: 100ms !important;
  }
}
```

---

## 8. Anggaran

- **Ukuran:** setelah menghapus Lenis dan memindahkan animasi sederhana ke CSS,
  `framer-motion` hanya boleh dimuat pada rute yang benar-benar memakainya.
  Target: ≤25 KB gzip JS animasi di beranda.
- **Runtime:** nol animasi infinite. Maksimal 4 entrance observer per halaman.
- **Frame:** setiap animasi harus menjaga 60 fps di Moto G Power. Verifikasi
  dengan Performance panel, bukan dengan perasaan.
- **Aturan `will-change`:** jangan dipakai secara preventif. Ia mengalokasikan
  layer GPU permanen dan justru memperburuk memori di perangkat kelas menengah.
