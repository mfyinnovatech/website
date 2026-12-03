import { LANDING_LOCALES, type Locale } from "@/lib/i18n/config";
import { landingPagesEn, type LandingCopy } from "./landing-pages.en";
import { landingPagesAr } from "./landing-pages.ar";
import { landingPagesDe } from "./landing-pages.de";
import { landingPagesFr } from "./landing-pages.fr";
import { landingPagesEs } from "./landing-pages.es";
import { landingPagesIt } from "./landing-pages.it";

export type { LandingCopy };

/* Market landing pages served at the site root: /<slug>, /ar/<slug>, /de/<slug>…
   The languages each page exists in are set in LANDING_LOCALES (i18n/config). */
export const LANDINGS: Record<
  string,
  { market: "KW" | "US" | "EU" | "DE" | "FR" | "ES" | "IT"; services: string[]; posts: string[]; odooApps?: boolean; clients?: string[] }
> = {
  "software-company-kuwait": {
    market: "KW",
    services: ["web-saas", "mobile", "erp-odoo", "ai-data", "automation-cloud", "finance-ops"],
    posts: ["knet-payment-gateway-integration-kuwait", "odoo-vs-sap-business-one-vs-business-central-gcc", "saas-vs-custom-software-cost-ai-era", "erp-integrations-kuwait-knet-banks-ecommerce"],
  },
  "odoo-partner-kuwait": {
    market: "KW",
    services: ["erp-odoo", "finance-ops", "automation-cloud", "ai-data"],
    posts: ["odoo-partner-vs-odoo-direct-vs-freelancer", "odoo-implementation-cost-kuwait-gcc", "odoo-accounting-kuwait", "best-odoo-implementation-company-in-kuwait"],
    odooApps: true,
  },
  "odoo-developer-kuwait": {
    market: "KW",
    services: ["erp-odoo", "automation-cloud", "finance-ops", "ai-data"],
    posts: ["odoo-developer-vs-functional-vs-techno-functional-consultant", "odoo-partner-vs-odoo-direct-vs-freelancer", "how-to-migrate-to-odoo", "knet-payment-gateway-integration-kuwait"],
    odooApps: true,
  },
  "software-development-company-usa": {
    market: "US",
    services: ["web-saas", "mobile", "ai-data", "erp-odoo", "3d", "automation-cloud"],
    posts: ["us-distributor-quickbooks-to-erp-case-study", "saas-vs-custom-software-cost-ai-era", "how-long-does-an-erp-implementation-take", "ai-in-erp-2026-what-actually-works"],
    clients: ["ohs", "naas"],
  },
  "erp-for-wholesale-distributors": {
    market: "US",
    services: ["erp-odoo", "automation-cloud", "finance-ops", "ai-data"],
    posts: ["us-distributor-quickbooks-to-erp-case-study", "how-long-does-an-erp-implementation-take", "how-to-plan-an-erp-budget", "saas-vs-custom-software-cost-ai-era"],
    odooApps: true,
  },
  "odoo-partner-europe": {
    market: "EU",
    services: ["erp-odoo", "finance-ops", "automation-cloud", "ai-data"],
    posts: ["how-long-does-an-erp-implementation-take", "how-to-plan-an-erp-budget", "ai-in-erp-2026-what-actually-works"],
    odooApps: true,
  },
  "odoo-partner-deutschland": {
    market: "DE",
    services: ["erp-odoo", "finance-ops", "automation-cloud", "ai-data"],
    posts: [],
    odooApps: true,
  },
  "individualsoftware-entwicklung-deutschland": {
    market: "DE",
    services: ["web-saas", "mobile", "ai-data", "automation-cloud", "erp-odoo", "3d"],
    posts: [],
  },
  "partenaire-odoo-france": {
    market: "FR",
    services: ["erp-odoo", "finance-ops", "automation-cloud", "ai-data"],
    posts: [],
    odooApps: true,
  },
  "developpement-logiciel-sur-mesure-france": {
    market: "FR",
    services: ["web-saas", "mobile", "ai-data", "automation-cloud", "erp-odoo", "3d"],
    posts: [],
  },
  "partner-odoo-espana": {
    market: "ES",
    services: ["erp-odoo", "finance-ops", "automation-cloud", "ai-data"],
    posts: [],
    odooApps: true,
  },
  "desarrollo-software-a-medida-espana": {
    market: "ES",
    services: ["web-saas", "mobile", "ai-data", "automation-cloud", "erp-odoo", "3d"],
    posts: [],
  },
  "partner-odoo-italia": {
    market: "IT",
    services: ["erp-odoo", "finance-ops", "automation-cloud", "ai-data"],
    posts: [],
    odooApps: true,
  },
  "sviluppo-software-su-misura-italia": {
    market: "IT",
    services: ["web-saas", "mobile", "ai-data", "automation-cloud", "erp-odoo", "3d"],
    posts: [],
  },
};

export const LANDING_SLUGS = Object.keys(LANDINGS);

export const landingSlugs = (locale: Locale) => LANDING_SLUGS.filter((s) => LANDING_LOCALES[s].includes(locale));

const pages: Record<Locale, Record<string, LandingCopy>> = {
  en: landingPagesEn,
  ar: landingPagesAr,
  de: landingPagesDe,
  fr: landingPagesFr,
  es: landingPagesEs,
  it: landingPagesIt,
};

/* Country served, for structured data */
export const MARKET_PLACE: Record<(typeof LANDINGS)[string]["market"], { "@type": string; name: string }> = {
  KW: { "@type": "Country", name: "Kuwait" },
  US: { "@type": "Country", name: "United States" },
  EU: { "@type": "Place", name: "Europe" },
  DE: { "@type": "Country", name: "Germany" },
  FR: { "@type": "Country", name: "France" },
  ES: { "@type": "Country", name: "Spain" },
  IT: { "@type": "Country", name: "Italy" },
};

export function getLanding(locale: Locale, slug: string): LandingCopy | undefined {
  return pages[locale][slug];
}
