import type { Metadata } from "next";
import { NewsCard } from "@/components/shared/cards";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { news } from "@/lib/data/news";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Berita",
  description:
    "Berita dan cerita terbaru dari SMK Muhammadiyah 7 Gondanglegi — prestasi siswa, kegiatan kampus, kemitraan, dan program keluarga.",
  path: "/news",
});

export default function NewsPage() {
  const [featured, ...rest] = news;

  return (
    <>
      <PageHero
        eyebrow="Berita"
        title="Kabar dari Kampus SMK Mutu"
        description="Prestasi, kegiatan, dan cerita inspiratif — diperbarui setiap pekan oleh tim jurnalistik siswa dan humas sekolah."
        crumbs={[{ label: "Berita", href: "/news" }]}
      />

      <section className="section-pad bg-white">
        <div className="container-site">
          <Reveal>
            <NewsCard post={featured} featured />
          </Reveal>
          <Stagger className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <StaggerItem key={post.slug}>
                <NewsCard post={post} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
