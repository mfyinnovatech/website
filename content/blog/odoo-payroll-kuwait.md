---
title: "Odoo Payroll in Kuwait: Indemnity, PIFSS, Leave and the New Wage Protection Rules"
seoTitle: "Odoo Payroll Kuwait: Indemnity, PIFSS and WPS (2026)"
description: "Kuwait payroll in Odoo: the Odoo 20 Kuwait package, end-of-service indemnity, PIFSS for Kuwaitis, leave and overtime, KWD and the December 2026 wage rules."
summary: "Odoo 20 is the first version with a Kuwait payroll package: regular pay, social insurance, end-of-service and provision calculations, and leave setup. Payroll is an Odoo Enterprise app, so Community cannot do it. The package does not create a salary bank file for Kuwait (Odoo 20 added one for Oman, not Kuwait), so the transfer file for your bank needs an export or a small module. Before go-live, agree how your company calculates indemnity (Labour Law No. 6 of 2010: 15 days' pay a year for the first five years, a month a year after, capped at 18 months), which allowances count as wage, and how PIFSS is split for Kuwaiti staff. Then run two months in parallel with your current payroll. The Central Bank's new Kuwait Wage Protection System and PAM's monthly payment tests make on-time, traceable salary transfers more important from the end of 2026."
date: "2026-12-24"
author: "Maryam Mehboob"
category: "Odoo ERP"
tags: ["Odoo", "Payroll", "Kuwait", "Indemnity", "PIFSS", "WPS", "HR", "Odoo 20"]
faqs:
  - q: "Does Odoo have Kuwait payroll?"
    a: "Yes, from Odoo 20. Odoo's release notes list a Kuwait payroll package with regular pay, social insurance calculations, end-of-service and provision calculations, and leave setup. Odoo 19 and earlier have no Kuwait payroll package, so salary rules have to be configured by hand or added as a custom module."
  - q: "Is Odoo payroll available in Odoo Community?"
    a: "No. Payroll is an Odoo Enterprise app. Community has employees and time off, but not payslips or salary rules."
  - q: "Does Odoo create the WPS salary file for Kuwaiti banks?"
    a: "Not in the Kuwait package. Odoo 20 added Wage Protection System files for Oman, and the UAE has its own WPS export, but Kuwait has none. Plan an export in your bank's format or a small custom module, and test it with your bank before the first live run."
  - q: "How is end-of-service indemnity calculated in Kuwait?"
    a: "For monthly-paid private-sector staff, Labour Law No. 6 of 2010 gives 15 days' pay for each of the first five years and one month's pay for each year after, in proportion for part years, capped at one and a half years' pay. Staff who resign from an open-ended contract get nothing under three years, half from three to under five, two-thirds from five to under ten, and the full amount from ten years. Agree with your lawyer which allowances count and which daily-rate method you use, then set it once in Odoo."
  - q: "Does Odoo calculate PIFSS for Kuwaiti employees?"
    a: "Odoo 20's Kuwait package includes social insurance calculations. PIFSS applies to Kuwaiti nationals, with several funds and different salary caps, and the employer cannot deduct its PIFSS contributions from a Kuwaiti employee's indemnity. Check the rates in Odoo against the current PIFSS figures before go-live."
  - q: "What changes for Kuwait payroll at the end of 2026?"
    a: "The Central Bank of Kuwait launched the Kuwait Wage Protection System on 28 September 2026, and banks have until 28 December 2026 to register employers. Press reports describe extra controls on low-salary accounts from 31 December 2026. PAM also checks each month that a company has paid at least 90% of its registered workers. Salaries must be paid no later than seven days after they fall due."
---

Kuwait payroll looks simple from outside: no income tax, one currency, a monthly run. In practice it is where most Kuwait ERP projects get stuck, because indemnity, PIFSS for Kuwaiti staff, leave balances and bank transfers all have local rules, and a mistake shows up in someone's salary.

This guide covers what Odoo does for Kuwait payroll today, what it does not, the rules you have to decide before setup, and the new wage protection rules from the end of 2026. Labour-law figures come from Law No. 6 of 2010 as summarised by employment-law guides; confirm anything you rely on with your lawyer or the authority concerned.

## Does Odoo have Kuwait payroll?

**Yes, from Odoo 20, as a base package you still have to test.** Odoo's [release notes for Odoo 20](https://www.odoo.com/odoo-20-release-notes) list a Kuwait payroll package covering regular pay, social insurance calculations, end-of-service and provision calculations, and leave setup.

| Version | Kuwait payroll |
|---|---|
| Odoo 17, 18, 19 | No Kuwait package. Salary rules configured by hand or a custom module |
| Odoo 20 | Kuwait package: regular pay, social insurance, end-of-service and provisions, leave setup |
| Community (any version) | No payroll app |

Three points decide the rest of the project:

- **Payroll is Enterprise only.** Our [Enterprise vs Community guide](/blog/odoo-enterprise-vs-community) lists the other apps that are.
- **There is no Kuwait salary bank file.** Odoo 20 added Wage Protection System files for Oman, and the UAE has an export aligned with MoHRE, but the Kuwait package does not mention one.
- **It is a base package.** It gives you a structure to adapt to your contracts, allowances and policies, not a finished payroll for every company.

If you are on Odoo 17 or 18, payroll is a good reason to plan the [upgrade to Odoo 20](/blog/upgrade-to-odoo-20).

## What you must decide before setting up payroll

**Write these down and get them signed off by HR and finance, or the system will be configured on guesses.**

| Decision | Why it matters |
|---|---|
| Which allowances count as wage for indemnity and leave pay | Changes every indemnity and leave figure |
| Daily-rate method (actual working days, 26 days or 30 days) | Practice differs between employers and advisers |
| Pay day and cut-off for overtime and absences | Salaries must reach the bank on time |
| Who is Kuwaiti, GCC national or expatriate | Decides PIFSS or indemnity treatment |
| Opening balances: leave days and indemnity accrued to date | Wrong balances carry into every future payslip |
| Loans, advances and deductions policy | Labour law limits deductions from wages |
| Bank and file format for salary transfers | Needs an export Odoo does not provide for Kuwait |

## End-of-service indemnity

**Accrue it every month and calculate it the same way every time.** For monthly-paid private-sector staff, employment-law guides summarising [Article 51 of Law No. 6 of 2010](https://www.teamed.global/gulf-employment-law/kuwait-end-of-service-indemnity) describe the rule as:

- 15 days' pay for each of the first five years of service
- one month's pay for each year after that
- part years in proportion
- capped at one and a half years' pay (18 months)

Staff who resign from an open-ended contract (Article 53) receive:

| Service at resignation | Share of indemnity |
|---|---|
| Under 3 years | Nothing |
| 3 to under 5 years | One half |
| 5 to under 10 years | Two thirds |
| 10 years or more | Full |

A fixed-term contract that simply expires is paid in full.

**Example.** An employee with a wage of KWD 600.000 and 8 years of service, counting 15 days as half a month's pay:

| Part | Calculation | Amount (KWD) |
|---|---|---|
| First 5 years | 5 × 300.000 | 1,500.000 |
| Next 3 years | 3 × 600.000 | 1,800.000 |
| **Total if dismissed or contract ends** | | **3,300.000** |
| If the employee resigns (two thirds) | 3,300.000 × 2/3 | 2,200.000 |

Some employers use a 26-day daily rate instead, which gives a higher figure (about KWD 3,807.692 in this example). Neither our example nor this guide is legal advice: agree the method with your lawyer, set it once in Odoo and use it for both the monthly provision and the final settlement.

In Odoo 20 the Kuwait package includes end-of-service and provision calculations. Post the monthly provision to the end-of-service liability account from the Kuwait chart of accounts, so the balance sheet always shows what you owe. Our [Odoo accounting guide for Kuwait](/blog/odoo-accounting-kuwait) covers the accounts.

## PIFSS for Kuwaiti employees

**PIFSS covers Kuwaiti nationals, not expatriates.** Expatriate staff accrue indemnity instead. For Kuwaiti staff, contributions go to several funds, each with its own rate and salary cap. One employment-law guide, [citing PIFSS's own answers](https://www.teamed.global/gulf-employment-law/kuwait-payroll-and-social-security) (reviewed November 2026), lists:

| Fund | Employer | Employee | Salary cap (KWD a month) |
|---|---|---|---|
| Basic insurance | 10% | 5% | 1,500 |
| Supplementary insurance | 10% | 5% | 1,250 |
| Pension increase | 1% | 2.5% | 2,750 |
| Unemployment (private and oil sectors) | 0.5% | 0.5% | 2,750 |
| Financial remuneration | – | 2.5% | 1,500 |

Two rules matter for payroll design:

- Contributions are due at the start of the month after the month they cover, and late payment adds a charge, so PIFSS belongs in the same monthly close as salaries.
- Since Law No. 85 of 2017, as applied by Law No. 17 of 2018, the employer cannot deduct its PIFSS contributions from a Kuwaiti employee's indemnity.

Check the rates and caps loaded in Odoo against PIFSS before go-live; rates and caps change, and a wrong cap affects every higher earner.

## Leave, overtime and working hours

**Set these up as Odoo time-off types and work entries, so payslips pick them up automatically.** Employment-law guides summarise the law as:

| Rule | Summary |
|---|---|
| Annual leave | At least 30 working days a year; earned in the first year after six months' service |
| Carry-over | Up to two years, or longer by agreement |
| Unused leave | Paid in cash when the contract ends; cannot be waived |
| Leave pay | Due before the leave starts |
| Working hours | Up to 8 a day and 48 a week; 36 a week in Ramadan |
| Overtime | At least 25% above normal pay, with daily and yearly caps |
| Weekly rest day worked | At least 50% extra plus a day off |
| Official holiday worked | Double pay plus a day off |

The Ramadan schedule is worth setting up as a separate working schedule in Odoo, so attendance and overtime are calculated on the right hours for that month.

## Salary transfers and the new wage protection rules

**Kuwait is tightening how salaries are paid and checked, and your payroll must leave a clean trail.** As of December 2026:

- **Deadline.** Article 56 of the labour law requires wages to be paid no later than seven days after they fall due.
- **Central Bank system.** The Central Bank of Kuwait launched the Kuwait Wage Protection System (KWPS) on 28 September 2026. [Wefaq Law reports](https://www.wefaqlaw.com/en/blog/kuwait-wage-protection-rules-2026-new-salary-account-controls-for-employers-and-workers-from-31-december) that banks must register employers within three months, by 28 December 2026, and that, according to press reports, workers earning KWD 300 a month or less will need two-factor confirmation for payments of KWD 25 or more from 31 December 2026.
- **PAM monthly tests.** [Khaleej Journal reports](https://khaleejjournal.com/kuwait-wage-protection-system-pam-expat-wages/) that PAM checks each month that a company has paid at least 90% of its registered workers and paid the workers registered for the latest month. Companies that fail can lose access to PAM services such as new work permits.

What this means for Odoo:

1. **Every employee needs a correct bank account** on the employee record, matching the bank's records.
2. **Every payslip should be paid by bank transfer** from a payment batch, not in cash or by ad-hoc transfers.
3. **The bank file** must be produced in the format your bank asks for. The Kuwait package does not create one, so plan an export or a small module and test it with your bank.
4. **Headcount must match PAM.** Staff who have left must be ended in Odoo when they leave PAM's register, or the 90% test can fail on paper.
5. **Reconcile the salary payment** against the bank statement every month, so you can prove who was paid and when.

## Arabic payslips and KWD amounts

**KWD has three decimals; make sure every rule and report keeps them.** Odoo's Kuwaiti dinar uses three decimal places, and salary rules should round at the end, not line by line, or totals drift by fils. For Arabic names, translations and right-to-left setup, see our guide to [Odoo in Arabic](/blog/odoo-arabic).

## A go-live plan that avoids payroll surprises

**Run two months in parallel before you switch off the old payroll.**

1. **Weeks 1–2:** sign off the decisions table above and collect contracts, allowances and bank details.
2. **Weeks 2–3:** load employees, contracts, opening leave balances and indemnity accrued to date.
3. **Weeks 3–4:** configure salary structures, allowances, PIFSS, time-off types and the bank export.
4. **Month 1 in parallel:** run Odoo payroll alongside your current payroll and compare every payslip to the fils.
5. **Month 2 in parallel:** fix differences, test a leaver's final settlement and a resignation.
6. **Go live** when two months match, then post payroll entries to accounting from Odoo.

Our article on [why HR and payroll implementations go over budget](/blog/why-hr-payroll-implementations-go-over-budget) explains where these projects usually overrun.

## Common mistakes

- **Loading indemnity as zero** for existing staff instead of the amount accrued to date.
- **Treating Kuwaiti and expatriate staff the same** for PIFSS and indemnity.
- **Rounding each salary rule** instead of the final total, so KWD amounts drift.
- **Paying some staff outside the payroll batch**, which breaks the payment trail PAM and the bank look for.
- **Skipping the parallel run** to save a month, and then correcting payslips for half a year.

## Need help with Odoo payroll in Kuwait?

MFY Innovatech is an Odoo partner working with companies in Kuwait and the GCC. We set up Odoo payroll, test it against your current payroll, and build the bank export your bank needs. See our [Odoo partner page for Kuwait](/odoo-partner-kuwait), the complete [Odoo in Kuwait and the GCC guide](/blog/odoo-kuwait-gcc-guide), or [contact us](/contact) for a written, phased scope.
