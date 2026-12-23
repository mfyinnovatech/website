---
title: "Odoo Accounting in Kuwait: KWD, Arabic Invoices, End of Service and Qayd Readiness"
seoTitle: "Odoo Accounting in Kuwait: Setup Guide (2026)"
description: "How to set up Odoo accounting in Kuwait: the Kuwait chart of accounts, three-decimal KWD, Arabic invoices, bank feeds, end of service and Qayd XBRL."
summary: "Odoo accounting works for Kuwait companies because it ships with a Kuwait package: a chart of accounts with Arabic names, six-digit codes and accounts for end-of-service, leave and air tickets, plus the Kuwaiti dinar rounded to 0.001 and Arabic as a second language on invoices. Odoo 19 has no Kuwait payroll package, while Odoo 20 adds one; neither includes a Qayd XBRL export, so that is planned separately. Choose the country correctly before the first entry, because Odoo does not let you change the accounting package after you post."
date: "2026-12-03"
updated: "2026-12-21"
author: "Maryam Mehboob"
category: "Finance & accounting"
tags: ["Odoo accounting", "Kuwait", "KWD", "Arabic invoices", "Qayd", "IFRS", "end of service"]
faqs:
  - q: "Does Odoo have a Kuwait accounting localization?"
    a: "Yes. Odoo publishes a package called Kuwait - Accounting (l10n_kw). It provides a Kuwait chart of accounts with English and Arabic names and loads the Gulf invoice format. It does not file government reports. Kuwait payroll is a separate package, added in Odoo 20."
  - q: "Does Odoo support three decimals for the Kuwaiti dinar?"
    a: "Yes. Odoo's standard currency data sets the Kuwaiti dinar to a rounding of 0.001, with fils as the subunit. Check product price precision too, because it is a separate setting."
  - q: "Can Odoo print invoices in Arabic and English?"
    a: "Yes. The Gulf Cooperation Council format adds Arabic as a second language to invoices, credit notes, debit notes and vendor bills."
  - q: "Does Odoo connect to Kuwaiti banks?"
    a: "It depends on the bank. Odoo uses third-party providers for bank feeds, so check your bank's availability first. If there is no feed, Odoo imports statements in CSV, Excel, CAMT.053 or QIF format."
  - q: "Is there VAT to configure in Kuwait?"
    a: "Kuwait had not introduced VAT when this article was checked, and reports say it is not in the 2026 to 2030 fiscal plan. Keep the tax setup simple, but do not delete the tax structure."
  - q: "Does Odoo file Qayd XBRL reports?"
    a: "Odoo's documentation does not list a Qayd export. Odoo produces the mapped trial balance and statements; the XBRL file comes from a dedicated module or the tool your auditor uses."
---

Generic Odoo guides skip what a Kuwait finance manager asks first: does the third decimal survive, do invoices print in Arabic, and will the trial balance be ready for the auditor? This guide answers those from Odoo's own source code and documentation, and says what Odoo does not do.

## Does Odoo accounting work for Kuwait companies?

**Yes, with a standard Kuwait package for the ledger, and extra work for payroll and Qayd.**

| Requirement | Standard in Odoo? | What you still do |
|---|---|---|
| Kuwait chart of accounts | Yes, 6-digit codes, English and Arabic names | Map it to your statements |
| Kuwaiti dinar, three decimals | Yes, rounding 0.001 | Check price precision and old data |
| Arabic on invoices | Yes, Gulf invoice format | Check the layout on your letterhead |
| Foreign currencies | Yes, with automatic rates and exchange entries | Choose the rate source |
| Bank feeds | Depends on the bank | Use file import if there is no feed |
| End-of-service accounts | Yes, provision and expense accounts | Calculate and post it monthly |
| Kuwait payroll rules | Odoo 20 only: base package for pay, social insurance, end-of-service and leave | Test it against your rules; on Odoo 19, configure or add a module |
| Qayd XBRL file | Not listed in the documentation | Module or auditor's tool |
| VAT | Not in force | Keep the structure ready |

## What is in Odoo's Kuwait chart of accounts?

**Odoo's Kuwait package already separates the balances Kuwait auditors ask for.** Examples from the [published chart](https://github.com/odoo/odoo/tree/19.0/addons/l10n_kw):

| Code | Account | Type |
|---|---|---|
| 200201 | Accrued salaries | Current liability |
| 200501 | Leave tickets provision | Non-current liability |
| 200502 | Leave days provision | Non-current liability |
| 200503 | End of service provision | Non-current liability |
| 500202 | End of service indemnity | Expense |
| 500301 | Basic salary | Expense |
| 500305 | Leave salary | Expense |

We did not find separate related-party accounts for receivables and payables in our search of the chart, so add them if your group trades between companies. Odoo advises renaming and recoding its standard accounts instead of deleting them, because some are used as defaults.

## Set the country before the first entry

**Odoo installs the accounting package from the company's country, and you can only change it while no journal entry has been posted.** That rule is in Odoo's [getting started guide](https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started.html). A demo database created in the wrong country should be thrown away, not repaired.

## Three-decimal KWD

**Odoo stores the dinar to the fils, but check prices, rounding and imports.** The currency is set to 0.001 in [Odoo's base data](https://github.com/odoo/odoo/blob/19.0/odoo/addons/base/data/res_currency_data.xml). Three things still go wrong in practice:

1. **Product price precision** is a separate setting; two decimals there will round unit prices.
2. **Spreadsheets** exported at two decimals lose fils before they reach Odoo.
3. **Payment files** from gateways and banks must also keep three decimals. See our [KNET guide](/blog/knet-payment-gateway-integration-kuwait).

## Arabic and bilingual invoices

**Turn on the Gulf Cooperation Council format and each document prints in the customer's language plus Arabic.** Odoo describes the setting in its [Oman guide](https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/oman.html), and the Kuwait package loads the same invoice module. Print a real invoice with a long Arabic customer name before go-live. Our guide to [Odoo in Arabic](/blog/odoo-arabic) covers Arabic product names, right-to-left screens and which documents stay in one language.

## Bank reconciliation

**Check your bank first; file import is the fallback.** Odoo relies on [providers such as Salt Edge](https://www.odoo.com/documentation/19.0/applications/finance/accounting/bank/bank_synchronization.html) for feeds. Where there is none, it [imports](https://www.odoo.com/documentation/19.0/applications/finance/accounting/bank/transactions.html) CSV, Excel, CAMT.053 and QIF files. Decide early how KNET settlements, net of fees, will be matched to invoices.

## End of service, leave and payroll

**Accrue them monthly, even if payroll stays outside Odoo at first.** The accounts exist in the chart. On Odoo 19 the calculation does not; [Odoo 20](/blog/upgrade-to-odoo-20) adds a Kuwait payroll package with social insurance, end-of-service provisions and leave, which you should test against your own rules; our [Odoo payroll guide for Kuwait](/blog/odoo-payroll-kuwait) covers indemnity, PIFSS and the bank file. A monthly journal from your payroll system is better than one large year-end adjustment. Our [HR and payroll article](/blog/why-hr-payroll-implementations-go-over-budget) explains where these projects overrun.

## Government contracts and the 5% retention

**If you sell to government bodies, set up a retention receivable.** [Deloitte](https://www.deloitte.com/middle-east/en/services/tax/perspectives/kuwait-key-updates-on-5percent-tax-retention-and-dmtt-framework.html) reports that the 2026/2027 budget rules confirm ministries and public institutions keep 5% of contract payments until a tax clearance certificate is provided, with an exemption for groups registered under the minimum top-up tax. Balances unclaimed for more than five years go to the Ministry of Finance, so track them by contract and date.

## Prepare the books for Qayd

**Qayd makes XBRL filing mandatory from 1 January 2027, so your 2026 close is the test.** Add a statement line to each account, remove catch-all accounts and post every adjustment inside Odoo. The full checklist is in our [Qayd XBRL guide](/blog/kuwait-qayd-xbrl-financial-statements-2027).

## Who owns each task

| Task | Finance team | Odoo partner | Auditor |
|---|---|---|---|
| Choose the chart and mapping | Owns | Sets up | Reviews |
| Opening balances | Owns | Imports | Reviews |
| Bank and KNET matching rules | Tests | Sets up | |
| End-of-service calculation | Owns | Automates | Reviews |
| Qayd file | Approves | Supports | Agrees the route |

## Odoo accounting setup checklist

1. Create the company with Kuwait as the country and confirm the package.
2. Rename and recode accounts; add related-party and retention accounts.
3. Set KWD and price precision to three decimals.
4. Activate other currencies and the rate source.
5. Turn on the Gulf invoice format and approve a printed sample.
6. Create bank and KNET journals and test one month of statements.
7. Import contacts, products, open invoices and the trial balance, in that order.
8. Close one month in parallel with the old system.
9. Set lock dates and user rights.
10. Export the mapped trial balance for your auditor.

This is general information, not accounting, legal or tax advice. Confirm the treatment with your auditor.

## How MFY Innovatech helps

MFY Innovatech is an official Odoo partner with its own finance team. We set up the Kuwait chart, three-decimal KWD, bilingual documents, KNET matching and monthly accruals, and work with your auditor on Qayd. See our [finance operations](/services/finance-operations) and [Odoo partner in Kuwait](/odoo-partner-kuwait) pages, or [send us your requirements](/contact) or a WhatsApp message at +965 5566 3826.

### Sources

- Odoo source code: [Kuwait package](https://github.com/odoo/odoo/tree/19.0/addons/l10n_kw), [Gulf invoice format](https://github.com/odoo/odoo/tree/19.0/addons/l10n_gcc_invoice), [currencies](https://github.com/odoo/odoo/blob/19.0/odoo/addons/base/data/res_currency_data.xml)
- Odoo documentation: [getting started](https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started.html), [bank synchronization](https://www.odoo.com/documentation/19.0/applications/finance/accounting/bank/bank_synchronization.html), [transactions](https://www.odoo.com/documentation/19.0/applications/finance/accounting/bank/transactions.html)
- Deloitte: [5% tax retention and DMTT](https://www.deloitte.com/middle-east/en/services/tax/perspectives/kuwait-key-updates-on-5percent-tax-retention-and-dmtt-framework.html)
- VATupdate: [Kuwait VAT status](https://www.vatupdate.com/2026/07/24/kuwait-keeps-vat-off-the-table-no-adoption-in-the-2026-2030-fiscal-plan/)

Facts checked on 3 December 2026, against Odoo 19.
