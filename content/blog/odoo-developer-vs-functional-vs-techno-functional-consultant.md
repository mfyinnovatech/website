---
title: "Odoo Developer vs Functional vs Techno-Functional Consultant: Who Do You Need?"
seoTitle: "Odoo Developer vs Functional Consultant: Who to Hire"
description: "Odoo developer, functional or techno-functional consultant? What each does, which problem needs which role, interview questions and hiring tips for Kuwait."
summary: "Hire an Odoo functional consultant when the question is how your process should work in Odoo, a developer when standard Odoo cannot do it and code is needed, and a techno-functional consultant for support and mid-sized changes that need both. Most companies need functional work first. One person rarely covers finance, operations, development and upgrades well, so for a full implementation compare hiring with using a team."
date: "2026-12-03"
author: "Maryam Mehboob"
category: "Odoo ERP"
tags: ["Odoo developer", "Odoo functional consultant", "Odoo techno-functional", "Odoo", "Kuwait", "GCC"]
faqs:
  - q: "Does an Odoo functional consultant write code?"
    a: "Usually not. A functional consultant configures apps, designs the process, tests and trains. Many use Studio for simple fields and views, but modules and integrations belong to a developer."
  - q: "What language do Odoo developers use?"
    a: "Mainly Python for business logic, XML for views and reports, JavaScript for the interface and PostgreSQL for the database."
  - q: "Is a techno-functional consultant better than two specialists?"
    a: "For support and smaller changes, often yes, because nothing is lost between two people. For a large module or a full finance rollout, two specialists are safer."
  - q: "Should a Kuwait company hire in-house or use an Odoo partner?"
    a: "Hire when you have steady Odoo work every week and someone to manage it. Use a partner when you need several skills for a limited time, or cover when one person leaves. Many companies combine an in-house functional owner with a partner's developers."
  - q: "How can we test an Odoo developer before hiring?"
    a: "Give a small paid task on a copy of your database, such as a field, a rule and a report change. Review the code, the tests and the questions they asked before starting."
  - q: "Who owns custom Odoo code?"
    a: "That depends on your contract, so put it in writing. Ask for the repository, documentation and admin access from the first day, not at the end."
---

Job titles around Odoo are confusing. A "consultant" may never have seen code, a "developer" may never have closed a month in accounting, and "techno-functional" can mean almost anything. Choosing the wrong one costs months. This guide explains the three roles for the company doing the hiring.

MFY Innovatech is an official Odoo partner and provides all three, so read our view with that in mind.

## Odoo developer vs functional vs techno-functional: the short answer

**Functional decides how Odoo should work, the developer builds what is missing, and techno-functional does a practical amount of both.**

| | Functional consultant | Developer (technical) | Techno-functional |
|---|---|---|---|
| Main question | How should this process run? | How do we build it? | What is wrong, and what is the smallest fix? |
| Typical work | Workshops, configuration, testing, training | Modules, reports, integrations, migration, upgrades | Support, configuration, small code changes |
| Must understand | Accounting, stock, sales, HR | Python, XML, JavaScript, PostgreSQL | Enough of both |
| Delivers | Working process, test cases, trained users | Tested code in a repository | Solved problems |
| Weak spot | Gaps that need code | Business consequences | Depth in either area |
| Best for | Implementations and redesign | Custom requirements | Running systems |

## Which role does your problem need?

**Start from the symptom, not from the job title.**

| Your problem | Start with |
|---|---|
| We are new to Odoo | Functional |
| Invoices are wrong or not bilingual | Functional, then developer for the layout |
| Stock value does not match the ledger | Techno-functional |
| KNET or bank integration | Developer, with functional for the accounting entries |
| Payroll and end-of-service rules | Functional, then developer |
| Odoo is slow | Developer |
| Users avoid the system | Functional |
| Move from an old version | Developer, with functional testing |
| A freelancer left and nobody knows the code | Developer review, then techno-functional support |
| Reports never match | Techno-functional |

## What does an Odoo functional consultant do?

**A functional consultant turns your process into a working Odoo setup.** That means interviewing users, choosing standard features, configuring apps, preparing test cases and training. A good one often says no to development.

Ask: *Show me how you would record a customer return that was paid by KNET, including the accounting entries.* Vague answers here become wrong ledgers later.

## What does an Odoo developer do?

**A developer extends Odoo with code when configuration is not enough.** Typical work is modules, PDF reports, API integrations, scheduled jobs, data migration and version upgrades.

Check hosting first: Odoo says [Odoo Online](https://www.odoo.com/documentation/19.0/administration/odoo_online.html) is not compatible with custom modules, so code needs Odoo.sh or your own server. And plan for upgrades, because a database with custom modules [cannot be upgraded](https://www.odoo.com/documentation/19.0/administration/upgrade.html) until those modules work on the new version.

Ask: *What happens to this module at the next upgrade, and who adapts it?*

## What does a techno-functional consultant do?

**A techno-functional consultant connects the business problem to the technical cause.** This is the person who can see that a stock report is wrong because of a costing setting, not a bug, or the reverse. It is a very useful support role. Be careful with anyone who claims to be expert in every app and all the code.

## How many people does an Odoo project need?

**A small rollout can work with one of each role part-time; a larger one needs clear owners.**

| Situation | Sensible team |
|---|---|
| One or two apps, standard process | One functional consultant |
| Sales, stock and accounting, some changes | Functional lead plus a part-time developer |
| Several companies, payroll, integrations | Functional leads by area, developers, project manager |
| Live system, few changes | One techno-functional contact with cover |
| Upgrade with many custom modules | Developers plus functional testers |

Whatever the size, you need one internal owner who can decide.

## Hire, freelancer or partner?

**Match the contract to how steady the work is.** Our guide to [partner vs Odoo direct vs freelancer](/blog/odoo-partner-vs-odoo-direct-vs-freelancer) covers it in detail; in short:

- **In-house** suits weekly, continuous work and deep knowledge of your company.
- **A freelancer** suits a clear, small task with code you can review.
- **A partner** suits several skills at once, cover for absence and responsibility for the result.

## Extra skills to check in Kuwait and the GCC

- **Three-decimal dinars** in prices, imports and payment files.
- **Arabic and English documents** with right-to-left layouts.
- **KNET and bank reconciliation**, including fees.
- **End-of-service, leave and social security** in payroll.
- **[Qayd XBRL](/blog/kuwait-qayd-xbrl-financial-statements-2027)** mapping for the trial balance.
- **ZATCA and UAE e-invoicing** if you have entities there.

Experience with these matters more than the number of years on a CV.

## Interview questions that reveal skill

1. Which requirement did you last refuse to customise, and why?
2. How do you move a change from test to production?
3. Show a module you built two versions ago. Who upgraded it?
4. How do you check that stock and accounting agree?
5. What do you do in the first week with a system you did not build?
6. What will you hand over if we stop working together?

## Red flags

- A fixed price before seeing your process.
- Changes made directly in the live database.
- No repository, or code you cannot access.
- Editing Odoo's core instead of writing a module.
- "Everything needs customisation."
- No test copy and no backup plan.

## How MFY Innovatech helps

MFY Innovatech provides Odoo functional, development and techno-functional work as one team for companies in Kuwait, the Gulf and the USA. Tell us the symptom and we will tell you which role it needs, even if the answer is a setting you can change yourself. See [Odoo developers in Kuwait](/odoo-developer-kuwait), our [Odoo partner page](/odoo-partner-kuwait) and [ERP services](/services/erp-implementation), or [describe your problem](/contact), or message us on WhatsApp at +965 5566 3826.

### Sources

- Odoo documentation: [Odoo Online](https://www.odoo.com/documentation/19.0/administration/odoo_online.html) and [upgrades](https://www.odoo.com/documentation/19.0/administration/upgrade.html)

Role descriptions and advice are our own. Facts checked on 3 December 2026.
