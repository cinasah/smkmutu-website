import { Breadcrumbs, type Crumb } from "@/components/shared/breadcrumbs";
import { Reveal } from "@/components/shared/reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  crumbs: Crumb[];
}

/** Shared hero banner for inner pages. */
export function PageHero({ eyebrow, title, description, crumbs }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-primary-950 pt-36 pb-20 md:pt-44 md:pb-28">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-br from-primary-950 via-primary-900 to-primary-800"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 right-[-10%] size-[480px] rounded-full bg-primary-600/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-40%] left-[-5%] size-[420px] rounded-full bg-gold-500/15 blur-3xl"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-dot-grid opacity-30" />

      <div className="container-site relative">
        <Reveal variant="up" duration={0.6}>
          <Breadcrumbs items={crumbs} />
        </Reveal>
        <Reveal variant="up" delay={0.1}>
          <p className="eyebrow mt-8 text-gold-400">{eyebrow}</p>
          <h1 className="heading-1 mt-4 max-w-3xl text-white">{title}</h1>
          {description && (
            <p className="body-lg mt-6 max-w-2xl text-primary-100/85">
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
