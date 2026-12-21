---
title: "Odoo in Arabic: Bilingual Invoices, Right-to-Left Screens and Arabic Reports"
seoTitle: "Odoo in Arabic: Bilingual Invoices and RTL Setup (GCC)"
description: "How Odoo handles Arabic: the built-in Arabic/English GCC invoice, right-to-left screens, Arabic product names, reports and fonts, and what needs custom work."
summary: "Odoo has Arabic built in. Its Gulf Cooperation Council invoice module adds Arabic as a second language on invoices, credit notes, debit notes, vendor bills and refunds, and from Odoo 19 every GCC accounting localization (Kuwait, Saudi Arabia, UAE, Qatar, Bahrain, Oman) installs it and activates Arabic. The screens switch to right-to-left for Arabic users, and the Kuwait chart of accounts ships with Arabic account names. A companion module does the same for Point of Sale receipts. Quotations, purchase orders and delivery slips print in one language only, so a bilingual version of those needs Studio or a custom report. Arabic product names, customer languages and server fonts decide whether the output looks right."
date: "2026-12-22"
author: "Maryam Mehboob"
category: "Odoo ERP"
tags: ["Odoo", "Arabic", "Bilingual invoice", "Right-to-left", "GCC", "Kuwait", "Saudi Arabia", "UAE"]
faqs:
  - q: "Does Odoo support Arabic?"
    a: "Yes. Arabic is a standard Odoo language with right-to-left direction. Once Arabic is added, each user can choose it in their profile and the whole interface switches to right-to-left. Contacts can also be set to Arabic so their documents and emails go out in Arabic."
  - q: "Can Odoo print an invoice in Arabic and English together?"
    a: "Yes, without extra modules. Odoo's Gulf Cooperation Council invoice module adds Arabic as a second language on invoices, credit notes, debit notes, vendor bills and refunds: titles, column headers, product names, payment terms and the amount in words. In Odoo 19 and 20 you switch it on in Accounting settings under Gulf Cooperation Council Format."
  - q: "Is the bilingual invoice available in Kuwait?"
    a: "From Odoo 19, the Kuwait accounting localization depends on the GCC invoice module, so it is installed with it and Arabic is activated. In Odoo 17 and 18 only the Saudi localization installed it automatically; Kuwait companies could install it themselves."
  - q: "Why do Arabic letters show as squares in my Odoo PDF?"
    a: "The PDF engine could not find a font with Arabic letters. On Odoo Online and Odoo.sh this is handled by Odoo. On your own server, install an Arabic font and Odoo's supported wkhtmltopdf version, then print a test invoice."
  - q: "Are quotations and purchase orders bilingual too?"
    a: "Not in the standard layouts. The GCC modules cover invoice documents and Point of Sale receipts only. Quotations, sales orders, purchase orders and delivery slips print in the contact's language. For both languages on the same page you need a Studio change or a custom report."
  - q: "Do I have to translate my product names?"
    a: "Yes, if you want Arabic names on documents. The bilingual invoice prints the product's Arabic and English names from Odoo's translations. If a product has no Arabic name, only the English name appears."
---

Most Kuwait and GCC companies need Arabic in Odoo for two reasons: customers and government bodies expect Arabic invoices, and some staff prefer to work in Arabic. Odoo handles both in standard, but **not every document is bilingual**, and a few setup details decide whether your Arabic output looks professional or broken.

We checked Odoo's own source code for versions 17 to 20 and its documentation so you know exactly what is standard and what needs work.

## Does Odoo support Arabic?

**Yes. Arabic is a standard Odoo language with right-to-left direction.**

| Need | Standard in Odoo? | Where |
|---|---|---|
| Arabic interface, right-to-left | Yes | Settings > Languages, then each user's profile |
| Arabic invoice and credit note | Yes | Set the customer's language to Arabic |
| Arabic and English on one invoice | Yes, GCC invoice module | Accounting settings > Gulf Cooperation Council Format (Odoo 19 and 20) |
| Arabic product names | Yes, as translations | The language button on the product name field |
| Arabic chart of accounts | Yes for Kuwait, Saudi Arabia, UAE and other GCC charts | Comes with the localization |
| Arabic financial reports | Yes, in the user's language | Run the report while working in Arabic |
| Arabic and English on a POS receipt | Yes, GCC Point of Sale module | Point of Sale settings > Gulf Cooperation Council Format |
| Bilingual quotation, purchase order, delivery slip | No | Studio or a custom report |
| Arabic website | Yes | Website translation, with right-to-left pages |

Users pick their own language. One accountant can work in Arabic while a colleague works in English on the same database.

## How do I turn on Arabic in Odoo?

**Add Arabic once, then each user chooses it in their profile.**

1. Go to Settings and click **Add Languages** in the Languages section, or click the globe next to the Language field in your profile. Choose Arabic and click Add ([Odoo documentation](https://www.odoo.com/documentation/19.0/applications/general/users/language.html)).
2. Each user opens **My profile** and selects Arabic. An admin can do this for others under Settings > Manage Users > Preferences.
3. Set the **Language** on each customer and supplier. Odoo sends documents and emails in the contact's language.

Odoo stores Arabic as a right-to-left language, so the menus, forms and lists flip when a user switches. **If you host Odoo yourself from source**, Odoo's install guide says the `rtlcss` package is required for right-to-left languages; without it the screens stay left-to-right ([Odoo source install](https://www.odoo.com/documentation/19.0/administration/on_premise/source.html)). Odoo Online and Odoo.sh handle this for you.

## How does the bilingual Arabic/English invoice work?

**Odoo's Gulf Cooperation Council invoice module prints Arabic as a second language on invoice documents.**

The module (technical name `l10n_gcc_invoice`) is part of standard Odoo. Its description says it "adds Arabic as a secondary language" on invoices, credit notes, debit notes, vendor bills and refund bills. What it prints in both languages:

| Part of the invoice | What you get |
|---|---|
| Title | Invoice / فاتورة, Credit Note / إشعار دائن, and draft or cancelled titles |
| Column headers | Description, quantity, price, tax, amount in both languages |
| Product lines | The product's English and Arabic names, one under the other |
| Payment terms | Both language versions of the terms note |
| Amount in words | A second line in Arabic, if amount in words is enabled |
| Payment reference | In both languages |

The second language is automatic: **if the invoice is in English, Arabic is added; if the invoice is in Arabic, English is added.** The main language follows the customer's language.

### What changed between Odoo versions

| Version | Who gets the module | How it switches on |
|---|---|---|
| Odoo 17 and 18 | Installed automatically with the Saudi localization; other GCC companies install it themselves | Once installed, GCC companies use the Arabic/English layout |
| Odoo 19 | Installed with every GCC localization: Kuwait, Saudi Arabia, UAE, Qatar, Bahrain, Oman. Arabic is activated on install | Accounting settings > **Gulf Cooperation Council Format** |
| Odoo 20 | Same as Odoo 19 | Same setting; the GCC layout applies to every company in a GCC country |

We read this from the module's code in each version on [Odoo's GitHub](https://github.com/odoo/odoo/tree/19.0/addons/l10n_gcc_invoice). In Odoo 17 to 19, UAE and Saudi companies without a VAT number fall back to the normal layout. If you are on Odoo 17 or 18 and want this, it is one more reason to [plan your upgrade](/blog/upgrade-to-odoo-20).

**Bilingual is not the same as e-invoicing compliant.** Saudi invoices also need ZATCA clearance or reporting, and UAE invoices will need an accredited provider from 2027. See our guides to [Odoo ZATCA Phase 2](/blog/odoo-zatca-phase-2-integration) and [UAE e-invoicing in Odoo](/blog/uae-e-invoicing-odoo). Kuwait has no VAT, so a Kuwait invoice needs the right content, not a tax clearance.

## Why do Arabic product names not appear on my invoice?

**Because the product has no Arabic translation.** The bilingual invoice reads the product name in English and in Arabic from Odoo's translations. If nobody entered the Arabic name, only English prints.

- Open a product and click the language button next to the name to add the Arabic name.
- For hundreds of products, export the products with their name, switch your user to Arabic, then import the Arabic names. Test with ten products first.
- Do the same for payment terms, taxes shown on invoices, units of measure and invoice notes, or those lines stay in English.
- Keep model numbers short. Odoo's GCC module adds extra spacing where a number meets Arabic text so the two do not run together, but long mixed codes still read badly in a right-to-left line.

## Which documents stay in one language?

**Everything except invoices and Point of Sale receipts.** We checked the code: the GCC invoice module changes only the invoice report, and a separate GCC Point of Sale module (`l10n_gcc_pos`), installed automatically when you have Point of Sale and the invoice module, adds Arabic as a second language on receipts.

| Document | Standard output | To make it bilingual |
|---|---|---|
| Invoice, credit note, debit note, vendor bill, refund | Bilingual with the GCC setting | Standard |
| Quotation and sales order | Customer's language only | Studio or custom report |
| Purchase order and request for quotation | Supplier's language only | Studio or custom report |
| Delivery slip | Customer's language only | Studio or custom report |
| Point of Sale receipt | Bilingual with the GCC setting in Point of Sale | Standard |
| Payslip | One language | Custom report |

Many Kuwait companies only need the invoice bilingual and send quotations in one language. If your customers ask for bilingual quotations too, decide that before go-live. Using Studio on Odoo Online moves you to Odoo's Custom plan, and custom report modules are not accepted on Odoo Online, so check your hosting first. Our [Odoo customization cost guide](/blog/odoo-customization-cost) explains the options.

## Can Odoo show financial reports in Arabic?

**Yes. Reports appear in the language of the user running them.**

- **Account names:** the Kuwait chart of accounts in Odoo 20 ships with an Arabic name for each account. The Saudi, UAE, Qatar, Bahrain and Oman charts include Arabic names too.
- **Check the translations.** Some are literal. In Odoo 20's Kuwait chart, "End of Service Provision" is translated as حكم نهاية الخدمة, where an accountant would write مخصص مكافأة نهاية الخدمة. Rename any account whose Arabic name is wrong before your auditor sees it.
- **Report lines** such as the profit and loss and balance sheet headings follow Odoo's Arabic translation.
- **Statutory accounts:** Kuwait companies filing on the Qayd platform need IFRS statements in its format, which is a separate step. See our [Qayd XBRL guide](/blog/kuwait-qayd-xbrl-financial-statements-2027).

For the rest of the Kuwait setup, such as three-decimal dinars, no VAT and end-of-service accounts, see [Odoo accounting in Kuwait](/blog/odoo-accounting-kuwait).

## Why do Arabic letters print as squares?

**The PDF engine cannot find a font with Arabic letters.** This happens on self-hosted servers, not on Odoo Online or Odoo.sh.

1. Install an Arabic font on the server, for example a Noto Arabic font.
2. Install the wkhtmltopdf version Odoo's install guide specifies (0.12.6 with patched Qt). It is not installed through pip.
3. Restart Odoo and print a bilingual invoice, a long product name and an amount in words.
4. If the output differs between servers, check which fonts are installed on each one.

## Arabic in Odoo: setup checklist

1. Arabic added, and the right users switched to Arabic.
2. Self-hosted: `rtlcss`, wkhtmltopdf and an Arabic font installed.
3. GCC localization installed, and Gulf Cooperation Council Format switched on in Accounting (Odoo 19 or 20) and in Point of Sale if you use it.
4. Language set on every customer and supplier.
5. Arabic names for products, payment terms, units and invoice notes.
6. Arabic account names reviewed by your accountant.
7. Company name, address and logo checked in both languages.
8. A test invoice, credit note and vendor bill printed and checked by an Arabic reader.
9. Decided which other documents must be bilingual, and how.
10. Saudi or UAE entity: e-invoicing handled separately.

## How MFY Innovatech helps

MFY Innovatech is an Odoo partner working with companies in Kuwait, Saudi Arabia, the UAE, Qatar and Bahrain. Our team is bilingual: we set up Arabic and the GCC invoice, load Arabic product names, review the Arabic chart of accounts, and build bilingual quotations, delivery slips or receipts where you need them. See our [Odoo partner page](/odoo-partner-kuwait) and [ERP services](/services/erp-implementation), [send us a sample invoice](/contact), or message us on WhatsApp at +965 5566 3826.

### Sources

- Odoo: [Change languages](https://www.odoo.com/documentation/19.0/applications/general/users/language.html), [Source install](https://www.odoo.com/documentation/19.0/administration/on_premise/source.html) (rtlcss, wkhtmltopdf)
- Odoo source code: [GCC invoice module, Odoo 19](https://github.com/odoo/odoo/tree/19.0/addons/l10n_gcc_invoice), [Odoo 20](https://github.com/odoo/odoo/tree/20.0/addons/l10n_gcc_invoice), [GCC Point of Sale module, Odoo 20](https://github.com/odoo/odoo/tree/20.0/addons/l10n_gcc_pos), [Kuwait localization, Odoo 20](https://github.com/odoo/odoo/tree/20.0/addons/l10n_kw)

Facts checked on 22 December 2026 against Odoo 17, 18, 19 and 20.
