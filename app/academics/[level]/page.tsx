import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { getIcon } from "@/lib/icon-map";
import { getLevel, levels } from "@/lib/data/levels";
import { createMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return levels.map((level) => ({ level: level.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ level: string }>;
}): Promise<Metadata> {
  const { level: slug } = await params;
  const level = getLevel(slug);
  if (!level) return {};
  return createMetadata({
    title: `${level.name} (${level.short})`,
    description: `${level.tagline}. ${level.description.slice(0, 150)}…`,
    path: `/academics/${level.slug}`,
  });
}

export default async function LevelPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level: slug } = await params;
  const level = getLevel(slug);
  if (!level) notFound();

  const others = levels.filter((l) => l.slug !== level.slug);

  return (
    <>
      <PageHero
        eyebrow={`${level.short} · ${level.ages}`}
        title={level.tagline}
        description={level.description}
        crumbs={[
          { label: "Akademik", href: "/academics" },
          { label: level.short, href: `/academics/${level.slug}` },
        ]}
      />

      {/* Highlights */}
      <section className="section-pad bg-white">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <Reveal variant="right">
            <div className="relative">
              <div className="aspect-4/3 overflow-hidden rounded-4xl shadow-lift">
                <PlaceholderImage spec={level.image} />
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 -z-10 size-44 rounded-4xl bg-gold-400"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="eyebrow text-gold-600">Keunggulan {level.short}</p>
              <h2 className="heading-2 mt-4 text-ink">
                Apa yang Membuat Jenjang Ini Istimewa
              </h2>
            </Reveal>
            <Stagger className="mt-9 grid gap-5 sm:grid-cols-2">
              {level.highlights.map((h) => {
                const Icon = getIcon(h.icon);
                return (
                  <StaggerItem key={h.title}>
                    <article className="h-full rounded-3xl border border-line bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lift">
                      <span className="grid size-11 place-items-center rounded-xl bg-primary-100 text-primary-800">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-[15px] font-bold text-ink">
                        {h.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-blue">
                        {h.description}
                      </p>
                    </article>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Curriculum list */}
      <section className="section-pad bg-mist">
        <div className="container-site">
          <SectionHeading
            eyebrow="Kurikulum"
            title={`Kurikulum ${level.name}`}
            description="Rancangan pembelajaran yang menyeimbangkan capaian akademik, spiritual, dan tumbuh kembang."
          />
          <Stagger className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
            {level.curriculum.map((c, i) => (
              <StaggerItem key={c}>
                <div className="flex h-full gap-4 rounded-3xl border border-line bg-white p-6 shadow-soft">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-800 text-sm font-extrabold text-gold-400">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-sm font-semibold leading-relaxed text-ink">
                    {c}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Other levels */}
      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Jenjang Lainnya"
            title="Lanjutkan Menjelajah"
          />
          <div className="mx-auto mt-12 grid max-w-3xl gap-5 sm:grid-cols-2">
            {others.map((o, i) => (
              <Reveal key={o.slug} delay={i * 0.1}>
                <Button
                  href={`/academics/${o.slug}`}
                  variant="outline"
                  size="lg"
                  className="w-full"
                >
                  {o.name} ({o.short})
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
