# SMK Muhammadiyah 7 Gondanglegi — Website

Website sekolah berasrama premium (fiktif) yang dibangun dengan Next.js 16, React 19, TypeScript, Tailwind CSS v4, dan Framer Motion. Seluruh konten, copywriting, dan desain adalah karya orisinal.

## Menjalankan Proyek

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # produksi
npm start        # serve hasil build
```

## Teknologi

| Kebutuhan       | Pilihan                                        |
| --------------- | ---------------------------------------------- |
| Framework       | Next.js 16 (App Router, Turbopack)             |
| UI              | React 19 + Tailwind CSS v4                     |
| Animasi         | Framer Motion + Lenis smooth scroll            |
| Carousel        | Embla Carousel (+ autoplay)                    |
| Form & Validasi | React Hook Form + Zod                          |
| Ikon            | Lucide React                                   |
| Font            | Plus Jakarta Sans (next/font, self-hosted)     |

## Struktur Folder

```
app/            → halaman (App Router), sitemap, robots, icon
components/
  ui/           → primitif: Button, Badge, Field, Accordion, Tabs, Modal, Skeleton
  layout/       → Navbar (mega menu), Footer, AnnouncementBar, Logo
  shared/       → Reveal, Counter, Parallax, Carousel, PageHero, Breadcrumbs, cards…
  forms/        → ContactForm, AdmissionForm, NewsletterForm
sections/home/  → 17 section homepage
hooks/          → useScrolled, useLockBody
lib/            → site config, seo helper, validators, icon map
lib/data/       → seluruh konten situs (navigasi, jenjang, program, berita, dll)
types/          → tipe TypeScript bersama
```

## Mengganti Identitas Sekolah

Seluruh identitas (nama, alamat, kontak, sosial media) terpusat di
[`lib/site.ts`](lib/site.ts). Ubah file tersebut untuk me-rebrand seluruh situs.

## Gambar Placeholder

Semua foto menggunakan komponen `PlaceholderImage` bergaya premium. Setiap
gambar memiliki **prompt deskriptif lengkap** (field `prompt` pada data di
`lib/data/*`) yang siap dipakai pada AI image generator, lalu tinggal
mengganti komponen dengan `next/image`.

## SEO

- Metadata per halaman + canonical + Open Graph + Twitter Card (`lib/seo.ts`)
- Structured data: EducationalOrganization, BreadcrumbList, NewsArticle, FAQPage
- `app/sitemap.ts` dan `app/robots.ts` otomatis menghasilkan sitemap.xml & robots.txt

## Aksesibilitas

- Navigasi keyboard penuh (mega menu, tabs dengan arrow-key, accordion, modal Esc)
- Skip-link, landmark semantik, ARIA label, kontras WCAG AA
- Seluruh animasi menghormati `prefers-reduced-motion`

## Deploy

**Vercel (disarankan):** push ke GitHub → import di vercel.com → deploy.
Ubah `site.url` di `lib/site.ts` sesuai domain produksi.

**Server sendiri:** `npm run build` lalu `npm start` di belakang reverse proxy
(Nginx/Caddy), atau gunakan Docker dengan `node:20-alpine`.
