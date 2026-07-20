import type { Metadata } from "next";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { leaders } from "@/lib/data/people";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Pimpinan Sekolah",
  description:
    "Kenali tim kepemimpinan SMK Muhammadiyah 7 Gondanglegi — para pendidik berpengalaman yang mengawal mutu akademik dan pengasuhan.",
  path: "/about/leadership",
});

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Pimpinan"
        title="Nakhoda di Balik SMK Mutu"
        description="Perpaduan akademisi, praktisi pendidikan, dan pengasuh berpengalaman yang memimpin dengan keteladanan."
        crumbs={[
          { label: "Tentang", href: "/about" },
          { label: "Pimpinan", href: "/about/leadership" },
        ]}
      />

      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Struktur Kepemimpinan"
            title="Dipimpin dengan Ilmu dan Amanah"
            description="Setiap unit dipimpin oleh figur yang tidak hanya kompeten di bidangnya, tetapi juga hadir dekat dengan siswa."
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {leaders.map((leader) => (
              <StaggerItem key={leader.name}>
                <article className="group h-full overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="relative aspect-4/3 overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                      <PlaceholderImage spec={leader.image} hideLabel />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-ink">{leader.name}</h3>
                    <p className="mt-1 text-sm font-bold text-primary-700">
                      {leader.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-blue">
                      {leader.bio}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner
        title="Ingin Berdiskusi dengan Tim Kami?"
        description="Pimpinan dan tim PPDB kami terbuka untuk berdialog tentang pendidikan putra-putri Anda — daring maupun di kampus."
      />
    </>
  );
}
