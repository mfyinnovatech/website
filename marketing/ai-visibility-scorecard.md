# AI visibility scorecard

Monthly check of how often AI answers cite or name MFY Innovatech for 20 fixed buyer questions. Same questions every month so the trend is comparable. Run by the scheduled task `mfy-ai-visibility` (1st of each month).

**Method**
- Engine: Google AI Mode (`https://www.google.com/search?q=<question>&udm=50&hl=en&gl=kw`), opened in Maryam's Chrome. Perplexity needs a sign-in; ChatGPT in Maryam's account would be skewed by her chat history, so they are not scored automatically. Add them by hand from a clean, logged-out or new account when possible.
- **Cited** = an mfyinnova.tech link appears in the answer's sources (page noted). **Named** = "MFY Innovatech" appears in the answer text. **Correction (3 Dec 2026):** for Google AI Mode the Nov 2026 "named" checks read the whole page, including source titles and the sidebar, so those counts are an upper bound; use Cited as the main measure. From Dec 2026 "named" means a mention in the answer itself, confirmed by reading the sentence around it, so it is not comparable with Nov.
- Score = cited count / 20 and named count / 20.
- Caveat: Maryam's Google account has visited the site often, so results may be slightly personalised in MFY's favour. Compare month to month, not with other companies' numbers.

## Questions (do not change; add new ones at the end with a note)

| # | Question | Target page |
|---|---|---|
| 1 | best odoo partner in kuwait | /odoo-partner-kuwait |
| 2 | odoo implementation company kuwait | /odoo-partner-kuwait |
| 3 | how much does odoo cost in kuwait | /blog/odoo-implementation-cost-kuwait-gcc |
| 4 | software development company in kuwait | /software-company-kuwait |
| 5 | which company can integrate knet payment gateway in kuwait | /blog/knet-payment-gateway-integration-kuwait |
| 6 | how to integrate knet payment gateway | /blog/knet-payment-gateway-integration-kuwait |
| 7 | kuwait qayd xbrl filing 2027 what do companies need to do | /blog/kuwait-qayd-xbrl-financial-statements-2027 |
| 8 | odoo vs sap business one vs business central for a gcc company | /blog/odoo-vs-sap-business-one-vs-business-central-gcc |
| 9 | why do erp implementations go over budget | /blog/why-erp-projects-go-over-budget |
| 10 | how long does an erp implementation take | /blog/how-long-does-an-erp-implementation-take |
| 11 | our erp project is over budget how do we recover | /blog/erp-project-over-budget-how-to-recover |
| 12 | erp for wholesale distributors small business usa | /erp-for-wholesale-distributors |
| 13 | is custom software cheaper than saas | /blog/saas-vs-custom-software-cost-ai-era |
| 14 | why do hris implementations go over budget | /blog/why-hr-payroll-implementations-go-over-budget |
| 15 | ai in erp 2026 what actually works | /blog/ai-in-erp-2026-what-actually-works |
| 16 | شركة برمجة في الكويت | /ar/software-company-kuwait |
| 17 | شريك أودو في الكويت | /ar/odoo-partner-kuwait |
| 18 | تكلفة أودو في الكويت | /ar/blog/odoo-implementation-cost-kuwait-gcc |
| 19 | 3d product animation company for medical equipment | /services/3d-product-animation |
| 20 | erp integration with banks and ecommerce in kuwait | /blog/erp-integrations-kuwait-knet-banks-ecommerce |

## Results

| Month | Cited | Named | Not cited (fix list) |
|---|---|---|---|
| 30 Nov 2026 (baseline) | **11/20** (55%) | **8/20** (40%) | 4 software company Kuwait, 7 Qayd XBRL (published 23 Nov), 9 ERP over budget, 11 ERP recovery, 12 US distributors, 14 HRIS over budget, 15 AI in ERP, 16 Arabic software company, 19 3D animation |
| 30 Nov 2026 (first scheduled run, about 20 minutes after the baseline) | **12/20** (60%) | **10/20** (50%) | 4 software company Kuwait, 7 Qayd XBRL, 9 ERP over budget, 11 ERP recovery, 12 US distributors, 14 HRIS over budget, 15 AI in ERP, 19 3D animation |

### Baseline detail (30 Nov 2026, Google AI Mode)

| # | Cited page | Named |
|---|---|---|
| 1 | /odoo-partner-kuwait | no |
| 2 | /odoo-partner-kuwait | no |
| 3 | /blog/odoo-implementation-cost-kuwait-gcc | no |
| 4 | — | no |
| 5 | /blog/knet-payment-gateway-integration-kuwait | yes |
| 6 | /blog/knet-payment-gateway-integration-kuwait | yes |
| 7 | — | no |
| 8 | /blog/odoo-vs-sap-business-one-vs-business-central-gcc | yes |
| 9 | — | no |
| 10 | /blog/how-long-does-an-erp-implementation-take | yes |
| 11 | — | no |
| 12 | — | no |
| 13 | /blog/saas-vs-custom-software-cost-ai-era | yes |
| 14 | — | no |
| 15 | — | no |
| 16 | — | no |
| 17 | /ar/odoo-partner-kuwait | yes |
| 18 | /ar/blog/odoo-implementation-cost-kuwait-gcc | yes |
| 19 | — | no |
| 20 | /blog/erp-integrations-kuwait-knet-banks-ecommerce | yes |

## Other engines (free accounts, so limited)

Perplexity's free plan allows about 9 searches before a few-hour lockout and Grok's about 5, so each month they run only questions 1–8 (Perplexity) and 1–5 (Grok). ChatGPT is not scored: in a Temporary chat in Maryam's workspace account (it was not confirmed that "Unpersonalized" was on) it addressed the answer to MFY ("What this means for MFY Innovatech"), so results would be biased. Score it by hand from an account that has never discussed MFY.

| Month | Perplexity cited (Q1–9 in Nov, Q1–8 after) | Grok cited (Q1–5) | Notes |
|---|---|---|---|
| 30 Nov 2026 (baseline) | **4/9** (named not checked for Q6–9): Q3 Odoo cost, Q6 KNET how-to, Q7 Qayd XBRL, Q8 Odoo vs SAP vs BC | **0/5** (not named either) | Perplexity did not cite MFY for "best Odoo partner", "Odoo implementation company", "software company Kuwait", "which company can integrate KNET", "why ERP over budget". Grok's sources for Odoo partner questions were CentrixPlus, Brainvire, Azdan, odoo.com. |

## Bing Webmaster Tools (feeds ChatGPT and Copilot)

Site verified, sitemap https://www.mfyinnova.tech/sitemap.xml submitted 1 Nov 2026, last crawled 24 Nov, 72 URLs discovered.

| Period | Bing search impressions | Clicks | Copilot AI citations |
|---|---|---|---|
| Nov 2026 | 34 | 0 | 0 |

Many Bing queries look like AI-assistant grounding searches (long questions with "-filetype:pdf -site:reddit.com …"), e.g. ERP recovery, KNET fees, Qayd, Arabic "اسعار اودو في الكويت" (pos 4).

### November 2026 detail (30 Nov 2026, first scheduled run, Google AI Mode)

Run about 20 minutes after the baseline, so the differences below are run-to-run variation in AI Mode, not a real monthly trend. Treat a change of 1 or 2 questions as noise. All 20 answers loaded on the first try.

| # | Cited page | Named | vs baseline |
|---|---|---|---|
| 1 | /odoo-partner-kuwait | yes | named gained |
| 2 | /odoo-partner-kuwait | no | same |
| 3 | /blog/odoo-implementation-cost-kuwait-gcc | yes | named gained |
| 4 | — | no | same |
| 5 | /blog/knet-payment-gateway-integration-kuwait | yes | same |
| 6 | /blog/knet-payment-gateway-integration-kuwait | yes | same |
| 7 | — | no | same |
| 8 | /blog/odoo-vs-sap-business-one-vs-business-central-gcc | yes | same |
| 9 | — | no | same |
| 10 | /blog/how-long-does-an-erp-implementation-take | yes | same |
| 11 | — | no | same |
| 12 | — | no | same |
| 13 | /blog/saas-vs-custom-software-cost-ai-era | yes | same |
| 14 | — | no | same |
| 15 | — | no | same |
| 16 | /odoo-partner-kuwait (English page, not the target /ar/software-company-kuwait) | yes | cited and named gained |
| 17 | /ar/odoo-partner-kuwait | no | named lost |
| 18 | /ar/blog/odoo-implementation-cost-kuwait-gcc | yes | same |
| 19 | — | no | same |
| 20 | /blog/erp-integrations-kuwait-knet-banks-ecommerce, /blog/knet-payment-gateway-integration-kuwait | yes | same (second page added) |

**Change vs baseline:** cited 11 → 12 (gained 16, lost none); named 8 → 10 (gained 1, 3, 16; lost 17). The eight uncited questions (4, 7, 9, 11, 12, 14, 15, 19) were uncited in both runs, so those are the stable gaps.

**Actions (November 2026)**

Every target page exists and opens with a direct answer in its summary, so nothing was added to `competitor-gap-plan.md`. The reasons below are working guesses: the script records whether MFY is cited, not which competitors are.

1. **#14 HRIS over budget** → /blog/why-hr-payroll-implementations-go-over-budget. This is the site's strongest AI page (221 AI-feature impressions, position 1.9 for the exact query in web search) yet AI Mode with `gl=kw` did not cite it in either run. Not a content gap; check the Countries tab of the generative AI report to see where the impressions come from before changing the page.
2. **#9 and #11 ERP over budget / recovery** → /blog/why-erp-projects-go-over-budget and /blog/erp-project-over-budget-how-to-recover. #9 was published 16 Sep 2026 and has no `updated` date; refresh it with dated figures and link the two posts to each other and to /blog/how-to-plan-an-erp-budget ("erp budget" and "budget erp" already get 57 web impressions).
3. **#16 Arabic software company** → /ar/software-company-kuwait. AI Mode cited the English Odoo partner page instead of the Arabic landing page, so the Arabic page is weak for this query. Add a direct Arabic answer in the first lines (who MFY is, what it builds, where in Kuwait) and Arabic FAQs.
4. **#4 software development company in Kuwait** → /software-company-kuwait. Uncited in both runs. This kind of answer is usually built from directory and listing sources, so finishing the business listings (marketing/directory-assets) probably matters more than editing the page.
5. **#7 Qayd XBRL and #15 AI in ERP** → #7 was published 23 Nov and already has 55 AI-feature impressions (EN + AR); leave it and recheck in the next run. #15 was published 20 Sep 2026 with no update; refresh it with late-2026 facts.

## Search Console generative AI report (Google AI Overviews / AI Mode)

Report: https://search.google.com/search-console/performance/search-analytics/ai?resource_id=sc-domain%3Amfyinnova.tech&num_of_months=3

| Period | Report | Clicks | Impressions | CTR | Avg position |
|---|---|---|---|---|---|
| 1–28 Nov 2026 | All web search (Performance > Search results), not AI only | 14 | 1,840 | 0.8% | 16.1 |
| 1–28 Nov 2026 | Generative AI features (read 30 Nov 2026) | not shown | 518 | not shown | not shown |

**Correction (30 Nov 2026):** the 14 clicks / 1,840 impressions / 0.8% / 16.1 figures first recorded here are the totals of the normal web search Performance report for 1–28 Nov, not of the generative AI report. The generative AI report (beta) shows impressions only, with Pages, Countries, Devices and Days tabs; it has no clicks, CTR, position or Queries tab. Its data starts on 1 Nov 2026, so the 3-month range shows 1–28 Nov. The AI row is the one to compare month to month.

Top AI-feature pages (1–28 Nov 2026, impressions): /blog/why-hr-payroll-implementations-go-over-budget 221, /blog/how-long-does-an-erp-implementation-take 82, /blog/knet-payment-gateway-integration-kuwait 30, /ar/blog/kuwait-qayd-xbrl-financial-statements-2027 29, homepage 27, /blog/kuwait-qayd-xbrl-financial-statements-2027 26.

Top web search queries (1–28 Nov 2026, all web search, not AI only; all 0 clicks): "why do hris implementations go over budget" (169 impr., pos 1.9), "realistic erp implementation timeline based on company size" (36, pos 1.5), "erp budget" (33), "how long does erp implementation take" (28), "our erp implementation went over budget, what went wrong" (26, pos 6.8), "odoo partner kuwait" (25, pos 10.1), "شركة برمجة" (21, pos 8.4), "qayd kuwait" (8, pos 5.9 within a week of publishing).
