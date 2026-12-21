---
title: "Odoo ZATCA Phase 2 Integration: Wave 25 Setup Guide for Saudi Companies (2027)"
seoTitle: "Odoo ZATCA Phase 2 Integration: Wave 25 Guide"
description: "How to connect Odoo to ZATCA Phase 2 before the Wave 25 deadline of 1 February 2027: who is in scope, onboarding steps, error codes and a readiness checklist."
summary: "Odoo's Saudi localization connects directly to ZATCA's Fatoora platform for Phase 2: B2B tax invoices are cleared before they reach the customer and B2C simplified invoices are reported. Wave 25 covers taxpayers whose VAT-taxable revenue exceeded SAR 187,500 in any year from 2022 to 2025, with integration due by 1 February 2027. Setup means complete company and customer data, onboarding each sales journal with an OTP from the Fatoora portal, and testing in simulation before switching to production, which cannot be undone."
date: "2026-12-21"
author: "Maryam Mehboob"
category: "Odoo ERP"
tags: ["Odoo", "ZATCA", "Phase 2", "e-invoicing", "Fatoora", "Saudi Arabia", "Wave 25"]
faqs:
  - q: "Does Odoo support ZATCA Phase 2?"
    a: "Yes. Odoo's Saudi localization includes a ZATCA e-invoicing module that clears B2B tax invoices and reports B2C simplified invoices to the Fatoora platform, and a separate module for Point of Sale receipts."
  - q: "Who is in ZATCA Wave 25?"
    a: "Taxpayers whose VAT-taxable revenue exceeded SAR 187,500 in any of 2022, 2023, 2024 or 2025. ZATCA's announcement sets 1 February 2027 for integration with Fatoora. ZATCA notifies targeted taxpayers, so check your notice and the Fatoora portal."
  - q: "Which Odoo version do we need for ZATCA?"
    a: "Use a version still under Odoo's standard support: 18, 19 or 20 at the time of writing. Odoo 20 adds ZATCA checks in the send wizard, batch processing and explicit invoice and transaction types."
  - q: "Can we test ZATCA in Odoo before going live?"
    a: "Yes. Odoo supports ZATCA's sandbox and a simulation (pre-production) environment on a duplicated database. Simulation invoices are not legally valid. Once a production invoice is submitted, the database cannot go back to sandbox or simulation."
  - q: "What does a 202 response from ZATCA mean?"
    a: "The invoice was accepted with warnings. It is valid, but Odoo's documentation warns that warnings may become rejections later and frequent warnings can lead to ZATCA follow-up, so fix the cause."
  - q: "Do Point of Sale receipts need ZATCA integration?"
    a: "Yes, simplified invoices from Point of Sale are reported too. Odoo provides a separate module for Point of Sale e-invoicing, which must be installed and tested with your tills."
---

Saudi Arabia's e-invoicing has reached smaller businesses. Wave 25 brings in companies that crossed **SAR 187,500** in taxable revenue in any year from 2022 to 2025, and they must be integrated with ZATCA's Fatoora platform by **1 February 2027**. If you run Odoo, most of the work is already built in. What goes wrong is the data, the onboarding and the last week before the deadline.

This guide follows Odoo's own Saudi documentation, and adds the checks that decide whether your first live invoice is accepted.

## Does Odoo support ZATCA Phase 2?

**Yes: Odoo connects directly to Fatoora, clearing B2B invoices and reporting B2C invoices.** The modules in Odoo's [Saudi localization](https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html):

| Module | What it does |
|---|---|
| Saudi Arabia - Accounting (l10n_sa) | Chart of accounts, 15% VAT, Phase 1 QR code |
| Saudi Arabia - E-invoicing (l10n_sa_edi) | ZATCA Phase 2 API integration |
| Saudi Arabia - E-invoicing (Simplified) (l10n_sa_edi_pos) | E-invoicing from Point of Sale |
| Saudi Arabia - Point of Sale (l10n_sa_pos) | Compliance fields on POS invoices |
| Saudi Arabia - Accounting Reports | VAT and withholding returns |
| Saudi Arabia - Withholding Tax | 5%, 15% and 20% withholding on payments |

## Who must integrate, and by when?

**Wave 25: VAT-taxable revenue above SAR 187,500 in any year from 2022 to 2025, integrated by 1 February 2027.**

| | Wave 24 | Wave 25 |
|---|---|---|
| Revenue threshold | SAR 375,000 | SAR 187,500 |
| Years measured | 2022 to 2024 | 2022 to 2025 |
| Integration deadline | 30 June 2026 | 1 February 2027 |

Sources: [ZATCA's Wave 25 announcement](https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx) and [VATupdate](https://www.vatupdate.com/2026/08/11/zatca-announces-wave-25-of-e-invoicing-threshold-halved-to-sar-187500-integration-deadline-1-february-2027/). ZATCA notifies the taxpayers it targets, so your notice and the Fatoora portal decide your date. As of mid-December 2026, trackers reported [no Wave 26](https://www.chathams.ae/saudi-zatca-e-invoicing-integration-waves/) yet.

Some reports quote penalties of SAR 5,000 to SAR 50,000 for missing earlier waves; we have not confirmed the amounts on ZATCA's own site, so check with your tax adviser.

## How clearance and reporting work in Odoo

**B2B tax invoices are cleared by ZATCA before the customer gets them; B2C simplified invoices carry a QR code and are reported.** In Odoo, an invoice with a related business contact goes to the clearance API, and a simplified invoice goes to reporting. Odoo 20 lets you set the invoice type (tax or simplified) and transaction type (export, summary or nominal) directly on the invoice, which makes the routing explicit ([Odoo 20 release notes](https://www.odoo.com/odoo-20-release-notes)).

## Step 1: Fix the data before you onboard

**Most rejections are data problems, not software problems.** Odoo requires these fields on the company, and the same on Saudi business contacts:

| Field | Common mistake |
|---|---|
| Company name, at most 63 characters | Long legal names copied from the CR |
| Full address, including district, building number and plot ID | Missing building number |
| Identification scheme and number | Wrong scheme for a branch |
| VAT number | Branch with its own number instead of the parent's |
| Commercial registration and licence numbers | Expired or mistyped |
| Currency SAR | Company created in another currency |

For **branches**, Odoo's guide says to enter the parent's VAT number and put the branch CR in the identification scheme. Decide early whether branches share one sales journal or each gets its own; each journal is onboarded separately.

Odoo 20 also adds multiple partner identifiers such as national ID, Iqama or GCC ID, and uses the identification scheme to tell companies from individuals.

## Step 2: Arabic invoices

**Saudi tax and simplified invoices must be in Arabic; they may also be in English.** Turn on the Gulf Cooperation Council format in Accounting settings for invoices, and in Point of Sale settings for receipts, then print one of each with a long Arabic customer name. See [Odoo in Arabic](/blog/odoo-arabic) for Arabic product names and fonts.

## Step 3: Test in sandbox, then simulation

**Odoo supports three modes, and production is a one-way door.**

| Mode | Purpose | OTP from | Legally valid? |
|---|---|---|---|
| Sandbox | Generic test environment | Pre-filled by Odoo | No |
| Simulation (pre-production) | Your company's own test, on a duplicated database | Fatoora simulation portal | No |
| Production | Live invoices | Fatoora production portal | Yes |

In each mode, the steps are: set the ZATCA API mode in Accounting settings, open the sales journal, click **Onboard** in the ZATCA tab, enter the 6-digit OTP, then confirm test invoices and check the response. OTPs expire after **60 minutes**, so generate them only when you are ready.

**Once a production invoice is submitted, the database cannot be switched back to sandbox or simulation.** Never test in your live database.

## Step 4: Read ZATCA's responses

**Odoo shows ZATCA's answer in the invoice chatter, coloured green, yellow or red.**

| Code | Meaning | What to do |
|---|---|---|
| 200 | Accepted | Nothing |
| 202 | Accepted with warnings | Fix the cause; warnings may become rejections |
| 303 | Clearance switched off | Use the reporting flow |
| 400 | Rejected | Read the rule code, correct, click Retry |
| 401 | Unauthorized | Check the certificate and secret |
| 413 | Too large | Reduce the invoice size and resend |
| 429, 500, 503, 504 | Not received | Resend |

A rejected invoice stays rejected and is **not legally valid**. If an outage stops you issuing e-invoices, Odoo's documentation points to ZATCA's guidelines on notifying ZATCA.

## Step 5: Credit notes, discounts and special cases

- **Credit and debit notes** need one of ZATCA's approved reasons, chosen in Odoo when you create the note.
- **Global discounts** need the 15% tax on the discount line, according to Odoo's guide.
- **Down payments and retention** follow ZATCA's own guidance; Odoo 20 treats a negative sales tax as retention.
- **Continuous supplies** can use Odoo 20's supply end date for simplified nominal invoices.

## Which Odoo version should you be on?

**One under standard support.** Odoo 17's [standard support ended in September 2026](https://www.odoo.com/documentation/19.0/administration/standard_extended_support.html); Odoo 18 runs to September 2027 and 19 to September 2028. Odoo 20 adds ZATCA pre-checks in the send wizard, a ZATCA history tab, batch sending from list views, a line-level discount column on invoices and the Saudi Central Bank as an exchange-rate source. If you are on an old version, read our guide to [upgrading to Odoo 20](/blog/upgrade-to-odoo-20) before the deadline, not after.

## Six weeks to 1 February 2027: a plan

| Week | Task |
|---|---|
| 1 | Confirm your wave in the Fatoora portal; list journals, branches and POS tills |
| 2 | Clean company, branch and customer data; turn on Arabic invoices |
| 3 | Sandbox test of every invoice type you issue |
| 4 | Simulation on a duplicated database with real customers and products |
| 5 | Train staff on rejections and credit notes; fix warnings |
| 6 | Production onboarding of each journal and till; first live invoices watched |

## Kuwait and GCC groups with a Saudi branch

**Your Saudi entity needs its own ZATCA-compliant setup even if the group runs from Kuwait.** In a multi-company Odoo database, the Saudi company uses the Saudi localization, SAR and its own journals, while the Kuwait company keeps three-decimal dinars and no VAT. A UAE company in the same group follows the UAE system instead; see [UAE e-invoicing in Odoo](/blog/uae-e-invoicing-odoo). See also our [Odoo accounting in Kuwait](/blog/odoo-accounting-kuwait) guide.

## ZATCA readiness checklist

1. Wave and deadline confirmed in Fatoora.
2. Company name 63 characters or fewer.
3. Address with district, building and plot ID.
4. Branch VAT and CR set correctly.
5. Customer identifiers complete for B2B.
6. Arabic invoice and receipt layouts approved.
7. Every sales journal and POS onboarded.
8. Simulation tested with each invoice type, credit note and discount.
9. Staff know what 202 and 400 mean.
10. Supported Odoo version.

This is general information, not tax advice. Confirm your obligations with ZATCA and your adviser.

## How MFY Innovatech helps

MFY Innovatech is an official Odoo partner working with companies in Saudi Arabia, Kuwait and the Gulf. We clean the data, run sandbox and simulation tests with your real invoice types, onboard each journal and till, and stay with you for the first live invoices. See our [Odoo partner page](/odoo-partner-kuwait) and [ERP services](/services/erp-implementation), or [send us your setup](/contact), or message us on WhatsApp at +965 5566 3826.

### Sources

- ZATCA: [Wave 25 announcement](https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx)
- Odoo: [Saudi Arabia localization](https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html), [Odoo 20 release notes](https://www.odoo.com/odoo-20-release-notes), [supported versions](https://www.odoo.com/documentation/19.0/administration/standard_extended_support.html)
- VATupdate: [Wave 25 threshold and deadline](https://www.vatupdate.com/2026/08/11/zatca-announces-wave-25-of-e-invoicing-threshold-halved-to-sar-187500-integration-deadline-1-february-2027/)
- Chathams: [ZATCA waves status](https://www.chathams.ae/saudi-zatca-e-invoicing-integration-waves/)

Facts checked on 21 December 2026. ZATCA's website was under maintenance on that date, so the Wave 25 figures were confirmed from ZATCA's announcement as quoted by trackers.
