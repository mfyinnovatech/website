---
title: "UAE E-Invoicing in Odoo: Deadlines, ASPs and What to Set Up Before 2027"
seoTitle: "UAE E-Invoicing in Odoo: Deadlines and Setup (2027)"
description: "UAE e-invoicing starts 1 January 2027 for AED 50m+ businesses and 1 July 2027 for others. What Odoo covers, why you need an ASP, penalties and a setup plan."
summary: "UAE e-invoicing is mandatory from 1 January 2027 for businesses with revenue of AED 50 million or more, from 1 July 2027 for other in-scope businesses, and from 1 October 2027 for government entities. Invoices are exchanged in the PINT AE format through Accredited Service Providers (ASPs) on a Peppol-based five-corner model, with tax data reported to the FTA. Odoo's UAE localization covers VAT and corporate tax reporting, but its documentation lists no e-invoicing module, so Odoo users connect through an ASP's connector or a module. Clean master data, appoint an ASP and test before go-live; penalties start at AED 5,000 a month."
date: "2026-12-21"
author: "Maryam Mehboob"
category: "Odoo ERP"
tags: ["UAE e-invoicing", "Odoo", "PINT AE", "Peppol", "ASP", "FTA", "VAT", "UAE"]
faqs:
  - q: "When does UAE e-invoicing become mandatory?"
    a: "From 1 January 2027 for businesses with annual revenue of AED 50 million or more, from 1 July 2027 for other in-scope businesses, and from 1 October 2027 for government entities. Smaller businesses and government entities must appoint an Accredited Service Provider by 31 March 2027."
  - q: "What is an Accredited Service Provider (ASP)?"
    a: "A company accredited by the UAE Ministry of Finance to validate, send and receive e-invoices and report tax data to the FTA. Every business in scope must appoint one; the Ministry publishes the list of accredited providers."
  - q: "Does Odoo support UAE e-invoicing out of the box?"
    a: "Odoo's UAE localization covers the chart of accounts, VAT, the VAT return and corporate tax reporting. Odoo's UAE documentation lists no e-invoicing module, so invoices reach the network through an ASP connector or a third-party module. Check the current position for your Odoo version before you choose."
  - q: "What are the penalties for not complying?"
    a: "Under Cabinet Decision No. 173 of 2026, failing to implement the system or appoint an ASP costs AED 5,000, then AED 5,000 for each further month, up to AED 50,000 in any 12 consecutive months. Not issuing or transmitting an e-invoice or credit note costs AED 100 each, up to AED 5,000 a month."
  - q: "Are invoices inside a VAT group included?"
    a: "Ministerial Decision No. 197 of 2026 excludes transactions between members of the same VAT group for 24 months from 1 January 2027, according to published summaries. Confirm with your adviser how this applies to your group."
  - q: "Does this affect Kuwait or Saudi companies?"
    a: "Only for their UAE entities. A Kuwait group with a UAE subsidiary needs UAE e-invoicing for that company. Saudi Arabia has its own ZATCA system with different rules."
---

The UAE is replacing PDF invoices with structured e-invoices sent through accredited providers. **Large businesses go live on 1 January 2027**, and everyone else in scope follows in July. If you run Odoo, the most important thing to know is what Odoo does and does not do here, because that decides your plan.

## When does UAE e-invoicing start?

**1 January 2027 for revenue of AED 50 million or more; 1 July 2027 for other businesses; 1 October 2027 for government entities.**

| Group | Appoint an ASP by | Go live |
|---|---|---|
| Annual revenue AED 50 million or more | 30 October 2026 (passed) | **1 January 2027** |
| Other businesses in scope | 31 March 2027 | 1 July 2027 |
| Government entities | 31 March 2027 | 1 October 2027 |
| Voluntary adopters | Any time | From 1 July 2026 |

The rules are set by Ministerial Decision No. 244 of 2025, amended by Ministerial Resolution No. 66 of 2026, which moved the large-business ASP deadline from 31 July to 30 October 2026. Both are listed on the [Ministry of Finance e-invoicing page](https://mof.gov.ae/einvoicing/); the dates above are as summarised by [UECN](https://uecn.org/uae-updates-e-invoicing-penalties-under-cabinet-decision-no-173-of-2026/) and [Boru Consulting](https://www.boruconsulting.com/blog/the-uae-einvoicing-30-october-2026-asp-deadline-what-phase-1-entities-must-do). Earlier versions of the Ministry's guidelines still show the old 31 July date.

**If you are a large business and have not appointed an ASP, the deadline has passed. Act now.**

## How does UAE e-invoicing work?

**A five-corner model on Peppol: your ASP sends the invoice to the buyer's ASP and reports tax data to the FTA.**

| Corner | Who | Role |
|---|---|---|
| 1 | Supplier | Creates the invoice in its system (for example Odoo) |
| 2 | Supplier's ASP | Validates it in PINT AE format and sends it |
| 3 | Buyer's ASP | Receives it and passes it on |
| 4 | Buyer | Receives the structured invoice |
| 5 | FTA | Receives tax data from the ASPs |

Both the seller and the buyer need an ASP. PINT AE is the UAE version of the Peppol invoice format, and the Ministry publishes the [mandatory fields](https://mof.gov.ae/einvoicing/).

## What does Odoo cover, and what does it not?

**Odoo prepares the invoice and the VAT data; an ASP carries it to the network.**

| Need | In Odoo's UAE localization? |
|---|---|
| Chart of accounts, VAT taxes, fiscal positions | Yes |
| VAT return and corporate tax report | Yes (Accounting Reports module) |
| Point of Sale receipts | Yes (UAE POS module) |
| PINT AE invoice file and sending to an ASP | Not listed in Odoo's UAE documentation |
| Receiving e-invoices from suppliers | Through your ASP |

That table comes from Odoo's [UAE localization documentation](https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/united_arab_emirates.html) (version 19) and the [Odoo 20 release notes](https://www.odoo.com/odoo-20-release-notes), which add a new IFRS chart of accounts and an FTA VAT audit file for the UAE but no e-invoicing connection. So, in practice, Odoo users choose one of two routes:

1. **The ASP's own connector for Odoo**, maintained by the provider.
2. **A third-party Odoo module** that produces PINT AE files and sends them to your chosen ASP.

Either way, check that the connector supports your Odoo version and hosting. Odoo Online does not accept custom or Apps Store modules, so a module-based route needs Odoo.sh or your own server. Our [customization guide](/blog/odoo-customization-cost) explains why.

## How to choose an ASP

**Pick the provider by how well it fits your invoicing, not only by price.** Ask each one:

1. Is it on the Ministry's [accredited list](https://mof.gov.ae/einvoicing/), and with full accreditation?
2. Does it have a maintained connector for **your Odoo version**, and who supports it?
3. How are rejections shown, in Odoo or only in its portal?
4. Can it **receive** supplier invoices into Odoo as well as send?
5. What does it charge: per invoice, per month, set-up?
6. Where is the data stored, and how long?
7. What happens if you change ASP later?

## What penalties apply?

**Cabinet Decision No. 173 of 2026 sets the fines, and replaced the earlier Decision No. 106 of 2025.**

| Violation | Penalty |
|---|---|
| Not implementing the system or not appointing an ASP | AED 5,000, then AED 5,000 a month, up to AED 50,000 in 12 months |
| Not issuing or transmitting an e-invoice | AED 100 per invoice, up to AED 5,000 a month |
| Not issuing or transmitting an e-credit note | AED 100 per credit note, up to AED 5,000 a month |
| Not telling the ASP about changes to FTA-registered data | AED 250 a day, up to AED 5,000 a month |

Source: [Finline](https://finline.ae/en/articles/uae-e-invoicing-penalties) and [UECN](https://uecn.org/uae-updates-e-invoicing-penalties-under-cabinet-decision-no-173-of-2026/) summaries of the decision, which the Ministry announced on 30 October 2026.

## Exceptions worth checking

- **VAT groups:** Ministerial Decision No. 197 of 2026 excludes transactions between members of the same VAT group for 24 months from 1 January 2027, according to [Boru Consulting's summary](https://www.boruconsulting.com/blog/the-uae-einvoicing-30-october-2026-asp-deadline-what-phase-1-entities-must-do).
- **Sales to consumers:** the first phases focus on business and government invoices. Check with your adviser how your retail sales are treated.

## Step 1: Clean the data in Odoo

**Most failed e-invoices are missing or wrong data, not software errors.**

| Record | Check |
|---|---|
| Company | Legal name, TRN, address and emirate as registered with the FTA |
| Customers | TRN for VAT-registered buyers, full address, correct country |
| Products and services | Clear names, units of measure, correct VAT tax |
| Taxes | Standard, zero-rated, exempt and reverse charge set correctly |
| Credit notes | Linked to the original invoice |
| Currency | AED or the agreed currency with exchange rates |

Odoo 20 adds **multiple partner identifiers** per contact, which helps when customers have several registrations ([release notes](https://www.odoo.com/odoo-20-release-notes)).

## Step 2: Connect, test and go live

| Week | Task |
|---|---|
| 1 | Appoint the ASP and confirm the Odoo connector or module |
| 2 | Clean company, customer, product and tax data |
| 3 | Install and configure the connector on a test copy |
| 4 | Send test invoices and credit notes of every type; fix rejections |
| 5 | Test receiving supplier invoices into Odoo |
| 6 | Train staff; go live and watch the first invoices daily |

For large businesses going live on 1 January 2027, this plan is already compressed into days. Focus on your highest-volume invoice types first.

## Kuwait and GCC groups with a UAE company

**Only the UAE entity needs UAE e-invoicing.** In a multi-company Odoo database, the UAE company uses the UAE localization and its ASP connection, a Kuwait company keeps three-decimal dinars and no VAT, and a Saudi company uses ZATCA, which works differently. See our [ZATCA guide](/blog/odoo-zatca-phase-2-integration) and [Odoo accounting in Kuwait](/blog/odoo-accounting-kuwait).

## UAE e-invoicing checklist

1. Your phase and dates confirmed.
2. ASP appointed and on the Ministry's list.
3. Connector supports your Odoo version and hosting.
4. Company and customer TRNs and addresses complete.
5. Taxes mapped for standard, zero-rated, exempt and reverse charge.
6. Every invoice and credit note type tested.
7. Supplier e-invoices received into Odoo.
8. Process for changes to FTA-registered data.
9. Staff know how to fix a rejection.
10. Odoo version under support.

This is general information, not tax or legal advice. Confirm your obligations with the Ministry of Finance, the FTA and your adviser.

## How MFY Innovatech helps

MFY Innovatech is an official Odoo partner working with companies in the UAE, Kuwait, Saudi Arabia, Qatar and Bahrain. We clean your Odoo data, help you compare ASP connectors for your version and hosting, set up and test every invoice type, and stay for the first live weeks. See [ERP services](/services/erp-implementation) and our [Odoo partner page](/odoo-partner-kuwait), or [send us your setup](/contact), or message us on WhatsApp at +965 5566 3826.

### Sources

- UAE Ministry of Finance: [e-invoicing](https://mof.gov.ae/einvoicing/) (decisions, accredited providers, mandatory fields)
- Odoo: [UAE localization](https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/united_arab_emirates.html), [Odoo 20 release notes](https://www.odoo.com/odoo-20-release-notes)
- UECN: [Cabinet Decision No. 173 of 2026](https://uecn.org/uae-updates-e-invoicing-penalties-under-cabinet-decision-no-173-of-2026/)
- Finline: [UAE e-invoicing penalties](https://finline.ae/en/articles/uae-e-invoicing-penalties)
- Boru Consulting: [30 October 2026 ASP deadline](https://www.boruconsulting.com/blog/the-uae-einvoicing-30-october-2026-asp-deadline-what-phase-1-entities-must-do)

Facts checked on 21 December 2026.
