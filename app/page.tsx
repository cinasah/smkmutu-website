import type { Metadata } from "next";
import { CtaBanner } from "@/components/shared/cta-banner";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { Hero } from "@/sections/home/hero";
import { StatsSection } from "@/sections/home/stats";
import { WhyUsSection } from "@/sections/home/why-us";
import { AcademicsSection } from "@/sections/home/academics";
import { FacilitiesSection } from "@/sections/home/facilities";
import { StudentLifeSection } from "@/sections/home/student-life";
import { InternationalSection } from "@/sections/home/international";
import { AchievementsSection } from "@/sections/home/achievements";
import { TeachersSection } from "@/sections/home/teachers";
import { TestimonialsSection } from "@/sections/home/testimonials";
import { EventsSection, NewsSection } from "@/sections/home/news-events";
import { GalleryPreviewSection } from "@/sections/home/gallery-preview";
import { CampusTourSection } from "@/sections/home/campus-tour";
import { ContactSection, FaqSection } from "@/sections/home/faq-contact";

export const metadata: Metadata = createMetadata({
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  path: "",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsSection />
      <WhyUsSection />
      <AcademicsSection />
      <FacilitiesSection />
      <StudentLifeSection />
      <InternationalSection />
      <AchievementsSection />
      <TeachersSection />
      <TestimonialsSection />
      <NewsSection />
      <EventsSection />
      <GalleryPreviewSection />
      <CampusTourSection />
      <CtaBanner />
      <FaqSection />
      <ContactSection />
    </>
  );
}
