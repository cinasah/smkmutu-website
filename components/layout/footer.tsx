import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/layout/social-icons";
import { site } from "@/lib/site";
import { campuses } from "@/lib/data/school-record";
import { photos } from "@/lib/media";

/**
 * Redesign beranda (30 Jul 2026), dibangun ulang mengikuti footer
 * Home.dc.html: 4 kolom (identitas, navigasi, layanan, kontak) di atas
 * `band-navy`, bukan 4 kolom lama (identitas, jelajah, akademik, kontak+
 * formulir newsletter).
 *
 * Dua penyesuaian dari desain sumbernya:
 * - Kolom "Layanan" Home.dc.html menaut ke BKK/PKL/Alumni — bagian yang
 *   `lib/data/navigation.ts` sendiri sudah catat SENGAJA belum dipasang
 *   karena situs ini belum punya halamannya (link ke halaman kosong lebih
 *   buruk daripada tidak ada link). Diganti tautan ke rute yang benar-benar
 *   ada: Perpustakaan, Beasiswa, Prestasi, Kehidupan Siswa.
 * - Formulir newsletter versi lama DIHAPUS (tidak ada di Home.dc.html, dan
 *   AGENTS.md sendiri menandai semua form situs ini simulasi/`setTimeout`
 *   — bukan fitur yang perlu dipertahankan demi kecocokan piksel).
 *
 * Band foto (31 Jul 2026): `band-navy` (warna solid) diganti foto
 * `background-attachment: fixed` — treatment yang sama dengan cta-photo.tsx
 * dan industry.tsx, dipasang di sini karena footer dirender sekali di
 * `app/layout.tsx` dan otomatis berlaku di SEMUA halaman (bukan cuma
 * beranda). `photos.titanium` dipakai — bukan foto yang sudah dipakai
 * kedua section lain itu — supaya identitas gedungnya jadi penanda footer
 * yang konsisten di seluruh situs. Layer foto adalah div `aria-hidden`
 * terpisah dari konten (bukan pembungkusnya) dengan alasan yang sama
 * persis seperti catatan di cta-photo.tsx: menaruh `role="img"` pada div
 * yang juga berisi navigasi/kontak asli akan menyembunyikan tautan itu
 * dari assistive tech.
 */
const navLinks = [
  { label: "Beranda", href: "/" },
  { label: "Tentang", href: "/about" },
  { label: "Program", href: "/jurusan" },
  { label: "Prestasi", href: "/achievements" },
  { label: "SPMB", href: "/admissions" },
];

const serviceLinks = [
  { label: "Perpustakaan", href: "/facilities#perpustakaan" },
  { label: "Beasiswa", href: "/scholarships" },
  { label: "Kehidupan Siswa", href: "/student-life" },
  { label: "Kontak", href: "/contact" },
];

const socials = [
  { label: "Instagram", href: site.social.instagram, icon: InstagramIcon },
  { label: "YouTube", href: site.social.youtube, icon: YoutubeIcon },
  { label: "Facebook", href: site.social.facebook, icon: FacebookIcon },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden text-white">
      <div
        aria-hidden="true"
        style={{ backgroundImage: `url(${photos.titanium.src})` }}
        className="absolute inset-0 bg-fixed bg-cover bg-center"
      />
      <div className="absolute inset-0 bg-navy-900/92" />
      <div className="container-hp relative">
        <div className="grid gap-12 py-16 md:py-20 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Logo dark />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">
              {campuses.map((c) => `${c.name}: ${c.address}`).join(" ")}
            </p>
            <ul className="mt-6 flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.shortName} di ${s.label}`}
                    className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-champagne hover:text-navy-900"
                  >
                    <s.icon className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Navigasi footer">
            <p className="eyebrow-hp mb-5 text-[13px] text-white">Navigasi</p>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/70 transition-colors duration-200 hover:text-champagne"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Tautan layanan">
            <p className="eyebrow-hp mb-5 text-[13px] text-white">Layanan</p>
            <ul className="space-y-2.5">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/70 transition-colors duration-200 hover:text-champagne"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow-hp mb-5 text-[13px] text-white">Kontak</p>
            <ul className="space-y-4 text-sm text-white/70">
              {campuses.map((campus) => (
                <li key={campus.name} className="flex gap-3">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-champagne"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block font-semibold text-white">
                      {campus.name}
                    </span>
                    {campus.address}
                  </span>
                </li>
              ))}
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden="true" />
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition-colors duration-200 hover:text-champagne">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="transition-colors duration-200 hover:text-champagne">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-[13px] text-white/55 md:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Hak cipta dilindungi.
          </p>
          <p>
            {site.accreditation} · NPSN {site.npsn} ·{" "}
            <Link href="/faq" className="transition-colors duration-200 hover:text-champagne">
              Kebijakan Privasi
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
