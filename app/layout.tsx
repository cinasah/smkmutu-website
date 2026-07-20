import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { JsonLd } from "@/components/shared/json-ld";
import { SmoothScroll } from "@/components/shared/smooth-scroll";
import { organizationJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  keywords: [
    "boarding school",
    "sekolah berasrama",
    "sekolah internasional",
    "islamic boarding school",
    "SD SMP SMA",
    "sekolah Malang",
    "PPDB 2026",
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
    <html lang="id" className={jakarta.variable}>
      <body>
        <JsonLd data={organizationJsonLd()} />
        <a
          href="#konten-utama"
          className="sr-only z-100 rounded-full bg-primary-800 px-6 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Lewati ke konten utama
        </a>
        <SmoothScroll>
          <Navbar />
          <main id="konten-utama">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
