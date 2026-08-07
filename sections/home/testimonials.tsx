import { testimonials } from "@/lib/data/people";

/**
 * SECTION — TESTIMONI. Rebuilt against Home.dc.html's static 3-card grid
 * (`display:grid; grid-template-columns:repeat(3,1fr)`) — the design has no
 * carousel here, just a plain white-card row, so this no longer pulls in
 * the shared `Carousel`/`SectionHeading`/`TestimonialCard` stack. That stack
 * was still on the pre-redesign editorial system (`rounded-sm`, `gold-400`,
 * `PlaceholderImage` — the last one explicitly banned by CLAUDE.md §1 rule
 * 4) and never got migrated to the navy/gold tokens, which didn't matter
 * before only because `testimonials` has been empty since the fabricated
 * quotes were purged (see lib/data/people.ts's header note) — the section
 * simply never rendered. Fixed now for whenever real, consented quotes
 * arrive: honest empty state in the meantime, matching the pattern already
 * used by kabar.tsx for the same reason (empty `news`).
 */
export function TestimonialsSection() {
  return (
    <section className="pad-normal">
      <div className="container-hp">
        <p className="eyebrow-hp text-gold-600">Testimoni</p>
        <h2 className="font-sans mt-3.5 max-w-xl text-[26px] leading-[1.15] font-medium tracking-[-0.01em] text-primary-800 md:text-[36px]">
          Cerita dari keluarga besar SMK Mutu
        </h2>

        {testimonials.length === 0 ? (
          <p className="mt-10 max-w-2xl border-t border-line pt-6 text-[15px] leading-relaxed text-slate-blue">
            Testimoni orang tua dan alumni sedang dihimpun bersama humas,
            lengkap dengan persetujuan pemuatannya — bagian ini akan terisi
            begitu kutipan aslinya tersedia.
          </p>
        ) : (
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="m-0 rounded-2xl border border-line bg-white p-6.5"
              >
                <blockquote className="m-0 text-[16.5px] leading-[1.7] font-medium text-ink">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span>
                    <span className="block text-[15px] font-extrabold text-primary-800">
                      {t.name}
                    </span>
                    <span className="block text-[13px] text-slate-blue">
                      {t.relation}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
