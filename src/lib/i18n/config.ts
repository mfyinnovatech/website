/* ─────────────────────────────────────────────
   Locales. English lives at the root (/about), the others under their code
   (/ar/about, /de/about). German, French, Spanish and Italian carry the core
   pages plus their own country pages; the blog and founder profile stay English/Arabic.
   English is the default everywhere. The proxy sends a first-time visitor to
   Arabic only when the browser's preferred language is Arabic; a cookie
   remembers an explicit choice from the language switch.
   ───────────────────────────────────────────── */
export const locales = ["en", "ar", "de", "fr", "es", "it"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/* Each language's own name, and its Open Graph locale */
export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
  de: "Deutsch",
  fr: "Français",
  es: "Español",
  it: "Italiano",
};
export const OG_LOCALES: Record<Locale, string> = { en: "en_US", ar: "ar_KW", de: "de_DE", fr: "fr_FR", es: "es_ES", it: "it_IT" };

/* Languages the blog and the founder profile exist in */
const FULL_LOCALES: readonly Locale[] = ["en", "ar"];

/* Market landing pages and the languages each exists in */
export const LANDING_LOCALES: Record<string, readonly Locale[]> = {
  "software-company-kuwait": FULL_LOCALES,
  "odoo-partner-kuwait": FULL_LOCALES,
  "odoo-developer-kuwait": FULL_LOCALES,
  "software-development-company-usa": FULL_LOCALES,
  "erp-for-wholesale-distributors": FULL_LOCALES,
  "odoo-partner-europe": ["en"],
  "odoo-partner-deutschland": ["de"],
  "individualsoftware-entwicklung-deutschland": ["de"],
  "partenaire-odoo-france": ["fr"],
  "developpement-logiciel-sur-mesure-france": ["fr"],
  "partner-odoo-espana": ["es"],
  "desarrollo-software-a-medida-espana": ["es"],
  "partner-odoo-italia": ["it"],
  "sviluppo-software-su-misura-italia": ["it"],
};

/* True when a bare path has a page in this language */
export function isAvailable(locale: Locale, path: string): boolean {
  const bare = path.split(/[?#]/)[0];
  const first = bare.split("/")[1] ?? "";
  if (Object.hasOwn(LANDING_LOCALES, first)) return LANDING_LOCALES[first].includes(locale);
  if (first === "impressum") return locale === "de"; // German legal notice
  if (first === "blog" || bare === "/about/maryam-mehboob") return FULL_LOCALES.includes(locale);
  return true;
}

/* Renamed from NEXT_LOCALE on 2026-11-01 so cookies saved by the old
   location-based redirect no longer pin visitors to Arabic. */
export const LOCALE_COOKIE = "mfy_lang";

export function isLocale(v: string | undefined | null): v is Locale {
  return !!v && (locales as readonly string[]).includes(v);
}

export function dirOf(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

/* Prefix an internal path for the locale. English keeps bare paths, and a page that
   does not exist in this language links to the English one. */
export function localeHref(locale: Locale, href: string): string {
  if (!href.startsWith("/")) return href; // external, mailto, hash
  if (locale === defaultLocale || !isAvailable(locale, href)) return href;
  if (href === "/") return `/${locale}`;
  return `/${locale}${href}`;
}

/* Strip a locale prefix from a pathname → [locale, bare path]. English pages are
   rewritten internally to /en/..., so "en" must be stripped too. */
export function splitLocale(pathname: string): [Locale, string] {
  for (const l of locales) {
    if (pathname === `/${l}`) return [l, "/"];
    if (pathname.startsWith(`/${l}/`)) return [l, pathname.slice(l.length + 1)];
  }
  return [defaultLocale, pathname];
}

/* Where the language switch goes: the same page, or that language's home page */
export function switchHref(target: Locale, barePath: string): string {
  return localeHref(target, isAvailable(target, barePath) ? barePath : "/");
}

/* hreflang alternates for a bare path: only the languages that page exists in.
   x-default is the English page, when there is one. */
export function languageAlternates(siteUrl: string, path: string) {
  const out: Record<string, string> = {};
  const abs = (l: Locale) => {
    const h = localeHref(l, path);
    return `${siteUrl}${h === "/" ? "" : h}`;
  };
  for (const l of locales) if (isAvailable(l, path)) out[l] = abs(l);
  if (out.en) out["x-default"] = out.en;
  return out;
}
