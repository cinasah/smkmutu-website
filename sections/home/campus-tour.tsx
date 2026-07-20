import { ArrowRight, CalendarDays, MapPin, Users } from "lucide-react";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { campusTourImage } from "@/lib/data/home";

const facts = [
  { icon: CalendarDays, label: "Setiap Sabtu", detail: "Sesi 09.00 & 13.00 WIB" },
  { icon: Users, label: "Gratis untuk Keluarga", detail: "Maks. 10 keluarga per sesi" },
  { icon: MapPin, label: "Keliling Kampus", detail: "Kelas, asrama, hingga sport center" },
];

export function CampusTourSection() {
  return (
    <section className="section-pad bg-white">
      <div className="container-site">
        <Reveal variant="zoom">
          <div className="relative isolate overflow-hidden rounded-5xl shadow-lift">
            <div className="absolute inset-0">
              <PlaceholderImage spec={campusTourImage} hideLabel />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-r from-primary-950/95 via-primary-950/75 to-primary-900/30"
            />
            <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:p-16">
              <div>
                <p className="eyebrow text-gold-400">Campus Tour</p>
                <h2 className="heading-2 mt-4 max-w-xl text-white">
                  Rasakan Sendiri Suasananya — Sebelum Memutuskan
                </h2>
                <p className="body-lg mt-5 max-w-lg text-primary-100/85">
                  Tidak ada brosur yang bisa menggantikan pengalaman berjalan
                  menyusuri kampus, menyapa para guru, dan melihat langsung
                  bagaimana anak-anak kami belajar dan tinggal.
                </p>
                <div className="mt-9 flex flex-wrap gap-4">
                  <Button href="/contact" variant="gold" size="lg">
                    Jadwalkan Kunjungan
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                  <Button href="/gallery" variant="outline-light" size="lg">
                    Lihat Galeri Kampus
                  </Button>
                </div>
              </div>
              <ul className="flex flex-col justify-center gap-4">
                {facts.map((f) => (
                  <li
                    key={f.label}
                    className="glass-dark flex items-center gap-4 rounded-2xl p-5"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-400/15 text-gold-400">
                      <f.icon className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-white">
                        {f.label}
                      </span>
                      <span className="block text-xs text-primary-100/70">
                        {f.detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
