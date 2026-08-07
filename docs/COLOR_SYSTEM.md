# COLOR_SYSTEM.md — Warna

Pemilik tunggal untuk token warna dan aturan kontras. Token hidup di
`app/globals.css` blok `@theme` (Tailwind v4, CSS-first — **tidak ada
`tailwind.config.js`**).

---

## 1. Palet dasar

Warna inti berasal dari identitas Muhammadiyah dan sudah benar. Yang salah adalah
cara pemakaiannya.

| Peran | Hex | Token |
| --- | --- | --- |
| Biru utama | `#234288` | `--color-primary-800`, `--color-primary` |
| Emas | `#fdd100` | `--color-gold-400`, `--color-gold` |
| Emas antik | `#e6b31b` | `--color-gold-500`, `--color-accent` |
| Tinta (teks) | `#0f1b33` | `--color-ink` |
| Biru batu (teks sekunder) | `#46557a` | `--color-slate-blue` |
| Kabut (latar alternatif) | `#f5f7fb` | `--color-mist` |
| Garis | `#e4e9f2` | `--color-line` |

Skala penuh `primary-50…950` dan `gold-50…900` sudah ada dan tidak perlu diubah.

---

## 2. Masalah pada penggunaan saat ini

**Emas dipakai untuk segalanya, jadi tidak menandakan apa pun.** Di build sekarang
emas muncul sebagai: warna eyebrow, ikon fasilitas, tombol utama, badge, underline
dekoratif hero, blob latar, warna hover footer, ring fokus, warna `::selection`,
dan aksen judul kolom mega menu.

Ketika satu warna menandai sepuluh hal berbeda, ia berhenti menjadi sinyal dan
menjadi tekstur. Ini penyebab utama kesan "generik" (`UI_AUDIT.md` §3.3).

**Dan dua penggunaannya gagal WCAG** — lihat §4.

---

## 3. Peran warna

Setiap warna punya satu pekerjaan. Jika sebuah elemen tidak masuk tabel ini, ia
tidak boleh berwarna.

| Warna | Pekerjaan tunggal | Contoh |
| --- | --- | --- |
| `primary-800/900/950` | **Struktur & wibawa** — latar gelap, header solid, footer, tombol sekunder | Footer, hero overlay |
| `gold-400` | **Aksi utama saja** | Tombol "Daftar PPDB" |
| `gold-700`+ | **Teks aksen di atas latar terang** (satu-satunya emas yang legal untuk teks) | Eyebrow, label |
| `ink` | Teks utama | Judul, paragraf |
| `slate-blue` | Teks sekunder | Deskripsi, metadata |
| `mist` | Pemisah blok, latar kartu netral | Panel |
| `line` | Batas | Border kartu, pemisah |

**Aturan proporsi (60/30/10):** 60% netral (putih, mist, ink), 30% biru, **10%
emas**. Hitung ulang setiap halaman baru — jika emas terlihat di lebih dari
sepertiga viewport, ada yang salah.

**Emas dilarang untuk:** blob latar, underline dekoratif, warna hover generik,
ikon yang tidak menandai pencapaian.

### Warna semantik yang hilang

Situs mengumpulkan data pendaftaran tetapi tidak punya token status. Tambahkan:

```css
--color-success: #0f7a4f;   /* 5,1:1 di atas putih */
--color-warning: #9b660c;   /* = gold-700, 4,9:1 */
--color-danger:  #b3261e;   /* 5,9:1 */
--color-info:    #234288;   /* = primary-800 */
```

`admission-form.tsx:153` saat ini memakai `text-red-500` Tailwind default
(`#ef4444`, **3,76:1** di atas putih) untuk pesan error — gagal AA. Ganti dengan
`--color-danger`.

---

## 4. Pasangan kontras — daftar yang legal

Dihitung dengan formula WCAG 2.x. **Hanya pasangan di tabel ini yang boleh dipakai.**

### Di atas putih `#ffffff`

| Warna teks | Rasio | Boleh dipakai untuk |
| --- | --- | --- |
| `ink` `#0f1b33` | 17,4:1 | Semua |
| `primary-800` `#234288` | 8,9:1 | Semua |
| `slate-blue` `#46557a` | 7,3:1 | Semua |
| `primary-700` `#3f57b1` | 6,5:1 | Semua |
| `gold-800` `#805112` | 6,7:1 | Semua |
| **`gold-700` `#9b660c`** | **4,9:1** | Semua — **emas terang pertama yang lolos** |
| ~~`gold-600` `#c28c0a`~~ | **2,97:1** | ❌ **Gagal.** Dipakai untuk setiap eyebrow saat ini. |
| ~~`gold-500` `#e6b31b`~~ | **1,94:1** | ❌ Gagal, termasuk untuk ring fokus (butuh 3:1) |
| ~~`gold-400` `#fdd100`~~ | **1,47:1** | ❌ Hanya sebagai **latar**, tidak pernah sebagai teks |

### Di atas `primary-950` `#152344`

| Warna teks | Rasio | Status |
| --- | --- | --- |
| `#ffffff` | 15,1:1 | ✅ |
| `gold-400` `#fdd100` | 10,6:1 | ✅ |
| `gold-300` `#ffdf45` | ~11:1 | ✅ |
| `primary-100` @75% | 7,7:1 | ✅ |
| `primary-100` @60% | 5,5:1 | ✅ minimum yang masih aman |
| `primary-100` @50% atau kurang | <4,5:1 | ❌ |

### Di atas `gold-400` `#fdd100`

| Warna teks | Rasio | Status |
| --- | --- | --- |
| `primary-950` `#152344` | 10,3:1 | ✅ — dipakai tombol emas, benar |
| `ink` | ~11:1 | ✅ |
| `#ffffff` | 1,47:1 | ❌ Jangan pernah |

### Perbaikan yang harus dilakukan

```diff
  /* globals.css */
  :focus-visible {
-   outline: 3px solid var(--color-gold-500);   /* 1,94:1 — gagal */
+   outline: 3px solid var(--color-gold-700);   /* 4,9:1 — lolos */
  }
```

```diff
  /* section-heading.tsx, navbar.tsx, footer.tsx */
- dark ? "text-gold-400" : "text-gold-600"
+ dark ? "text-gold-300" : "text-gold-700"
```

Enam belas lokasi didaftar di `ACCESSIBILITY.md` A11Y-1. Ring fokus muncul di dua
tempat: `globals.css:129` dan `button.tsx:7`.

`footer.tsx` memakai `text-gold-400` di atas `primary-950` — sudah lolos, jangan
diubah.

---

## 5. Ring fokus

Satu gaya di seluruh situs, dan harus terlihat di latar terang maupun gelap.

```css
:focus-visible {
  outline: 3px solid var(--color-gold-700);
  outline-offset: 3px;
  border-radius: 4px;
}

/* Di atas permukaan gelap, emas gelap hilang — balik ke emas terang */
.on-dark :focus-visible,
[data-surface="dark"] :focus-visible {
  outline-color: var(--color-gold-300);
}
```

Syarat WCAG 2.2 (2.4.11 *Focus Not Obscured*, 2.4.13 *Focus Appearance*):
ring tidak boleh tertutup header `fixed`. Situs ini punya navbar `fixed` 76 px
(`h-19`) + announcement bar ≈42 px = **118 px**, jadi:

```css
:target, [id] { scroll-margin-top: 8rem; }  /* 128px > 118px */
```

---

## 6. Mode gelap

**Tidak diimplementasikan sekarang.** Ini keputusan sadar, bukan kelalaian:

- Tidak dinilai dalam lomba.
- Menggandakan permukaan uji kontras di saat kontras dasar saja masih gagal.
- Foto dokumenter berwarna hangat terlihat buruk di permukaan gelap tanpa
  penyesuaian per-gambar.

Jika ditambahkan nanti, pakai `light-dark()` dengan token semantik
(`--surface`, `--surface-raised`, `--text`, `--text-muted`), bukan penggandaan
kelas Tailwind.

---

## 7. Warna & aksesibilitas non-teks

- **Jangan pernah** menyampaikan makna hanya lewat warna (WCAG 1.4.1). Badge
  "Internasional" vs "Nasional" pada prestasi harus berbeda lewat teks juga.
- Batas komponen interaktif (input, checkbox) butuh 3:1 terhadap latarnya.
  `border-line` `#e4e9f2` di atas putih = **1,2:1** — gagal untuk border input.
  Gunakan `slate-blue` @40% atau `primary-200` minimal untuk batas kontrol form,
  sementara `border-line` tetap boleh untuk pemisah dekoratif.
- Ikon yang membawa informasi butuh 3:1. Ikon `gold-600` di atas putih tidak lolos.
