import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { Hero } from "@/sections/home/hero";
import { QuickLinks } from "@/sections/home/quick-links";
import { Stats } from "@/sections/home/stats";
import { About } from "@/sections/home/about";
import { JurusanSection } from "@/sections/home/jurusan";
import { WhyMutu } from "@/sections/home/why-mutu";
import { IndustryPartnersSection } from "@/sections/home/industry";
import { OutcomesSection } from "@/sections/home/outcomes";
import { AchievementsSection } from "@/sections/home/achievements";
import { KabarSection } from "@/sections/home/kabar";
import { Marquee } from "@/sections/home/marquee";
import { TestimonialsSection } from "@/sections/home/testimonials";
import { CtaPhoto } from "@/sections/home/cta-photo";

export const metadata: Metadata = createMetadata({
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  path: "",
});

/**
 * Beranda — rebuilt 30 Jul 2026 against `_design_import/Home.dc.html`
 * (navy/gold, filled buttons, rounded cards — a deliberate new direction,
 * see the note at the top of design.md). Section order follows the design
 * file top to bottom:
 *
 *   Hero → quick links → stats → tentang sekolah → jurusan unggulan →
 *   kenapa SMK Mutu → [industri, kept — see industry.tsx] → prestasi →
 *   [lulusan, kept — see outcomes.tsx] → berita → mitra & institusi →
 *   testimoni → CTA penutup.
 *
 * Two sections the design itself doesn't have (Kelas Industri detail and
 * Lulusan) are kept and re-skinned rather than dropped: docs/UI_AUDIT.md
 * names both — "Kerja Sama Industri" and "Lulusan Terbaik" — as landing-page
 * deliverables the site was missing for the competition brief this project
 * is built for. Cutting them to match a marketing mock more closely would
 * reintroduce a gap the team had already closed. Facilities and Student
 * Activities (previously on the homepage) are dropped instead — the new
 * design genuinely omits them, they're not flagged anywhere as a required
 * landing-page section, and both remain fully covered on their own pages
 * (/facilities, /student-life).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickLinks />
      <Stats />
      <About />
      <JurusanSection />
      <WhyMutu />
      <IndustryPartnersSection />
      <OutcomesSection />
      <AchievementsSection />
      <KabarSection />
      <Marquee />
      <TestimonialsSection />
      <CtaPhoto />
    </>
  );
}
