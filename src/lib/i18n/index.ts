import * as enContent from "@/lib/content";
import * as arContent from "./content.ar";
import * as deContent from "./content.de";
import * as frContent from "./content.fr";
import * as esContent from "./content.es";
import * as itContent from "./content.it";
import { en } from "./dict.en";
import { ar } from "./dict.ar";
import { de } from "./dict.de";
import { fr } from "./dict.fr";
import { es } from "./dict.es";
import { it } from "./dict.it";
import { type Locale } from "./config";
import type { Dict } from "./dict.en";

export * from "./config";
export type { Dict } from "./dict.en";

const dicts: Record<Locale, Dict> = { en, ar, de, fr, es, it };
const contents = { en: enContent, ar: arContent, de: deContent, fr: frContent, es: esContent, it: itContent };

/* Translated copy for a locale. Shape matches src/lib/content.ts. */
export function getContent(locale: Locale) {
  const c = contents[locale];
  return {
    site: c.site,
    services: c.services,
    videos: c.videos,
    process: c.process,
    stats: c.stats,
    videoTestimonials: c.videoTestimonials,
    testimonials: c.testimonials,
    team: c.team,
    faqs: c.faqs,
    presence: c.presence,
    clients: c.clients,
    tools: c.tools,
    featuredTools: c.featuredTools,
    brandVideo: c.brandVideo,
  };
}

export function getDict(locale: Locale) {
  return dicts[locale];
}

/* The part of the dictionary and content that client components use. It is passed
   from the server as props, so no language's copy is bundled into the JavaScript.
   Only plain data here: functions cannot cross to the client. */
export function getClientDict(locale: Locale) {
  const d = dicts[locale];
  return {
    nav: d.nav,
    hero: d.hero,
    services: d.services,
    servicesPage: { learnMore: d.servicesPage.learnMore },
    odooPanel: d.odooPanel,
    oneSystem: d.oneSystem,
    tools: d.tools,
    work: { play: d.work.play },
    videoStories: d.videoStories,
    quotes: d.quotes,
    presence: d.presence,
    faq: d.faq,
    contact: d.contact,
    direct: { prefill: d.direct.prefill },
    brandVideo: d.brandVideo,
    lightbox: d.lightbox,
    footer: { backToTop: d.footer.backToTop, language: d.footer.language },
    notFound: d.notFound,
  };
}

export function getClientContent(locale: Locale) {
  const { site, services, videoTestimonials, testimonials, team, faqs, presence, tools, featuredTools, brandVideo } = getContent(locale);
  return { site, services, videoTestimonials, testimonials, team, faqs, presence, tools, featuredTools, brandVideo };
}

/* Primary navigation, built from the dictionary so labels translate */
export function getNav(locale: Locale) {
  const d = dicts[locale].nav;
  return [
    { label: d.home, href: "/" },
    { label: d.services, href: "/services" },
    { label: d.work, href: "/work" },
    { label: d.about, href: "/about" },
    { label: d.blog, href: "/blog" },
    { label: d.contact, href: "/contact" },
  ];
}
