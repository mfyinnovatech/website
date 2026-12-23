/* Topic hubs: one guide page per topic that links every article in it, and a
   link back from each article to its hub (shown on the article page). Add new
   articles to the members list and to the hub's own Markdown. */
export const HUBS: { slug: string; members: string[] }[] = [
  {
    slug: "odoo-kuwait-gcc-guide",
    members: [
      "best-odoo-implementation-company-in-kuwait",
      "odoo-partner-vs-odoo-direct-vs-freelancer",
      "odoo-partner-uae-saudi-arabia-qatar-bahrain",
      "odoo-developer-vs-functional-vs-techno-functional-consultant",
      "odoo-enterprise-vs-community",
      "odoo-vs-quickbooks",
      "odoo-vs-sap-business-one-vs-business-central-gcc",
      "odoo-implementation-cost-kuwait-gcc",
      "odoo-customization-cost",
      "how-to-plan-an-erp-budget",
      "how-long-does-an-erp-implementation-take",
      "why-erp-projects-go-over-budget",
      "how-to-migrate-to-odoo",
      "upgrade-to-odoo-20",
      "erp-project-over-budget-how-to-recover",
      "us-distributor-quickbooks-to-erp-case-study",
      "odoo-accounting-kuwait",
      "kuwait-qayd-xbrl-financial-statements-2027",
      "odoo-zatca-phase-2-integration",
      "uae-e-invoicing-odoo",
      "odoo-arabic",
      "knet-payment-gateway-integration-kuwait",
      "erp-integrations-kuwait-knet-banks-ecommerce",
      "odoo-trading-distribution-kuwait",
      "odoo-payroll-kuwait",
    ],
  },
];

export function hubForPost(slug: string): string | undefined {
  return HUBS.find((h) => h.members.includes(slug))?.slug;
}
