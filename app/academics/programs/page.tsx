import type { Metadata } from "next";
import { ProgramCard } from "@/components/shared/cards";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { programs } from "@/lib/data/programs";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Program Unggulan",
  description:
    "Enam program unggulan SMK Mutu: Tahfizh Qur'ani, STEM & Riset, Global Language, Leadership & Entrepreneurship, Seni Budaya, dan Olahraga Prestasi.",
  path: "/academics/programs",
});

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Program Unggulan"
        title="Ruang Tumbuh untuk Setiap Bakat"
        description="Enam jalur pengembangan diri yang memastikan setiap siswa menemukan panggung terbaiknya — di laboratorium, mimbar, panggung, maupun lapangan."
        crumbs={[
          { label: "Akademik", href: "/academics" },
          { label: "Program Unggulan", href: "/academics/programs" },
        ]}
      />

      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Enam Program"
            title="Dirancang Serius, Dijalankan Sepenuh Hati"
            description="Setiap program dibina mentor ahli dengan jenjang pembinaan yang jelas — dari pemula hingga panggung kompetisi."
          />
          <Stagger className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {programs.map((program) => (
              <StaggerItem key={program.title}>
                <ProgramCard program={program} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
