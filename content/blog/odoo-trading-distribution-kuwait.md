---
title: "Odoo for Trading and Distribution Companies in Kuwait: Inventory, Pricelists, Imports, KNET and Delivery"
seoTitle: "Odoo for Trading Companies in Kuwait: Inventory to KNET"
description: "How Odoo runs a Kuwait trading or distribution company: warehouses, lots and expiry, customer pricelists, imports and landed costs, KNET and delivery."
summary: "Odoo covers what a Kuwait trading or distribution company needs in standard: several warehouses, lots, serial numbers and expiry dates, reordering rules, customer pricelists in KWD with quantity breaks, purchasing in USD, EUR or AED with landed costs for freight and customs, and three-decimal dinar accounting. Odoo 20 adds KNET as a standard payment method through Amazon Payment Services for online payments. What needs work: Odoo has no standard connector for local Kuwaiti couriers or for KNET card terminals at a shop counter, and van sales need configuration. Start with inventory, purchasing, sales and accounting, then add the website, Point of Sale and courier links."
date: "2026-12-23"
author: "Maryam Mehboob"
category: "Odoo ERP"
tags: ["Odoo", "Kuwait", "Trading company", "Distribution", "Inventory", "Wholesale", "KNET", "Landed costs"]
faqs:
  - q: "Is Odoo good for trading companies in Kuwait?"
    a: "Yes, for most importers, wholesalers and distributors. Inventory, purchasing, sales, pricelists, multi-currency and accounting are standard, and Odoo's Kuwait package sets up the chart of accounts and three-decimal dinars. Plan extra work for local courier links, KNET card terminals and any bilingual documents beyond invoices."
  - q: "Can Odoo handle imports in USD or EUR and sell in KWD?"
    a: "Yes. Purchase orders and vendor bills can be in any active currency, Odoo can update exchange rates automatically, and sales and pricelists stay in KWD. Odoo records the exchange difference when you pay the supplier."
  - q: "How does Odoo add freight and customs to product cost?"
    a: "With landed costs. You record freight, insurance, customs duty and clearing charges against the receipt and Odoo spreads them across the products by quantity, value, weight or volume, so your margins use the real landed cost."
  - q: "Does Odoo accept KNET?"
    a: "For online payments, yes: Odoo 20 lists KNET as a standard payment method of its Amazon Payment Services provider, for Kuwait and KWD. Earlier versions need a payment provider module from a gateway. For KNET card machines at a counter, Odoo's Point of Sale has no standard terminal connector, so the payment is recorded as KNET and reconciled with the bank settlement."
  - q: "Can Odoo connect to Kuwaiti delivery companies?"
    a: "Not in standard. Odoo's shipping connectors include DHL Express, FedEx and UPS worldwide, but no local Kuwaiti courier. Local delivery is set up as delivery methods with zone or weight prices, and a courier's own system can be connected through its API with a custom integration."
  - q: "How long does an Odoo project take for a distributor?"
    a: "A focused first phase covering inventory, purchasing, sales and accounting typically takes 8 to 14 weeks, depending on the number of warehouses, products and integrations. Our published US distributor case went live in 10 weeks."
---

Trading and distribution is the most common kind of business we meet in Kuwait: importers, wholesalers, FMCG and food distributors, building materials, spare parts and medical supplies. Most of them run on a mix of an old accounting system, Excel stock sheets and WhatsApp orders. **Odoo fits this kind of business well, but a few Kuwait-specific pieces decide whether the project goes smoothly.**

This guide maps a trading company's day to Odoo, and says plainly what is standard and what needs work. We checked Odoo's documentation and its source code for version 20.

## What does a Kuwait trading company need from an ERP?

**Stock you can trust, prices per customer, true landed cost, and dinars to three decimals.**

| Need | In standard Odoo? | Notes |
|---|---|---|
| Several warehouses and locations | Yes | Main store, showroom, cold room, a free-zone or Shuwaikh port store |
| Lots, serial numbers, expiry dates | Yes | Essential for food, pharma and medical; first-expiry-first-out removal |
| Reordering rules (min/max) | Yes | Purchase orders suggested automatically |
| Barcode scanning | Yes, Barcode app (Enterprise) | Works on Android scanners and phones |
| Customer pricelists in KWD | Yes | Per customer group, quantity breaks, dates, promotions |
| Purchasing in USD, EUR, AED, CNY | Yes | Exchange differences recorded automatically |
| Freight, customs and clearing in product cost | Yes, landed costs | Split by quantity, value, weight or volume |
| Three-decimal KWD accounting | Yes, Kuwait package | Chart of accounts with Arabic names |
| Online KNET payments | Yes in Odoo 20 | Through Amazon Payment Services |
| KNET card machines at the counter | No standard connector | Record as KNET, reconcile with settlement |
| Local courier links | No standard connector | Delivery methods, or a custom API link |
| Van sales | Configuration | Vehicle as a warehouse, Odoo mobile for orders |

## Inventory: warehouses, lots and expiry

**Set up the warehouses and locations you really have, and track lots where a recall or expiry matters.**

- **Warehouses and routes.** Each warehouse can receive in one, two or three steps (receive, quality check, put away) and deliver in one, two or three steps (pick, pack, ship). Most Kuwait distributors start with two-step delivery: pick, then deliver.
- **Lots and expiry.** Odoo's expiry module records best-before and removal dates per lot and can remove stock first-expiry-first-out. For food and medical products this is the feature that replaces the Excel expiry sheet.
- **Reordering rules.** A minimum and maximum per product and warehouse lets Odoo suggest purchase orders. In our published [US distributor case study](/blog/us-distributor-quickbooks-to-erp-case-study), reorder rules ended up generating 90% of purchase orders.
- **Dropshipping.** If a supplier ships straight to your customer, Odoo creates the purchase order from the sales order without the goods touching your store.
- **Valuation.** Choose FIFO or average cost per product category before go-live; changing later is possible but messy.

## Pricelists: one product, many prices

**Odoo pricelists handle the pricing that usually lives in a salesperson's head.**

- Different price lists for wholesale, retail, key accounts and government customers.
- Quantity breaks: one price for 1 to 9 cartons, another for 10 or more.
- Date-limited promotions, for Ramadan or a supplier campaign.
- Prices based on cost plus a margin, so a new landed cost moves the selling price.

Keep KWD as the pricelist currency for local customers, and add a USD or AED pricelist only for export customers.

## Imports: multi-currency purchasing and landed cost

**Buy in the supplier's currency, sell in dinars, and let landed costs give you the real margin.**

1. Create the purchase order in USD, EUR, AED or CNY. Odoo can update exchange rates daily from a rate service; agree with your accountant which source to use, or enter the Central Bank of Kuwait rate yourself.
2. Receive the goods into the warehouse.
3. Record the **landed costs**: sea or air freight, insurance, customs duty, clearing agent and port charges. Most imports into Kuwait carry customs duty under the GCC common tariff; confirm the rate for your goods with your clearing agent.
4. Odoo spreads those costs across the products in the shipment, so stock value and margins use the true cost.
5. When you pay the supplier, Odoo posts the exchange gain or loss.

Without landed costs, a trading company that imports most of its goods is pricing on supplier cost alone, which overstates margin.

## Sales: orders from WhatsApp, the website and the field

**Get every order into Odoo, whatever channel it comes from.**

- **WhatsApp orders** are still the norm. Odoo can send quotations and invoices by WhatsApp; turning an incoming chat into an order is a process decision. See [ERP integrations in Kuwait](/blog/erp-integrations-kuwait-knet-banks-ecommerce).
- **B2B portal or webshop.** Odoo's website and eCommerce use the same products, stock and pricelists, so a key account sees its own prices.
- **Van sales.** A vehicle can be set up as a warehouse location so stock is tracked per van, with orders and invoices from the Odoo mobile app. Cash and credit-limit rules need careful configuration.
- **Credit control.** Customer credit limits and payment terms in KWD, with overdue reminders.

## KNET and payments

**Odoo 20 accepts KNET online as standard; card machines at a counter still need a manual step.**

We checked the code: Odoo 20's **Amazon Payment Services** provider lists **KNET** as a payment method for Kuwait in KWD, alongside Benefit for Bahrain, mada for Saudi Arabia, NAPS for Qatar and OmanNet. In Odoo 19 the same provider offered cards only. On earlier versions, KNET reaches Odoo through a gateway's own module or a third-party connector; see our [KNET integration guide](/blog/knet-payment-gateway-integration-kuwait).

At a shop counter or showroom, the KNET card machine usually comes from your bank. Odoo's Point of Sale supports terminals from Adyen, Stripe, Worldline, Viva and others, but **none for KNET terminals**. Set up a KNET payment method in Point of Sale and reconcile it against the bank's daily settlement.

## Delivery: your own drivers and couriers

**Odoo's shipping connectors are international; local delivery needs setup.**

Odoo's documentation lists shipping connectors for DHL Express, FedEx, UPS and Envia worldwide, and others for the US, Europe, India and Australia. **There is no standard connector for local Kuwaiti couriers.** Practical options:

- **Own drivers:** delivery methods with prices by area or weight, delivery slips and proof of delivery in Odoo.
- **Local courier:** if it has an API, a custom integration can create shipments and pull tracking; if not, a daily export.
- **International shipments:** the DHL, FedEx or UPS connector prints labels from Odoo.

## Accounting and reports for a trader

**The Kuwait package gives you the chart of accounts and three-decimal dinars; the rest is reports you actually read.**

- Gross margin by product, brand, customer and salesperson.
- Aged receivables and payables in KWD.
- Stock valuation that matches the balance sheet.
- Bank reconciliation for each Kuwaiti bank account.
- Year-end statements ready for your auditor and for MOCI's Qayd platform; see our [Qayd XBRL guide](/blog/kuwait-qayd-xbrl-financial-statements-2027).

See [Odoo accounting in Kuwait](/blog/odoo-accounting-kuwait) for three-decimal dinars, end-of-service and the Kuwait chart of accounts.

## A sensible first phase

**Go live on the core first; add channels once stock and accounting are right.**

| Phase | Scope | Typical length |
|---|---|---|
| 1 | Inventory, purchasing, sales, pricelists, accounting, landed costs | 8 to 14 weeks |
| 2 | Barcode, B2B portal or webshop, KNET online, reports | 4 to 8 weeks |
| 3 | Point of Sale, van sales, courier integration, payroll | As needed |

Data to prepare: product list with barcodes, units and cartons; opening stock per warehouse and lot; customer list with pricelists and credit limits; supplier list with currencies; open orders and balances. See [how to migrate to Odoo](/blog/how-to-migrate-to-odoo) and [Odoo implementation cost in Kuwait](/blog/odoo-implementation-cost-kuwait-gcc).

## Checklist for Kuwait traders

1. Warehouses and locations drawn as they really are.
2. Products with units, cartons, barcodes and lot or expiry tracking where needed.
3. Valuation method chosen per category.
4. Pricelists per customer group, with quantity breaks.
5. Supplier currencies and the exchange rate source agreed with your accountant.
6. Landed cost types: freight, insurance, customs, clearing.
7. KNET online route chosen for your Odoo version, and a KNET counter payment method.
8. Delivery method for own drivers, and courier plan.
9. Credit limits and payment terms.
10. Reports agreed: margin, stock value, receivables.

## How MFY Innovatech helps

MFY Innovatech is an Odoo partner working with trading and distribution companies in Kuwait and the GCC. Our team maps your warehouses, pricelists and import costs, migrates your products and opening stock, sets up KNET and delivery, and trains your store and sales teams in Arabic or English. See our [Odoo partner page](/odoo-partner-kuwait) and [ERP services](/services/erp-implementation), [send us your product count and warehouses](/contact), or message us on WhatsApp at +965 5566 3826.

### Sources

- Odoo documentation: [multi-currency](https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started/multi_currency.html), [third-party shipping connectors](https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/inventory/shipping_receiving/setup_configuration/third_party_shipper.html), [Amazon Payment Services](https://www.odoo.com/documentation/19.0/applications/finance/payment_providers/amazon_payment_services.html)
- Odoo source code, version 20: [Amazon Payment Services payment methods](https://github.com/odoo/odoo/tree/20.0/addons/payment_aps), [landed costs](https://github.com/odoo/odoo/tree/20.0/addons/stock_landed_costs), [expiry dates](https://github.com/odoo/odoo/tree/20.0/addons/product_expiry), [Kuwait localization](https://github.com/odoo/odoo/tree/20.0/addons/l10n_kw)

Facts checked on 23 December 2026 against Odoo 19 and 20.
