import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { JsonLd } from "@/components/shared/json-ld";
import { organizationJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

/**
 * DISPLAY — Newsreader. Judul saja, weight 400–500, tidak pernah bold.
 *
 * Menggantikan Instrument Serif: kontras goresannya terlalu tinggi dan
 * karakternya "majalah mode", yang berkelahi dengan fotografi bengkel
 * (bayangan keras, cahaya apa adanya). Newsreader punya sumbu optical-size
 * — kuat di 56px, tetap terbaca di 22px — kontras lebih rendah, dan
 * karakter surat kabar yang mendukung halaman sebagai satu cerita
 * editorial. Setara Tiempos Headline di ox.ac.uk. Lihat docs/ART_DIRECTION.md §2.1.
 */
const serif = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

/**
 * LABEL / TEKNIS — IBM Plex Mono. Suara ketiga.
 *
 * Hanya untuk: eyebrow, dateline, caption foto, angka tabel, nomor urut,
 * dan inventaris ruang. Ini terjemahan langkah DIN-nya ETH Zürich: label
 * monospace di bawah foto mesin terbaca sebagai ANOTASI TEKNIK, bukan
 * hiasan. Satu berkas ini memberi seluruh situs aksen "teknik" tanpa satu
 * pun ikon, blob, atau gradien.
 *
 * Satu weight saja (500) — subset latin — supaya biaya performanya minimal.
 */
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "500",
  // Bukan `--font-mono`: nama itu dipakai token Tailwind `@theme`, dan
  // menamainya sama membuat `--font-mono: var(--font-mono)` melingkar.
  variable: "--font-mono-ibm",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  // P0C (26 Jul 2026): previous keywords targeted a boarding-school/SD-SMP-SMA
  // profile that doesn't match this school (SMK only). Real local-search
  // terms per docs/CONTENT_STRATEGY.md §8.
  keywords: [
    "SMK Muhammadiyah 7 Gondanglegi",
    "SMK Mutu",
    "SMK Gondanglegi",
    "SMK Malang",
    "sekolah kejuruan Malang",
    "SPMB SMK Mutu",
    "kelas industri SMK",
    "jurusan SMK Mutu Gondanglegi",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#234288",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${serif.variable} ${mono.variable}`}
    >
      <body>
        <JsonLd data={organizationJsonLd()} />
        <a
          href="#konten-utama"
          className="sr-only z-100 rounded-full bg-primary-900 px-6 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Lewati ke konten utama
        </a>
        <Navbar />
        <main id="konten-utama">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
