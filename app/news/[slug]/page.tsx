import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarDays, ChevronLeft } from "lucide-react";
import { NewsCard } from "@/components/shared/cards";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { MediaFrame } from "@/components/shared/media-frame";
import { Reveal } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getPost, news } from "@/lib/data/news";
import { articleJsonLd, createMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return news.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/news/${post.slug}`,
    type: "article",
    publishedTime: post.date,
  });
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = news.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      <PageHero
        eyebrow={post.category}
        title={post.title}
        crumbs={[
          { label: "Berita", href: "/news" },
          { label: post.category, href: `/news/${post.slug}` },
        ]}
      />

      <article className="py-16 md:py-22">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <div className="flex flex-wrap items-center gap-4">
                <Badge variant="primary" size="md">
                  {post.category}
                </Badge>
                <time
                  dateTime={post.date}
                  className="inline-flex items-center gap-2 text-sm font-medium text-slate-blue"
                >
                  <CalendarDays className="size-4 text-primary-900" aria-hidden="true" />
                  {formatDate(post.date)}
                </time>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              {/* `PlaceholderImage` dilarang CLAUDE.md §1.4 (utang teknis yang
                  harus dihapus); `MediaFrame` adalah penggantinya dan sudah
                  ber-radius mengikuti sistem navy/gold. Jalur ini praktis
                  belum pernah dirender — `news` masih array kosong — jadi
                  caption-nya sengaja menyebut foto artikel yang ditunggu. */}
              <div className="mt-8">
                <MediaFrame ratio="wide" caption={post.image.alt} />
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 space-y-6">
                {post.body.map((paragraph, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? "body-lg font-medium leading-relaxed text-ink"
                        : "leading-relaxed text-slate-blue"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-12 border-t border-line pt-8">
                <Button href="/news" variant="outline">
                  <ChevronLeft className="size-4" aria-hidden="true" />
                  Kembali ke Semua Berita
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Related */}
          <div className="mx-auto mt-24 max-w-6xl">
            <Reveal>
              <h2 className="heading-3 text-ink">Berita Lainnya</h2>
            </Reveal>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.08}>
                  <NewsCard post={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
