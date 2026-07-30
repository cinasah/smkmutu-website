import Image from "next/image";
import {
  industryLogos,
  industryMentionLogos,
  institutionLogos,
} from "@/lib/media";

/**
 * SECTION — MITRA INDUSTRI & INSTITUSI. New in this redesign, matching the
 * light scrolling logo strip near the bottom of Home.dc.html.
 *
 * The design's marquee lists 17 logos, including BRI, BNI, BSI, Indiratex
 * Spindo, LX International, and OS Selnajaya. None of those six appear
 * anywhere in `lib/data/industry.ts` or `lib/data/school-record.ts` — no
 * sourced relationship of any kind, current or historical. They're left
 * out here rather than copied in as fact (CLAUDE.md: unsourced claims don't
 * get rendered as bare claims). What's shown instead is everything that
 * actually IS sourced: the seven running kelas-industri partners, five
 * historically-mentioned companies (`industryMentions` in industry.ts, each
 * with a dated, cited news post), and the four institution/accreditation
 * marks — all real logo files, all traceable to a line of data.
 *
 * Rendered in full colour (not the mono treatment `industry.tsx` uses) —
 * this is a lighter, "as seen in" trust strip on white, not the curriculum
 * evidence band, so the same monochrome-on-dark treatment doesn't apply.
 * Server Component: the scroll is a pure CSS keyframe animation
 * (`animate-mutu-marquee`, globals.css), automatically stilled by the
 * `prefers-reduced-motion` rule already in place there.
 */
const allLogos = [...industryLogos, ...industryMentionLogos, ...institutionLogos];
const row = [...allLogos, ...allLogos];

export function Marquee() {
  return (
    <section className="overflow-hidden border-b border-line bg-canvas">
      <div className="container-hp pt-11 pb-8 text-center">
        <p className="eyebrow-hp text-slate-blue/70">Mitra industri &amp; institusi</p>
      </div>
      <div className="pb-13">
        <div className="flex w-max animate-mutu-marquee">
          {row.map((logo, i) => (
            <Image
              key={`${logo.name}-${i}`}
              src={logo.src}
              alt={logo.name}
              height={logo.opticalHeight}
              width={Math.round(logo.opticalHeight * logo.ratio)}
              className="mx-8.5 shrink-0 object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
