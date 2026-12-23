import type { Locale } from "@/lib/i18n/config";
import { servicePagesEn, type ServicePageCopy } from "./service-pages.en";
import { servicePagesAr } from "./service-pages.ar";
import { servicePagesDe } from "./service-pages.de";
import { servicePagesFr } from "./service-pages.fr";
import { servicePagesEs } from "./service-pages.es";
import { servicePagesIt } from "./service-pages.it";

export type { ServicePageCopy };

export { SERVICE_PATHS, servicePath, slugForPath } from "./service-paths";

/* Related services shown at the foot of each page */
export const RELATED: Record<string, string[]> = {
  "web-saas": ["mobile", "ai-data", "automation-cloud"],
  mobile: ["web-saas", "ai-data", "growth"],
  "ai-data": ["erp-odoo", "automation-cloud", "web-saas"],
  "erp-odoo": ["finance-ops", "ai-data", "automation-cloud"],
  "3d": ["growth", "web-saas", "mobile"],
  "automation-cloud": ["erp-odoo", "ai-data", "web-saas"],
  "finance-ops": ["erp-odoo", "ai-data", "automation-cloud"],
  growth: ["3d", "web-saas", "mobile"],
};

/* Which proof block each page shows */
export const PROOF: Record<string, "videos" | "stories" | "quotes"> = {
  "web-saas": "stories",
  mobile: "stories",
  "ai-data": "quotes",
  "erp-odoo": "quotes",
  "3d": "videos",
  "automation-cloud": "quotes",
  "finance-ops": "quotes",
  growth: "stories",
};

/* Articles each service page links to (hub -> supporting guides). The first service listing a
   post is also the service that post links back to. */
export const SERVICE_POSTS: Record<string, string[]> = {
  "erp-odoo": [
    "odoo-trading-distribution-kuwait",
    "odoo-partner-uae-saudi-arabia-qatar-bahrain",
    "odoo-arabic",
    "odoo-customization-cost",
  ],
  "web-saas": ["saas-vs-custom-software-cost-ai-era", "knet-payment-gateway-integration-kuwait"],
  "ai-data": ["ai-in-erp-2026-what-actually-works", "saas-vs-custom-software-cost-ai-era"],
  "automation-cloud": ["knet-payment-gateway-integration-kuwait", "erp-integrations-kuwait-knet-banks-ecommerce", "ai-in-erp-2026-what-actually-works"],
  "finance-ops": ["odoo-payroll-kuwait", "uae-e-invoicing-odoo", "odoo-accounting-kuwait", "kuwait-qayd-xbrl-financial-statements-2027"],
  "3d": ["3d-product-animation-medical-equipment-case-study"],
};

const POST_SERVICE: Record<string, string> = {
  "odoo-payroll-kuwait": "erp-odoo",
  "odoo-kuwait-gcc-guide": "erp-odoo",
  "upgrade-to-odoo-20": "erp-odoo",
  "odoo-zatca-phase-2-integration": "erp-odoo",
  "odoo-developer-vs-functional-vs-techno-functional-consultant": "erp-odoo",
  "odoo-partner-vs-odoo-direct-vs-freelancer": "erp-odoo",
  "odoo-vs-quickbooks": "erp-odoo",
  "how-to-migrate-to-odoo": "erp-odoo",
  "odoo-enterprise-vs-community": "erp-odoo",
  "odoo-implementation-cost-kuwait-gcc": "erp-odoo",
  "best-odoo-implementation-company-in-kuwait": "erp-odoo",
  "odoo-vs-sap-business-one-vs-business-central-gcc": "erp-odoo",
  "us-distributor-quickbooks-to-erp-case-study": "erp-odoo",
  "how-long-does-an-erp-implementation-take": "erp-odoo",
  "how-to-plan-an-erp-budget": "erp-odoo",
  "knet-payment-gateway-integration-kuwait": "automation-cloud",
  "why-erp-projects-go-over-budget": "erp-odoo",
  "erp-project-over-budget-how-to-recover": "erp-odoo",
  "saas-vs-custom-software-cost-ai-era": "web-saas",
  "ai-in-erp-2026-what-actually-works": "ai-data",
  "erp-integrations-kuwait-knet-banks-ecommerce": "automation-cloud",
  "why-hr-payroll-implementations-go-over-budget": "finance-ops",
};

/* The service page a blog post links back to */
export function serviceForPost(postSlug: string): string | undefined {
  return POST_SERVICE[postSlug] ?? Object.keys(SERVICE_POSTS).find((k) => SERVICE_POSTS[k].includes(postSlug));
}

const pages: Record<Locale, Record<string, ServicePageCopy>> = {
  en: servicePagesEn,
  ar: servicePagesAr,
  de: servicePagesDe,
  fr: servicePagesFr,
  es: servicePagesEs,
  it: servicePagesIt,
};

export function getServicePage(locale: Locale, slug: string): ServicePageCopy {
  return pages[locale][slug];
}
