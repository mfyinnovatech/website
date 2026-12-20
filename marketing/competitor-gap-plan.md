# Competitor gap content plan (23 Nov 2026)

Approved by the owner on 23 Nov 2026; the scheduled article task works through "Proposed order" first, fully automatic (no approval gates).

Method: the competitor-research pipeline from the Arvow prompt, run with free tools (web search, competitor sitemaps, Search Console). Articles are written in this repo and published through git/Vercel, not through Arvow.

## Competitor content map

| Competitor | Market | Blog posts | Topic clusters they cover |
|---|---|---|---|
| walnutit.com (Walnut, Kuwait) | KW | ~100 | Odoo modules (accounting, inventory, CRM, POS, manufacturing, HR/Kuwait labour law), Odoo cost, Odoo vs SAP/Oracle, outgrown Excel, post-go-live support, app/web development Kuwait, gym/rental ERP |
| centrixplus.com (CentrixPlus, Kuwait) | KW | ~48 | Kuwait compliance (Qayd XBRL x3, VAT readiness, DMTT 15%, CBK 2026), Odoo cost, choose an Odoo partner, Odoo vs Business Central, Odoo vs QuickBooks, migrate Tally/legacy ERP to Odoo, Odoo vs custom ERP, cloud vs on-premise, CRM vs ERP, KNET, POS, call centre/AI |
| mskuwait.com (MicroSolutions, Kuwait) | KW | ~45 | Choose an Odoo partner 2026, Odoo partners vs freelancers, Kuwait labour law payroll, IFRS 18 Kuwait, XBRL Kuwait, Odoo website vs Shopify, Odoo training |
| techboterp.com (Techbot, UAE) | AE | ~60 | Odoo pricing UAE 2026, UAE e-invoicing, UAE corporate tax in Odoo, Odoo Enterprise vs Community, Odoo partner vs Odoo direct, migration questions/challenges, Odoo 18/19/20 features and AI, manufacturing, real estate, construction, custom modules |

MFY already covers: Odoo cost (O1), choosing an Odoo company in Kuwait, Odoo vs SAP B1 vs Business Central, KNET, ERP integrations, ERP timelines, ERP budgets/over budget/rescue, AI in ERP, SaaS vs custom, US distributors.

## Gap analysis

- **All or most competitors cover, MFY doesn't (HIGH):** Odoo accounting for Kuwait, Odoo inventory, POS in Kuwait, Kuwait payroll/labour law in Odoo, migrating to Odoo, Kuwait Qayd XBRL.
- **1–2 competitors cover (MEDIUM):** Enterprise vs Community, partner vs Odoo direct/freelancer, Odoo vs QuickBooks, cloud vs on-premise, CRM vs ERP, Odoo 19 features/AI, IFRS 18, Kuwait VAT readiness, manufacturing, real estate, construction, UAE corporate tax.
- **No competitor covers well (our differentiators):** Odoo in Arabic (bilingual documents, RTL), Odoo for US distributors, cost calculators, KNET with real fee examples, rescuing a failed Odoo project.

## Content plan

Facts checked so far: Kuwait Qayd XBRL filing is reported as mandatory from 1 January 2027 (Times Kuwait, Crowe Kuwait, XBRL.org; confirm with MOCI before publishing). Kuwait VAT is not in the 2026–2030 fiscal plan (PwC Q3 2026, VATupdate).

### Cluster A: Kuwait finance compliance in Odoo
- Pillar: "xbrl kuwait", "qayd kuwait" → How-to guide (lg) → **HIGH** (deadline 1 Jan 2027, 3 competitors)
- Support: "ifrs 18 kuwait" → Explainer (md) → MEDIUM
- Support: "kuwait vat 2026" → Explainer (md): no VAT yet, how to stay VAT-ready → MEDIUM
- Support: "kuwait dmtt" → Explainer (md) → LOW (large multinational groups only)

### Cluster B: Choosing the right Odoo setup
- Pillar: "odoo enterprise vs community" → Comparison (lg) → **HIGH**
- Support: "odoo partner vs odoo direct", "odoo partner vs freelancer" → Comparison (lg) → **HIGH**
- Support: "odoo vs quickbooks" → Comparison (lg) → **HIGH** (Kuwait and US distributors)
- Support: "odoo online vs odoo.sh vs on-premise" → Comparison (lg) → MEDIUM
- Support: "odoo 19 features", "odoo ai" → Explainer (md) → MEDIUM

### Cluster C: Odoo modules for Kuwait companies
- Pillar: "odoo accounting kuwait" → How-to guide (lg): KWD 3 decimals, Arabic invoices, multi-currency, XBRL-ready → **HIGH**
- Support: "odoo inventory management kuwait" → How-to (lg) → **HIGH**
- Support: "best pos system kuwait" → Listicle (lg) → **HIGH** (= M3)
- Support: "odoo payroll kuwait", "kuwait labour law payroll" → How-to (lg) → **HIGH** (= O7 / M1)
- Support: "odoo manufacturing" → How-to (lg) → MEDIUM

### Cluster D: Moving to Odoo
- Pillar: "migrate to odoo" → Ultimate guide (xl): from Excel, Tally, QuickBooks or a legacy ERP → **HIGH**
- Support: "signs you outgrew excel erp" → Explainer (md) → MEDIUM (= D8)
- Support: "odoo upgrade 17 to 19" → How-to (md) → MEDIUM
- Support: "odoo implementation rescue" → How-to (lg) → MEDIUM (= O8)

### Cluster E: Industry and other
- "crm vs erp" → Explainer (md) → MEDIUM
- "odoo real estate uae" → How-to (lg) → MEDIUM
- "erp for construction kuwait" → Local (md) → LOW
- "uae corporate tax odoo" → How-to (md) → LOW

### Already planned and still valid
O2 ZATCA, O3 UAE e-invoicing, O4 Odoo in Arabic (no competitor does this well), O5 Odoo partner UAE/KSA/Qatar/Bahrain.

### Summary
- Total keywords: 22 new (plus 4 already planned)
- Clusters: 5
- High: 9 · Medium: 10 · Low: 3

### Proposed order
1. Kuwait Qayd XBRL (deadline-driven) — done 23 Nov 2026 (/blog/kuwait-qayd-xbrl-financial-statements-2027)
2. Odoo Enterprise vs Community — done 3 Dec 2026 (/blog/odoo-enterprise-vs-community)
3. Odoo accounting for Kuwait — done 3 Dec 2026 (/blog/odoo-accounting-kuwait)
4. Migrate to Odoo — done 3 Dec 2026 (/blog/how-to-migrate-to-odoo)
5. Odoo vs QuickBooks — done 3 Dec 2026 (/blog/odoo-vs-quickbooks)
6. Odoo partner vs Odoo direct vs freelancer — done 3 Dec 2026 (/blog/odoo-partner-vs-odoo-direct-vs-freelancer)
7. Odoo topic map below, HIGH first, alternating with the O/M rotation in seo-content-plan.md

### Odoo topic map (3 Dec 2026, owner asked to cover every Odoo audience)
Demand = Google autocomplete, Kuwait, 3 Dec 2026 (no volumes). "functional" and "techno-functional consultant" searches are mostly job seekers (jobs, salary, course), so one buyer page covers the roles: /odoo-developer-kuwait, plus the roles article (both done 3 Dec). No near-duplicate pages per job title or city.
- DONE 21 Dec 2026: Odoo customization cost (/blog/odoo-customization-cost), upgrade to Odoo 20 (/blog/upgrade-to-odoo-20), ZATCA Phase 2 (/blog/odoo-zatca-phase-2-integration). Odoo 20 adds a Kuwait payroll package: older posts corrected the same day.
- HIGH (remaining): Odoo customization: cost and when to avoid it ("odoo customization services", "odoo customization cost"); Odoo upgrade to 20 ("odoo upgrade service", "odoo upgrade to 20", Odoo 17 standard support ended Sept 2026); Odoo support after go-live / rescue (= O8); Odoo WhatsApp integration ("odoo whatsapp integration"); نظام أودو المحاسبي (Arabic-first accounting guide); Odoo for construction and contracting ("odoo construction", نظام اودو للمقاولات); Odoo for restaurants ("odoo restaurant pos", نظام اودو للمطاعم); Odoo POS Kuwait (= M3)
- MEDIUM: Odoo integrations and API; Odoo hosting (Online vs Odoo.sh vs own server); Odoo inventory (نظام اودو للمخازن); Odoo HR (نظام اودو للموارد البشرية); Odoo manufacturing; Odoo real estate; Odoo e-commerce and mobile app; Odoo AI in Odoo 20; Odoo CRM
- SKIP: salary, jobs, courses, interview questions, certification (job seekers, not buyers)

Each article: Phase 3 top-5 SERP review first (what all cover / what 1–2 cover / what nobody covers), outline for approval, then write EN + AR.
