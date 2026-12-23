---
title: "Kuwait Qayd XBRL Filing From 1 January 2027: What Companies Must Do Now"
seoTitle: "Kuwait Qayd XBRL Filing 2027: What Companies Must Do"
description: "Qayd makes XBRL filing of financial statements mandatory in Kuwait from 1 January 2027. Who it covers, what changes, and a readiness checklist for your ERP."
summary: "Qayd is the Ministry of Commerce and Industry's system for filing financial statements electronically in XBRL. Filing is optional during 2026 and becomes mandatory for all legal entities from 1 January 2027, starting with private (W.L.L.) companies, single-person companies, simple partnerships and joint-stock companies. XBRL turns each line of your statements into tagged data, so your chart of accounts must map cleanly to the taxonomy. To get ready: clean and map your chart of accounts, agree with your auditor who produces and validates the XBRL file, test a filing in 2026 while it is still optional, and make sure your accounting system can produce the figures without manual spreadsheets."
date: "2026-11-23"
author: "Maryam Mehboob"
category: "Finance & accounting"
tags: ["Qayd", "XBRL", "Kuwait", "financial statements", "IFRS", "Ministry of Commerce and Industry", "Odoo accounting", "compliance"]
faqs:
  - q: "When does Qayd XBRL filing become mandatory in Kuwait?"
    a: "From 1 January 2027. The Ministry of Commerce and Industry said electronic filing is optional throughout 2026 while the old submission method stays available, and becomes mandatory for all legal entities from 1 January 2027."
  - q: "Which companies must file through Qayd?"
    a: "All legal entities, according to the Ministry. The first group named by the Cabinet is private companies (W.L.L.), single-person companies, simple partnerships and joint-stock companies. Listed companies also file XBRL disclosures with the Capital Markets Authority through Ifsah 2, which is a separate system."
  - q: "What is XBRL in simple terms?"
    a: "XBRL is a global standard that turns a financial statement into structured data. Instead of a PDF, each figure, such as revenue or trade receivables, is tagged with a standard label, so the regulator's system can read, check and compare it automatically."
  - q: "Does Odoo support Qayd XBRL filing?"
    a: "Odoo's Kuwait fiscal localization gives you a chart of accounts and financial reports, but Odoo's documentation does not list a Qayd XBRL export. The XBRL file is produced either through a dedicated module or by mapping a clean trial balance into the XBRL tool your auditor uses. Either way, a well-structured chart of accounts in Odoo is what makes the mapping fast."
  - q: "Do we still need an auditor if we file through Qayd?"
    a: "Qayd changes the format of the filing, not who has to audit it. The Ministry launched Qayd with the Kuwaiti Association of Accountants and Auditors and is preparing audit firms for 2027 too. Agree early with your auditor who prepares, tags and validates the XBRL file."
  - q: "What if our accounts are in Excel, Tally or QuickBooks?"
    a: "You can still file, but the mapping work is harder each year because the figures are often adjusted by hand outside the system. If you are moving to an ERP anyway, set up the chart of accounts with Qayd mapping in mind so next year's filing comes straight from the system."
---

Kuwait is moving financial statement filing from documents to data. Through the **Qayd** system, the Ministry of Commerce and Industry (MOCI) will require companies to file their financial statements in **XBRL** from 1 January 2027. With about five weeks left before filing becomes mandatory, this guide explains what Qayd is, who it covers, what it changes inside your accounting system, and a practical checklist you can start today.

## What is Qayd?

**Qayd is MOCI's national system for filing financial statements electronically using the XBRL standard.** The Cabinet reviewed it in January 2026, and the Ministry launched its first, enabling phase in April 2026 together with the Kuwaiti Association of Accountants and Auditors ([Kuwait Times, January 2026](https://kuwaittimes.com/article/38498/kuwait/other-news/kuwait-to-advance-financial-reporting-with-new-system/); [Kuwait Times/KUNA, April 2026](https://kuwaittimes.com/article/42392/kuwait/other-news/kuwait-launches-first-phase-of-qayd-digital-financial-filing-system/)).

The Ministry's stated goals are faster review and approval of financial statements, one standard for disclosure, better data quality and a national financial database for economic analysis.

## The Qayd timeline

| Date | What happens | Source |
|---|---|---|
| 1 January 2026 | Voluntary phase begins for all types of legal entities | MOCI via KUNA |
| January 2026 | Cabinet reviews Qayd; first group named: W.L.L., single-person companies, simple partnerships, joint-stock companies | Cabinet via KUNA |
| April 2026 | First (enabling) phase launched; electronic filing optional through 2026, old method still available | MOCI via KUNA |
| **1 January 2027** | **Electronic filing becomes mandatory for all legal entities** | MOCI via KUNA |

**If your financial year ends on 31 December 2026, the statements you file in 2027 fall under the mandatory phase.** That makes your 2026 year-end close the first one that has to map cleanly to XBRL.

## What is XBRL, in plain terms?

**XBRL (eXtensible Business Reporting Language) turns a financial statement into tagged data.** In a PDF, "Trade receivables: 245.750" is just text. In XBRL, that number carries a standard label, a period, a currency and a unit, so the regulator's system can read it, run validation checks and compare it with other companies automatically.

Kuwait reports under IFRS ([IFRS Foundation](https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/kuwait/)), and XBRL taxonomies for IFRS reporting are built on the IFRS taxonomy. In practice, this means every account in your chart of accounts has to roll up to a recognised line in the statements.

## Who has to file through Qayd?

**All legal entities, according to the Ministry.** The first group named is:

- Private companies (W.L.L.)
- Single-person companies
- Simple partnerships
- Joint-stock companies (K.S.C.)

Separately, MOCI is moving to require every entity, including sole proprietorships and partnerships that have not filed consistently, to submit annual financial statements, with legal action proposed for entities that fail to file for three consecutive years ([Times Kuwait](https://timeskuwait.com/new-rule-to-require-all-legal-entities-to-file-financial-statements-by-2027/)). Treat that part as proposed until the final regulation is published.

### Qayd vs Ifsah 2

**Listed companies already file XBRL disclosures with the Capital Markets Authority through Ifsah 2** ([XBRL International](https://www.xbrl.org/news/kuwait-introduces-qayd-for-digital-xbrl-filings/)). Qayd is MOCI's system for company financial statements. If you are listed, ask your auditor whether you need both and how the two filings will line up.

## What Qayd changes inside your accounting system

**Qayd does not change your accounting standards, but it exposes every weakness in how your books are structured.** These are the most common problems when statements are prepared from an accounting system:

| Problem | Why it hurts under XBRL | Fix |
|---|---|---|
| Catch-all accounts ("Other expenses", "Suspense", "Misc") | Tagged figures need a clear meaning; large "other" balances get questioned | Split into specific accounts before year-end |
| Accounts that mix current and non-current items | IFRS statements separate them; mapping becomes manual | Separate accounts for current and non-current portions |
| Related-party balances hidden in general receivables or payables | IFRS needs them disclosed separately | Dedicated related-party accounts or partner tags |
| Year-end adjustments made in Excel, outside the system | The XBRL figures and the ledger no longer match | Post every adjustment as a journal entry in the system |
| Rounding and currency precision | The Kuwaiti dinar has three decimals; rounding differences break validation | Set three-decimal KWD precision and rounding rules |
| End-of-service indemnity calculated off-system | A material liability with no audit trail | Accrue it monthly in payroll and post to the ledger |
| Different charts of accounts across group companies | Each entity maps differently every year | One group chart with consistent mapping |

## Who does what: company, auditor and ERP partner

**Most delays come from no one owning the XBRL file.** Agree the split early:

| Task | Usually owned by |
|---|---|
| Clean chart of accounts and year-end close | Your finance team, with your ERP partner |
| Mapping accounts to the XBRL taxonomy | Your finance team and auditor, supported by the ERP partner |
| Audit of the financial statements | Your external auditor |
| Producing and tagging the XBRL file | Agree this with your auditor: the auditor's tool, an ERP module or a specialist |
| Validation and submission in Qayd | The party agreed above, with your sign-off |

## Does Odoo support Qayd?

**Odoo is a good base for Qayd because its chart of accounts and financial reports are configurable, but the XBRL file is a separate step.** Odoo lists Kuwait among its [fiscal localizations](https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations.html), which gives you a starting chart of accounts and reports. Odoo's documentation does not list a Qayd XBRL export, so you have two routes:

1. **A dedicated XBRL module** that maps Odoo accounts to the taxonomy and exports the file.
2. **A clean, mapped trial balance** exported from Odoo into the XBRL tool your auditor uses.

Either way, the work that saves the most time sits inside Odoo: account groups that match the IFRS statement lines, a tag or mapping per account, three-decimal KWD, and no off-system adjustments. Our guide to [Odoo accounting in Kuwait](/blog/odoo-accounting-kuwait) covers that setup, and an [Odoo partner in Kuwait](/odoo-partner-kuwait) can do the mapping with your finance team before the filing deadline. The same applies to SAP Business One, Business Central and other ERPs.

## Not on an ERP? Excel, Tally and QuickBooks

**You can still file through Qayd from spreadsheets or a small accounting package, but you redo the mapping by hand every year.** The risk is that the XBRL figures drift from the ledger because adjustments live in Excel. If you are planning an ERP move anyway, design the chart of accounts with Qayd mapping from day one; our [ERP budget guide](/blog/how-to-plan-an-erp-budget) and [Odoo implementation cost guide](/blog/odoo-implementation-cost-kuwait-gcc) explain how to scope it.

## Qayd readiness checklist

**Five weeks before the mandatory date, focus on the steps that affect your 2026 year-end close:**

1. **Confirm your entity type and filing route** with your auditor: Qayd, Ifsah 2 or both.
2. **Review your chart of accounts** for catch-all, mixed and related-party accounts, and fix them before 31 December.
3. **Map each account to an IFRS statement line** and keep the mapping as a document or inside the ERP.
4. **Move year-end adjustments into the system** as journal entries, including depreciation, provisions and end-of-service.
5. **Check KWD precision** at three decimals and that rounding is consistent.
6. **Agree who produces and validates the XBRL file**, and what it costs, before the audit starts.
7. **Run a test filing** while filing is still optional, using your 2025 statements or a draft of 2026.
8. **Plan group consolidation** if you have several entities, so each one maps the same way.

This is general information, not legal or accounting advice. Confirm the requirements for your entity with your auditor and MOCI's official announcements.

## How MFY Innovatech helps

MFY Innovatech is an official Odoo partner with its own finance team. For Qayd, we review your chart of accounts, restructure it so it maps cleanly to IFRS statement lines, set up three-decimal KWD, payroll accruals and related-party accounts in Odoo, and work with your auditor on the export route that fits your system. If you are not on Odoo, we can do the same review on your current system or plan a move.

See our [finance and accounting services](/services/finance-operations) and [Odoo partner in Kuwait](/odoo-partner-kuwait) page, or [send us your requirements](/contact) and message us on WhatsApp at +965 5566 3826. This service is for companies preparing their Qayd filing; we do not take job applications through these channels.

### Sources

- Kuwait Times / KUNA: [Kuwait launches first phase of 'Qayd' digital financial filing system](https://kuwaittimes.com/article/42392/kuwait/other-news/kuwait-launches-first-phase-of-qayd-digital-financial-filing-system/), 15 April 2026
- Kuwait Times / KUNA: [Kuwait to advance financial reporting with new system](https://kuwaittimes.com/article/38498/kuwait/other-news/kuwait-to-advance-financial-reporting-with-new-system/), 14 January 2026
- XBRL International: [Kuwait introduces Qayd for digital XBRL filings](https://www.xbrl.org/news/kuwait-introduces-qayd-for-digital-xbrl-filings/)
- Times Kuwait: [New rule to require all legal entities to file financial statements by 2027](https://timeskuwait.com/new-rule-to-require-all-legal-entities-to-file-financial-statements-by-2027/)
- IFRS Foundation: [Use of IFRS Standards in Kuwait](https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/kuwait/)
- Odoo: [fiscal localizations](https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations.html)

Facts were checked on 23 November 2026.
