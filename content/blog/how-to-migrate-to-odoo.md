---
title: "How to Migrate to Odoo From Excel, QuickBooks, Tally or an Old ERP"
seoTitle: "How to Migrate to Odoo: Step-by-Step Guide (2026)"
description: "How to migrate to Odoo from Excel, QuickBooks, Tally or an old ERP: what to move, the import order, opening balances, cutover dates and a checklist."
summary: "To migrate to Odoo, move clean master data first (chart of accounts, contacts, products), then open invoices and bills, stock on hand and a trial balance on one cutover date, and leave most history in the old system as read-only. Odoo says the end of a fiscal year is the easiest time to switch. The most common accounting mistake is counting receivables and payables twice, once in the trial balance and again in the open invoices. Rehearse the whole import at least once on a test database."
date: "2026-12-03"
author: "Maryam Mehboob"
category: "ERP delivery"
tags: ["Odoo migration", "data migration", "QuickBooks", "Tally", "Excel", "ERP", "Kuwait", "USA"]
faqs:
  - q: "When is the best time to migrate to Odoo?"
    a: "Odoo's documentation calls the end of the fiscal year the easiest point because there is the least data to move. It advises against switching in the middle of a tax period. If year-end is too busy, use a month-end and a full trial balance."
  - q: "Should we migrate all our history?"
    a: "Usually not. Move open items, balances and the master data you still use. Keep the old system read-only for past transactions, and import summary history only where a report needs it."
  - q: "Can Odoo import QuickBooks or Tally data directly?"
    a: "Odoo imports spreadsheet files, so the usual route is to export from the old system, clean and map the data, and import it. Third-party connectors exist, but check that they work on your version and hosting."
  - q: "What is the correct import order?"
    a: "Chart of accounts and journals, then taxes and payment terms, contacts, product categories and products, then open invoices and bills, stock and finally the remaining trial balance."
  - q: "Why are our receivables doubled after migration?"
    a: "Because the trial balance includes customer balances and the open invoices add them again. Post the opening side through a clearing account so that it nets to zero."
  - q: "Does an Odoo version upgrade include migration from another ERP?"
    a: "No. Odoo states that its upgrade service does not cover migrating from another ERP, changing edition or changing the hosting type."
---

A migration to Odoo rarely fails on the import itself. It fails because nobody decided what to leave behind, balances were counted twice or the team first saw its own data on go-live day. This guide covers the decisions, the order and the checks, whichever system you are leaving.

## How do you migrate to Odoo?

**Clean the data, rehearse on a test database, then move balances and open items on one cutover date.**

| Stage | What happens | Finished when |
|---|---|---|
| 1. Decide | Scope, cutover date, what stays behind | Signed one-page list |
| 2. Clean | Duplicates, dead records, missing units | Owners approve each file |
| 3. Map | Old fields and accounts to Odoo | Mapping sheet approved |
| 4. Rehearse | Full import on a test database | Totals match |
| 5. Run in parallel | Same transactions in both | Month-end agrees |
| 6. Cut over | Freeze, import, reconcile, open | Finance signs off |
| 7. Support | Daily checks | First close complete |

Our [ERP timeline guide](/blog/how-long-does-an-erp-implementation-take) shows how this fits the whole project.

## What to move and what to leave

**Move what you need to trade on Monday. Archive the rest.**

| Data | Move? | Notes |
|---|---|---|
| Chart of accounts | Yes | Redesign first; do not copy clutter |
| Customers and suppliers in use | Yes | Merge duplicates, add Arabic names |
| Products in use | Yes | Units, barcodes, categories, costs |
| Open sales and purchase orders | Yes | Only undelivered quantities |
| Unpaid invoices and bills | Yes | One by one, with due dates |
| Stock on hand | Yes | From a physical count |
| Trial balance at cutover | Yes | The control total |
| Employees and leave balances | If HR is in scope | |
| Paid invoices from past years | Usually no | Read-only archive |
| Old attachments | Selectively | Contracts and active files |

Check your legal record-keeping period before switching anything off.

## The correct import order

**Records that others depend on go first.** Odoo's [getting started guide](https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started.html) says order is crucial, because an invoice cannot exist without a customer.

1. Company, country and accounting package. Odoo lets you change the package only before the first posted entry.
2. Chart of accounts, currencies and journals.
3. Taxes, fiscal positions and payment terms.
4. Contacts and their bank accounts.
5. Product categories, then products.
6. Open orders, invoices and bills.
7. Stock count.
8. Remaining trial balance.
9. Bank transactions from the cutover date.

For large files, Odoo's [import guide](https://www.odoo.com/documentation/19.0/applications/essentials/export_import_data.html) recommends smaller batches to avoid time-outs.

## Opening balances without double counting

**Use a clearing account so customer and supplier balances are counted once.** Suppose customers owe KWD 48,250.500:

| Step | Receivables | Clearing |
|---|---|---|
| Import open invoices | +48,250.500 | −48,250.500 |
| Opening trial balance, receivables moved to clearing | 0.000 | +48,250.500 |
| **Result** | **48,250.500** | **0.000** |

Do the same for payables and stock. If the clearing account is not zero to the fils, stop and find the difference before opening the system. Agree the exact entries with your accountant.

## Which cutover date should you choose?

**The end of the fiscal year is easiest, according to Odoo; the middle of a tax period is the date to avoid.**

| Date | Advantage | Risk |
|---|---|---|
| Fiscal year-end | Only balance-sheet items to bring in | Busy finance team |
| Quarter or month-end | Flexible | Year-to-date profit and loss to load |
| Middle of a month | None | Split reports and confusion |

For Kuwait companies with a December year-end, check the timing against [Qayd XBRL filing](/blog/kuwait-qayd-xbrl-financial-statements-2027), which becomes mandatory on 1 January 2027.

## Migrating from Excel

**The work is agreement, not extraction.** Excel has no rules, so the same customer appears five ways. Name one owner per file, freeze the columns, and remove formulas before import. Our [distributor case study](/blog/us-distributor-quickbooks-to-erp-case-study) shows a move that started from QuickBooks and spreadsheets.

## Migrating from QuickBooks

**Export lists, open items and the trial balance, and watch advance payments.** Customer credits and supplier prepayments are often missed. QuickBooks class and location tracking should become Odoo analytic accounts, not new ledger accounts. If you are still deciding, read [Odoo vs QuickBooks](/blog/odoo-vs-quickbooks).

## Migrating from Tally

**Map ledgers and groups before you export.** Companies often create one ledger per customer, employee or expense type. In Odoo, customers and suppliers are contacts under one receivable or payable account. Check units of measure and stock valuation, and keep a Tally backup that can still be opened.

## Migrating from an old or custom ERP

**Start with access to the database and someone who understands it.** Ask for the table list, an export of every custom field that matters, and the list of integrations. Rebuild only customisations that people still use; our [ERP integrations guide](/blog/erp-integrations-kuwait-knet-banks-ecommerce) covers KNET, banks and e-commerce.

## Who does what

| Task | Your team | Partner |
|---|---|---|
| Decide what moves | Owns | Advises |
| Clean data | Owns | Provides templates and checks |
| Mapping | Approves | Prepares |
| Import | Reviews totals | Runs |
| Stock count | Owns | Loads |
| Sign-off | Owns | Supplies reconciliation |

## Go / no-go checks

- Trial balance agrees account by account.
- Receivables and payables agree by customer and supplier.
- Stock agrees by item, location and value.
- Clearing accounts are zero.
- Ten real orders ran from quotation to payment.
- A bilingual invoice was printed and approved.
- Users have correct rights, and the old system is read-only.
- Someone is named to decide on a rollback, with a deadline.

## Five mistakes that cost the most

1. Cleaning data during the project instead of before it.
2. Moving ten years of history nobody will open.
3. Changing the chart of accounts after posting starts.
4. Skipping the rehearsal.
5. Losing the third KWD decimal in a spreadsheet.

## How MFY Innovatech helps

MFY Innovatech is an official Odoo partner working with companies in Kuwait, the Gulf and the USA. Our team prepares the mapping, runs the rehearsal and gives your finance team a reconciliation to sign. See [ERP services](/services/erp-implementation) and [Odoo partner in Kuwait](/odoo-partner-kuwait), or [send us your current system and cutover date](/contact), or message us on WhatsApp at +965 5566 3826.

### Sources

- Odoo: [accounting getting started](https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started.html), [import and export](https://www.odoo.com/documentation/19.0/applications/essentials/export_import_data.html), [what an upgrade covers](https://www.odoo.com/documentation/19.0/administration/upgrade.html)

Facts checked on 3 December 2026.
