import type { MetadataRoute } from "next";
import { site } from "@/lib/content";
import { getAllPosts, hasTranslation } from "@/lib/blog";
import { isAvailable, languageAlternates, localeHref, locales } from "@/lib/i18n";
import { SERVICE_PATHS } from "@/lib/service-pages";
import { LANDING_SLUGS } from "@/lib/landing-pages";

/* Last real change to the static pages. Bump this when page copy changes, so
   search engines can trust lastmod (a value that changes on every deploy is ignored). */
const PAGES_UPDATED = new Date("2026-11-08");
/* German, French, Spanish and Italian pages, and the pages made with them */
const EUROPE_UPDATED = new Date("2026-12-03");

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    ...Object.values(SERVICE_PATHS).map((s) => `/services/${s}`),
    ...LANDING_SLUGS.map((s) => `/${s}`),
    "/work",
    "/about",
    "/about/maryam-mehboob",
    "/blog",
    "/contact",
    "/privacy",
    "/terms",
    "/impressum",
  ];
  const pages = paths.flatMap((p) =>
    locales.filter((l) => isAvailable(l, p)).map((l) => ({
      url: `${site.url}${localeHref(l, p)}`,
      lastModified: (l !== "en" && l !== "ar") || p === "/odoo-partner-europe" ? EUROPE_UPDATED : PAGES_UPDATED,
      changeFrequency: (p === "/" || p === "/blog" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: p === "/" ? 1 : p === "/blog" || p.startsWith("/services/") || LANDING_SLUGS.includes(p.slice(1)) ? 0.8 : 0.7,
      alternates: { languages: languageAlternates(site.url, p) },
    }))
  );
  const posts = getAllPosts().flatMap((p) =>
    locales
      .filter((l) => isAvailable(l, "/blog") && hasTranslation(p.slug, l))
      .map((l) => ({
        url: `${site.url}${localeHref(l, `/blog/${p.slug}`)}`,
        lastModified: new Date(p.updated ?? p.date),
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: { languages: languageAlternates(site.url, `/blog/${p.slug}`) },
      }))
  );
  return [...pages, ...posts];
}
