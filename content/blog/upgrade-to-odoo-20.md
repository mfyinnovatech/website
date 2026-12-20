---
title: "Upgrading to Odoo 20: What Changes, What It Costs and How to Do It Safely"
seoTitle: "Upgrade to Odoo 20: Process, Costs and Risks (2026)"
description: "Odoo 17 support ended in September 2026. How to upgrade to Odoo 20: what changes, what drives the cost, custom modules, testing steps and Kuwait and GCC notes."
summary: "Odoo 20 was released in September 2026, the same month standard support for Odoo 17 ended. Upgrading means requesting an upgraded test database from Odoo, making any custom modules work on the new version, testing with real users, and then upgrading production. Odoo's upgrade service converts the standard database, but custom modules are only converted if they are covered and maintained, so the number and quality of customisations is the main cost driver. For Kuwait, Odoo 20 adds a base payroll package with social insurance and end-of-service, and for Saudi Arabia stronger ZATCA handling."
date: "2026-12-21"
author: "Maryam Mehboob"
category: "Odoo ERP"
tags: ["Odoo 20", "Odoo upgrade", "Odoo migration", "custom modules", "Kuwait", "GCC"]
faqs:
  - q: "Do we have to upgrade to Odoo 20?"
    a: "Not immediately on every hosting type, but staying supported matters. Odoo gives each major version three years of standard support; Odoo 17's ended in September 2026. On Odoo Online, upgrades become mandatory and are scheduled by Odoo."
  - q: "Can we skip versions, for example from 16 to 20?"
    a: "Odoo says you can upgrade to any major version under standard support, or one that left it less than six months ago. Jumping several versions is possible, but expect more testing, because more has changed."
  - q: "Does Odoo upgrade our custom modules?"
    a: "Odoo's upgrade service converts the standard database. Custom modules are converted only if they are Covered Extra Modules under your subscription, which is a paid maintenance arrangement. Otherwise your partner or developers must adapt them."
  - q: "How long does an Odoo upgrade take?"
    a: "A standard database can be converted quickly, but the project time is testing and custom code. A database with no custom modules may take a few weeks of testing; one with many modules and integrations takes longer."
  - q: "Will our data be lost in an upgrade?"
    a: "Odoo upgrades the database itself, so data stays. The risk is behaviour changing in ways you did not test, which is why Odoo recommends upgraded test databases and a rehearsal first."
  - q: "Is Odoo 20 good for Kuwait companies?"
    a: "It adds a Kuwait payroll localization with regular pay, social insurance, end-of-service provisions and leave setup, which earlier versions did not include. Test it against your own salary rules before relying on it."
---

Every Odoo version eventually leaves support. **Odoo 17's standard support ended in September 2026**, the month Odoo 20 was released, and Odoo 18 follows in September 2027. An upgrade can be a quiet weekend or a three-month project, and the difference is almost always the custom code. This guide explains what changes, what drives the effort and how to upgrade without surprises.

## Is your Odoo version still supported?

**Odoo supports each major version for three years, then only through paid extended support on Odoo.sh or on-premise.**

| Version | Released | Standard support ends |
|---|---|---|
| Odoo 20 | September 2026 | September 2029 (planned) |
| Odoo 19 | September 2025 | September 2028 (planned) |
| Odoo 18 | October 2024 | September 2027 (planned) |
| Odoo 17 | November 2023 | **Ended September 2026** |
| Odoo 16 | October 2022 | Ended September 2025 |

Source: [Odoo's support table](https://www.odoo.com/documentation/19.0/administration/standard_extended_support.html). Security updates are only provided during standard support. You can upgrade to any version under standard support, or one that left it less than six months ago.

## What is new in Odoo 20?

**AI assistants, a stronger accounting core and new localizations.** Highlights from [Odoo's release notes](https://www.odoo.com/odoo-20-release-notes) that matter to finance and operations teams:

| Area | Change |
|---|---|
| Accounting | Parent accounts replace account groups; account codes become optional |
| Accounting | Bill line prediction from history; better duplicate detection |
| Accounting | Bank entries must come from bank transactions; reconciliation summary report |
| Accounting | Payment statuses renamed: "Paid" now means in process, "Reconciled" means matched |
| Accounting | AI assistant answers questions from your own accounting data |
| Inventory | Stock and valuation possible without the Inventory app; better cost-of-goods updates |
| AI | AI agents that create records, read files and filter by period |
| **Kuwait** | **Base payroll package: pay, social insurance, end-of-service provisions, leave** |
| Saudi Arabia | ZATCA checks in the send wizard, batch sending, invoice and transaction types |
| UAE | Redesigned IFRS chart of accounts, VAT audit file, Emiratization report |

Two changes need user training, not just testing: the **renamed payment statuses** and **parent accounts** in the chart of accounts.

## How does an Odoo upgrade work?

**Odoo converts a copy of your database; you test it; then production is upgraded.** Odoo's [upgrade guide](https://www.odoo.com/documentation/19.0/administration/upgrade.html) sets out these steps:

1. Request an upgraded **test** database.
2. Make each custom module work on the new version.
3. Test thoroughly with real users and real scenarios.
4. Report standard-product issues to Odoo.
5. Plan and upgrade **production**; the database is unavailable during the run.
6. Check and report any production issues.

There is no limit on test databases, and Odoo advises requesting a fresh one just before production because both the scripts and your data keep changing.

| Hosting | How the upgrade is started |
|---|---|
| Odoo Online | Database manager, Upgrade button; upgrades become mandatory |
| Odoo.sh | Upgrade from the project; custom modules are re-tested on every commit |
| On-premise | Upgrade script or the upgrade website, then merge the filestore |

## What drives the cost of an Odoo upgrade?

**Custom code, integrations and testing, much more than the number of users.**

| Driver | Why it costs | How to reduce it |
|---|---|---|
| Custom modules | Each must be rewritten or adapted to new APIs | Remove the ones standard Odoo 20 now covers |
| Third-party apps | Must exist for the new version | Check each app before you start |
| Integrations | KNET, banks, e-commerce, couriers may break | Test each in the upgraded copy |
| Reports and documents | Custom PDF layouts often break | Rebuild with the standard layout where possible |
| Data quality | Old errors stop the conversion | Clean before requesting the test database |
| Version gap | Each version adds changes | Upgrade more often, with smaller jumps |
| Testing | People's time, often underestimated | Test scripts written in advance |

### Who upgrades your custom modules?

**Odoo converts custom code only if it is a Covered Extra Module.** Under [Odoo's subscription agreement](https://www.odoo.com/terms) (version 13, September 2026), covered modules are maintained for a monthly fee per 100 lines of code, and the upgrade service then includes converting their source code. Otherwise, your partner or developers adapt them. Odoo's guide to [upgrading a customized database](https://www.odoo.com/documentation/19.0/developer/howtos/upgrade_custom_db.html) recommends freezing development, challenging each customisation, and making modules install on an empty database and on the upgraded one before rehearsal.

## Kuwait and GCC: what to test specifically

- **Three-decimal KWD** in prices, payments and reports.
- **Arabic invoices** and right-to-left layouts after the new label and report designs.
- **KNET and bank** integrations end to end.
- **Payroll**: if you used custom Kuwait salary rules, compare them with Odoo 20's new Kuwait package before switching.
- **ZATCA** for Saudi entities: onboarding and first invoices in the upgraded copy. See our [ZATCA guide](/blog/odoo-zatca-phase-2-integration).
- **Qayd XBRL** mapping after the move to parent accounts. See our [Qayd guide](/blog/kuwait-qayd-xbrl-financial-statements-2027).

## When to upgrade

**Avoid month-end, year-end and tax deadlines.** For Kuwait companies closing 31 December and filing through Qayd in 2027, and Saudi companies facing the 1 February ZATCA deadline, plan the production upgrade for a quiet window, with the test cycle finished first.

## Upgrade checklist

1. Version and hosting confirmed; support end date noted.
2. List of custom modules, third-party apps and integrations.
3. Each customisation: keep, replace with standard, or remove.
4. Test database requested and filestore merged if on-premise.
5. Test scripts by department, including month-end.
6. Users trained on renamed statuses and parent accounts.
7. Fresh test database before production.
8. Production date outside closing periods, with a rollback plan.
9. First week after go-live staffed.

## How MFY Innovatech helps

MFY Innovatech is an official Odoo partner. We review your modules and integrations, tell you which can be dropped in Odoo 20, adapt the rest, run the test cycle with your team and stay for the first close. See [Odoo developers in Kuwait](/odoo-developer-kuwait), [ERP services](/services/erp-implementation), or [send us your version and module list](/contact), or message us on WhatsApp at +965 5566 3826.

### Sources

- Odoo: [Odoo 20 release notes](https://www.odoo.com/odoo-20-release-notes), [supported versions](https://www.odoo.com/documentation/19.0/administration/standard_extended_support.html), [upgrade](https://www.odoo.com/documentation/19.0/administration/upgrade.html), [upgrading a customized database](https://www.odoo.com/documentation/19.0/developer/howtos/upgrade_custom_db.html), [subscription agreement](https://www.odoo.com/terms)

Facts checked on 21 December 2026.
