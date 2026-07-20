import type { Metadata } from "next";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { getIcon } from "@/lib/icon-map";
import { dailySchedule } from "@/lib/data/misc";
import { createMetadata } from "@/lib/seo";
import type { IconName } from "@/lib/icon-map";

export const metadata: Metadata = createMetadata({
  title: "Kehidupan Siswa",
  description:
    "Keseharian siswa SMK Mutu di asrama: ritme harian yang seimbang, 20+ ekstrakurikuler, sistem house, dan pengasuhan musyrif yang hangat.",
  path: "/student-life",
});

const clubs: { name: string; icon: IconName }[] = [
  { name: "Robotik & Coding", icon: "rocket" },
  { name: "Klub Sains & Olimpiade", icon: "flask" },
  { name: "Debat Bahasa Inggris", icon: "mic" },
  { name: "Jurnalistik & Podcast", icon: "newspaper" },
  { name: "Orkestra & Paduan Suara", icon: "music" },
  { name: "Seni Rupa & Desain", icon: "palette" },
  { name: "Tari & Teater", icon: "sparkles" },
  { name: "Panahan", icon: "target" },
  { name: "Futsal & Basket", icon: "dumbbell" },
  { name: "Renang", icon: "heart-pulse" },
  { name: "Pecinta Alam", icon: "leaf" },
  { name: "Wirausaha Muda", icon: "hand-coins" },
];

const houses = [
  {
    name: "Surya",
    color: "bg-gold-400 text-primary-950",
    trait: "Keberanian & inisiatif",
  },
  {
    name: "Chandra",
    color: "bg-primary-800 text-white",
    trait: "Ketenangan & kebijaksanaan",
  },
  {
    name: "Bayu",
    color: "bg-primary-400 text-white",
    trait: "Kecepatan & adaptabilitas",
  },
  {
    name: "Tirta",
    color: "bg-primary-950 text-gold-400",
    trait: "Kejernihan & ketekunan",
  },
];

export default function StudentLifePage() {
  return (
    <>
      <PageHero
        eyebrow="Kehidupan Siswa"
        title="Rumah Kedua yang Menumbuhkan"
        description="Di SMK Mutu, belajar tidak berhenti di kelas. Asrama, klub, dan komunitas adalah kurikulum kehidupan yang sesungguhnya."
        crumbs={[{ label: "Kehidupan Siswa", href: "/student-life" }]}
      />

      {/* Daily rhythm */}
      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Ritme Harian"
            title="Sehari di Kehidupan Santri SMK Mutu"
            description="Terstruktur namun manusiawi — ada waktu untuk ibadah, belajar, berkarya, bermain, dan beristirahat."
          />
          <Stagger className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
            {dailySchedule.map((item) => {
              const Icon = getIcon(item.icon);
              return (
                <StaggerItem key={item.time}>
                  <div className="flex items-center gap-5 rounded-3xl border border-line bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-lift">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-100 text-primary-800">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-extrabold tracking-wider text-gold-600">
                        {item.time}
                      </p>
                      <p className="text-sm font-semibold text-ink">
                        {item.activity}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Clubs */}
      <section className="section-pad bg-mist">
        <div className="container-site">
          <SectionHeading
            eyebrow="Ekstrakurikuler"
            title="20+ Klub untuk Menemukan Panggungmu"
            description="Setiap siswa memilih minimal satu klub prestasi dan satu klub minat — didampingi pembina profesional."
          />
          <Stagger className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {clubs.map((club) => {
              const Icon = getIcon(club.icon);
              return (
                <StaggerItem key={club.name}>
                  <div className="group flex h-full items-center gap-3.5 rounded-3xl border border-line bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-lift">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold-100 text-gold-700 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <p className="text-sm font-bold text-ink">{club.name}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* House system */}
      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Sistem House"
            title="Empat Keluarga, Satu SMK Mutu"
            description="Setiap siswa tergabung dalam satu house lintas jenjang — wadah kompetisi sehat, mentoring kakak-adik, dan rasa memiliki."
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {houses.map((house) => (
              <StaggerItem key={house.name}>
                <article className="group h-full overflow-hidden rounded-3xl border border-line bg-white text-center shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:shadow-lift">
                  <div
                    className={`grid h-28 place-items-center text-3xl font-extrabold tracking-tight transition-transform duration-500 group-hover:scale-105 ${house.color}`}
                  >
                    {house.name}
                  </div>
                  <p className="p-6 text-sm font-semibold text-slate-blue">
                    {house.trait}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mx-auto mt-14 max-w-2xl rounded-4xl border border-gold-200 bg-gold-50 p-8 text-center">
            <p className="text-sm leading-relaxed text-gold-900">
              <strong>Pengasuhan yang hangat:</strong> setiap 12 siswa
              didampingi satu musyrif/musyrifah yang tinggal di asrama yang sama
              — kakak, mentor, dan teladan yang hadir 24 jam. Orang tua menerima
              laporan perkembangan setiap pekan melalui portal keluarga.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
