import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/layout/social-icons";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { site } from "@/lib/site";

const quickLinks = [
  { label: "Tentang Kami", href: "/about" },
  { label: "Fasilitas", href: "/facilities" },
  { label: "Prestasi", href: "/achievements" },
  { label: "Berita", href: "/news" },
  { label: "Agenda", href: "/events" },
  { label: "Galeri", href: "/gallery" },
  { label: "FAQ", href: "/faq" },
];

const academicLinks = [
  { label: "PEM Gondanglegi", href: "/academics/pem" },
  { label: "SMP Muhammadiyah 9", href: "/academics/smp" },
  { label: "SMK Muhammadiyah 7", href: "/academics/smk" },
  { label: "Program Unggulan", href: "/academics/programs" },
  { label: "Program Internasional", href: "/academics/international" },
  { label: "Kehidupan Siswa", href: "/student-life" },
  { label: "Beasiswa", href: "/scholarships" },
];

const socials = [
  { label: "Instagram", href: site.social.instagram, icon: InstagramIcon },
  { label: "YouTube", href: site.social.youtube, icon: YoutubeIcon },
  { label: "Facebook", href: site.social.facebook, icon: FacebookIcon },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-primary-950 text-white">
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] size-[520px] rounded-full bg-primary-800/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-30%] left-[-8%] size-[420px] rounded-full bg-gold-500/10 blur-3xl"
      />

      <div className="container-site relative">
        {/* Top */}
        <div className="grid gap-12 py-16 md:py-20 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div>
            <Logo dark />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-100/75">
              Sekolah menengah kejuruan Islami di Gondanglegi, Kabupaten Malang,
              yang memadukan pendidikan karakter, kompetensi keahlian bersertifikat,
              dan jiwa wirausaha — menyiapkan lulusan yang religius, unggul, dan
              siap kerja.
            </p>
            <ul className="mt-6 flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.shortName} di ${s.label}`}
                    className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-gold-400 hover:text-primary-950"
                  >
                    <s.icon className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Tautan cepat">
            <p className="eyebrow mb-5 text-[11px] text-gold-400">Jelajahi</p>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-primary-100/75 transition-colors duration-200 hover:text-gold-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Tautan akademik">
            <p className="eyebrow mb-5 text-[11px] text-gold-400">Akademik</p>
            <ul className="space-y-2.5">
              {academicLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-primary-100/75 transition-colors duration-200 hover:text-gold-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-5 text-[11px] text-gold-400">Hubungi Kami</p>
            <ul className="space-y-4 text-sm text-primary-100/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span>
                  {site.address.street}, {site.address.city},{" "}
                  {site.address.province} {site.address.postal}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden="true" />
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-gold-300">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="hover:text-gold-300">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span>{site.hours}</span>
              </li>
            </ul>

            <p className="mt-7 mb-3 text-sm font-bold text-white">
              Berlangganan Kabar SMK Mutu
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-[13px] text-primary-100/60 md:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Hak cipta dilindungi.
          </p>
          <p>
            {site.accreditation} · NPSN 20500000 ·{" "}
            <Link href="/faq" className="hover:text-gold-300">
              Kebijakan Privasi
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
