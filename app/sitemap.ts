import type { MetadataRoute } from "next";
import { news } from "@/lib/data/news";
import { levels } from "@/lib/data/levels";
import { majors } from "@/lib/data/majors";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/about/leadership",
    "/facilities",
    "/jurusan",
    "/academics",
    "/academics/programs",
    "/student-life",
    "/layanan",
    "/admissions",
    "/scholarships",
    "/achievements",
    "/gallery",
    "/news",
    "/events",
    "/faq",
    "/contact",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : path === "/admissions" ? 0.9 : 0.7,
  }));

  const levelRoutes = levels.map((level) => ({
    url: `${site.url}/academics/${level.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const newsRoutes = news.map((post) => ({
    url: `${site.url}/news/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  const majorRoutes = majors.map((major) => ({
    url: `${site.url}/jurusan/${major.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...levelRoutes, ...newsRoutes, ...majorRoutes];
}
