# Bluebird Café · Shift Desk

A portfolio-ready, fictional café operations demo by **Best Jeff Ever Creatives**. Designed to demonstrate the daily workflow of a small food-and-beverage business without exposing any actual client or business data.

## Try the demo

Download or clone this repository and open `index.html` in a modern browser. No build step, dependencies, account, or backend is required.

1. Open an Opening or Closing shift.
2. Add menu items, choose a demo payment method, and record an order.
3. Apply the optional 15% sample membership discount.
4. Check Inventory to see automatic stock movements or restock sample servings.
5. Close the shift and review sales, order count, discounts and payment totals.

## Features

- Responsive point-of-sale desk, sample menu filters, cart and recorded orders.
- Whole-peso calculations; optional member discount rounds the payable total upward.
- Stock validation before checkout and per-item inventory movements.
- Opening and closing shift controls; shift-scoped reports and payment breakdowns.
- Browser-local persistence with a reset option. No real payments, authentication, external APIs, tracking, customer data or staff records.

## Source layout

| File | Purpose |
| --- | --- |
| `index.html` | Interface and accessibility structure |
| `style.css` | Responsive visual design |
| `core.js` | Pure order, stock, shift, and reporting logic |
| `app.js` | Browser interface and local persistence |
| `test.js` | Business-rule regression tests |

Run `node test.js` with Node.js to verify the order, discount, stock and shift logic.

**Demo only:** all names, menu prices, quantities and transactions are fictional. This is a functional front-end prototype, not a secured multi-user or production POS. Do not enter real customer information, payment credentials, or confidential data.

© Best Jeff Ever Creatives. No real client assets or code included.
