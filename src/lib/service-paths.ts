/* Kept apart from service-pages.ts so client components can link to services
   without bundling every language's page copy. */

/* URL segment for each service's own page, chosen for the search phrase it targets:
   /services/<segment> (English) and /ar/services/<segment> (Arabic). */
export const SERVICE_PATHS: Record<string, string> = {
  "web-saas": "custom-software-development",
  mobile: "mobile-app-development",
  "ai-data": "ai-data-solutions",
  "erp-odoo": "erp-implementation",
  "3d": "3d-product-animation",
  "automation-cloud": "automation-cloud-integrations",
  "finance-ops": "finance-operations",
  growth: "digital-growth",
};

export const servicePath = (slug: string) => `/services/${SERVICE_PATHS[slug]}`;

export function slugForPath(segment: string) {
  return Object.keys(SERVICE_PATHS).find((k) => SERVICE_PATHS[k] === segment);
}
