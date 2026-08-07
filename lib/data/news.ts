import type { NewsPost } from "@/types";

/**
 * NOTE (P0A, 26 Jul 2026): This file previously contained six fabricated news
 * articles — invented events, invented staff quotes, and an invented
 * university partnership (Trinity College, Melbourne) that was never
 * confirmed. All were removed. Empty until the school supplies real articles.
 * See docs/CONTENT_STRATEGY.md §4.
 *
 * /news and /news/[slug] render an honest empty-state when this is empty —
 * do not re-populate with placeholder posts.
 */

export const news: NewsPost[] = [];

export function getPost(slug: string): NewsPost | undefined {
  return news.find((p) => p.slug === slug);
}
