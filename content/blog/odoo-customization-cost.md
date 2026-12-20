---
title: "Odoo Customization: What It Costs, What to Customise and What to Leave Alone"
seoTitle: "Odoo Customization Cost and When to Customise (2026)"
description: "Odoo customization explained: configuration vs Studio vs custom modules, cost drivers, upgrade and hosting catches, and a checklist before you build."
summary: "Odoo can be changed at four levels: configuration, Studio, custom modules and integrations, and each step up costs more to build and to maintain. Studio needs Odoo's Custom plan, and custom modules cannot run on Odoo Online, so they need Odoo.sh or your own server. The biggest hidden cost is upgrades: custom code must be adapted for each new version, or maintained by Odoo for a monthly fee per 100 lines of code. Customise only what earns money or prevents real errors, and keep phase one close to standard."
date: "2026-12-21"
author: "Maryam Mehboob"
category: "Odoo ERP"
tags: ["Odoo customization", "Odoo Studio", "custom modules", "Odoo development", "Kuwait", "GCC"]
faqs:
  - q: "How much does Odoo customization cost?"
    a: "It depends on what is changed, not on a price list. A field added with Studio takes minutes; a module with business rules, reports and tests takes days or weeks; an integration depends on the other system. Ask for an estimate per change, plus the cost of maintaining it through upgrades."
  - q: "What is the difference between Odoo Studio and a custom module?"
    a: "Studio is Odoo's no-code tool for fields, views, reports, automation and approval rules. A custom module is Python and XML code written by a developer for logic Studio cannot handle. Odoo treats Studio changes differently from custom modules in upgrades."
  - q: "Can we customise Odoo Online?"
    a: "With Studio, yes, on the Custom plan. Custom modules and Odoo Apps Store modules cannot run on Odoo Online, according to Odoo's documentation; they need Odoo.sh or on-premise hosting."
  - q: "Does installing Studio change our Odoo price?"
    a: "Yes. Odoo's documentation says installing Studio on the Standard plan triggers an upsell to the Custom plan."
  - q: "Who maintains our customisations after go-live?"
    a: "Either your partner or developers, or Odoo if you pay to make them Covered Extra Modules, charged monthly per 100 lines of code. Agree this before the code is written."
  - q: "Is a heavily customised Odoo a bad idea?"
    a: "Not always, but every customisation adds testing and upgrade work forever. If most of your process needs code, compare Odoo with other systems or a custom build before committing."
---

"Can Odoo do it?" is almost always yes. The better question is *how*: by a setting, by Studio, by code, or by connecting another system, because each answer has a different price today and a different bill at every upgrade. This guide gives you the levels, the catches and a way to decide.

A note on bias: MFY Innovatech is an official Odoo partner and builds Odoo modules, and we still advise most clients to customise less.

## What are the levels of Odoo customization?

**Configuration, Studio, custom modules and integrations, in rising order of cost and risk.**

| Level | Examples | Who does it | Hosting | Upgrade risk |
|---|---|---|---|---|
| 1. Configuration | Workflows, taxes, approvals in settings, document layout | Functional consultant | Any | Very low |
| 2. Studio | New fields, views, PDF changes, automation, approval rules, webhooks | Trained user or consultant | Any, on the Custom plan | Low |
| 3. Custom module | New business rules, complex reports, new models, changed behaviour | Developer | Odoo.sh or own server | Medium to high |
| 4. Integration | KNET, banks, e-commerce, couriers, legacy systems | Developer plus functional | Usually Odoo.sh or own server | Medium to high |

Studio's scope comes from [Odoo's documentation](https://www.odoo.com/documentation/19.0/applications/studio.html).

## Three catches to know before you customise

**1. Studio moves you to the Custom plan.** Odoo's [Studio page](https://www.odoo.com/documentation/19.0/applications/studio.html) says installing it on the Standard plan triggers an upsell to Custom. Check the price difference in the [pricing configurator](https://www.odoo.com/pricing-configurator) for your user count.

**2. Custom modules do not run on Odoo Online.** Odoo's [hosting documentation](https://www.odoo.com/documentation/19.0/administration/odoo_online.html) says Odoo Online is incompatible with custom modules and Apps Store modules. If code is likely, choose Odoo.sh or your own server from the start; moving later is a project in itself.

**3. Code must be upgraded with Odoo.** A database with custom modules [cannot be upgraded](https://www.odoo.com/documentation/19.0/administration/upgrade.html) until each module works on the new version. Under Odoo's [subscription agreement](https://www.odoo.com/terms), you can pay Odoo a monthly fee per 100 lines of code to make a module covered, including its upgrades; otherwise your partner or developers adapt it. Our [Odoo 20 upgrade guide](/blog/upgrade-to-odoo-20) explains the process.

## What drives the cost of an Odoo customisation?

**The size of the logic, the number of systems it touches, and how long you will maintain it.**

| Driver | Raises the cost when |
|---|---|
| Business rules | There are many exceptions and approvals |
| Data touched | It changes stock, accounting or payroll entries |
| Other systems | It depends on an outside API or file format |
| Reports | Layouts are bilingual, multi-currency or regulatory |
| Testing | It must work for every branch, company and user role |
| Version life | It must survive several upgrades |
| Documentation | Nobody else can maintain it |

Estimate two numbers for each change: **build cost** and **yearly cost to keep it working**. A cheap module that breaks every upgrade is expensive.

## When customisation is worth it

- It **earns or protects money**: pricing rules, commission, credit control.
- It **prevents costly errors**: stock or accounting mistakes that happen weekly.
- It is **required by law or a client**: a regulatory report, a customer's EDI format.
- It **replaces several manual steps** that staff do every day.

## When to say no

- It copies **your old system's screen** rather than a business need.
- **One person** wants it and nobody else uses it.
- Standard Odoo does it **differently but adequately**.
- It is for a **report** you could build in a spreadsheet or dashboard.
- It is needed **before go-live** but nobody can explain the process yet.

Odoo's own [guide to upgrading customised databases](https://www.odoo.com/documentation/19.0/developer/howtos/upgrade_custom_db.html) recommends challenging every development and replacing it with standard features where possible.

## Common customisations in Kuwait and the GCC

| Need | Usually solved by |
|---|---|
| Arabic and bilingual documents | Configuration (Gulf invoice format) plus layout tweaks |
| Three-decimal KWD | Configuration |
| KNET and bank reconciliation | Integration |
| Kuwait payroll rules | Odoo 20's Kuwait payroll package, then configuration; code only for company-specific rules |
| ZATCA and UAE e-invoicing | Standard localization; see our [ZATCA guide](/blog/odoo-zatca-phase-2-integration) |
| Approval chains by amount | Studio approval rules |
| Delivery apps and marketplaces | Integration |
| Qayd XBRL mapping | Configuration plus a module or the auditor's tool |

## How to brief a customisation

Write one page per change:

1. **Problem** in business terms, with a real example.
2. **Who** uses it and how often.
3. **What standard Odoo does today** and why it is not enough.
4. **Expected result**, including the accounting entries if any.
5. **Test cases**, including what must *not* happen.
6. **Owner** who will approve it.

A partner who reads this should be able to say whether it is configuration, Studio or code before quoting.

## Checklist before you approve custom code

1. Standard Odoo and Studio ruled out in writing.
2. Hosting supports custom modules.
3. Code in a repository you can access.
4. Tests and a short technical note included.
5. Maintenance agreed: partner, in-house or covered by Odoo.
6. Upgrade impact estimated for the next version.

## How MFY Innovatech helps

MFY Innovatech's functional consultants and developers work as one team. We start by trying to solve each request without code, and build modules only where they pay for themselves, documented and upgrade-ready. See [Odoo developers in Kuwait](/odoo-developer-kuwait) and our guide to [which Odoo role you need](/blog/odoo-developer-vs-functional-vs-techno-functional-consultant), or [send us your list of changes](/contact), or message us on WhatsApp at +965 5566 3826.

### Sources

- Odoo: [Studio](https://www.odoo.com/documentation/19.0/applications/studio.html), [Odoo Online](https://www.odoo.com/documentation/19.0/administration/odoo_online.html), [upgrade](https://www.odoo.com/documentation/19.0/administration/upgrade.html), [upgrading a customized database](https://www.odoo.com/documentation/19.0/developer/howtos/upgrade_custom_db.html), [subscription agreement](https://www.odoo.com/terms), [pricing configurator](https://www.odoo.com/pricing-configurator), [Odoo 20 release notes](https://www.odoo.com/odoo-20-release-notes)

Facts checked on 21 December 2026.
