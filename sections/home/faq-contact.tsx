import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { faqs } from "@/lib/data/misc";
import { site } from "@/lib/site";

export function FaqSection() {
  const top = faqs.slice(0, 5);

  return (
    <section className="section-pad bg-mist">
      <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Tanya Jawab"
            title="Pertanyaan yang Sering Diajukan"
            description="Jawaban singkat atas hal-hal yang paling sering ditanyakan calon orang tua. Tidak menemukan jawaban Anda? Tim kami siap membantu."
          />
          <Reveal delay={0.15}>
            <Button href="/faq" variant="outline" className="mt-8">
              Lihat Semua FAQ
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Accordion
            items={top.map((f) => ({ title: f.question, content: f.answer }))}
          />
        </Reveal>
      </div>
    </section>
  );
}

const contactInfo = [
  {
    icon: MapPin,
    label: "Alamat Kampus",
    value: `${site.address.street}, ${site.address.city}, ${site.address.province}`,
  },
  { icon: Phone, label: "Telepon / WhatsApp", value: `${site.phone} · ${site.whatsapp}` },
  { icon: Mail, label: "Email", value: site.email },
  { icon: Clock, label: "Jam Layanan", value: site.hours },
];

export function ContactSection() {
  return (
    <section className="section-pad bg-white">
      <div className="container-site">
        <SectionHeading
          eyebrow="Hubungi Kami"
          title="Mari Berbincang Tentang Masa Depan Ananda"
          description="Kirim pertanyaan Anda melalui formulir, atau kunjungi kampus kami — pintu SMK Mutu selalu terbuka."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Info + map */}
          <Reveal variant="right" className="flex flex-col gap-6">
            <ul className="grid gap-4 sm:grid-cols-2">
              {contactInfo.map((info) => (
                <li
                  key={info.label}
                  className="rounded-3xl border border-line bg-mist p-5 transition-colors duration-300 hover:border-primary-200"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-primary-800 text-white">
                    <info.icon className="size-4" aria-hidden="true" />
                  </span>
                  <p className="mt-3 text-xs font-bold tracking-wider text-slate-blue uppercase">
                    {info.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold break-words text-ink">
                    {info.value}
                  </p>
                </li>
              ))}
            </ul>

            {/* Google Maps placeholder */}
            <div
              role="img"
              aria-label="Peta lokasi kampus SMK Muhammadiyah 7 Gondanglegi"
              title="Ganti dengan embed Google Maps: iframe src maps.google.com untuk koordinat kampus"
              className="relative grow overflow-hidden rounded-3xl border border-line bg-primary-50"
            >
              <svg
                aria-hidden="true"
                className="absolute inset-0 size-full opacity-60"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern id="map-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                    <path d="M48 0H0v48" fill="none" stroke="#cbdaf1" strokeWidth="1.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#map-grid)" />
                <path
                  d="M-20 120 C 120 80, 240 180, 420 130 S 700 60, 900 140"
                  fill="none"
                  stroke="#7da1da"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d="M60 -20 C 100 120, 40 240, 130 420"
                  fill="none"
                  stroke="#a7c1e7"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
              <div className="relative grid min-h-64 place-items-center p-8 text-center">
                <div>
                  <span className="mx-auto grid size-14 animate-float place-items-center rounded-full bg-primary-800 text-white shadow-lift">
                    <MapPin className="size-6" aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-sm font-bold text-primary-900">
                    Peta Google Maps
                  </p>
                  <p className="mx-auto mt-1 max-w-56 text-xs leading-relaxed text-slate-blue">
                    {site.address.street}, {site.address.city} — sematkan embed
                    Google Maps di sini.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal variant="left">
            <div className="rounded-4xl border border-line bg-white p-7 shadow-card sm:p-10">
              <h3 className="heading-3 text-ink">Kirim Pesan</h3>
              <p className="mt-2 mb-7 text-sm text-slate-blue">
                Kami membalas dalam 1×24 jam pada hari kerja.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
