import { SectionHeading } from "@/components/shared/section-heading";
import { Stagger, StaggerItem } from "@/components/shared/reveal";
import { getIcon } from "@/lib/icon-map";
import { pillars } from "@/lib/data/home";

export function WhyUsSection() {
  return (
    <section className="section-pad bg-white">
      <div className="container-site">
        <SectionHeading
          eyebrow="Mengapa SMK Mutu"
          title="Enam Pilar yang Membedakan Kami"
          description="Lebih dari sekadar sekolah — SMK Mutu adalah ekosistem tumbuh kembang yang dirancang utuh: akademik, karakter, dan kesejahteraan siswa dalam satu kampus."
        />
        <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = getIcon(pillar.icon);
            return (
              <StaggerItem key={pillar.title}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-white p-8 shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:border-primary-200 hover:shadow-lift">
                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -right-16 size-40 rounded-full bg-primary-50 transition-transform duration-500 group-hover:scale-150"
                  />
                  <div className="relative">
                    <span className="grid size-14 place-items-center rounded-2xl bg-primary-800 text-white shadow-card transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <h3 className="heading-4 mt-6 text-ink">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-blue">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
