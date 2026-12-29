# PUI89 AI HOME Store — Paid Order / Made-to-Order Design

**Status:** Architecture proposal; not a live checkout or payment system.  
**Business model:** Marketplace-style storefront and checkout experience, with made-to-order production after successful payment.  
**Sales scope:** Global; Thailand is not a target sales market under the current business direction.

## 1. Customer experience

1. Customer opens the AI HOME product page.
2. Customer selects the available configuration and quantity.
3. Customer enters delivery destination and contact details.
4. Store calculates and displays the currently supportable product price, shipping, taxes/duties treatment, currency, and applicable order terms.
5. Customer reviews the order summary and explicitly accepts the made-to-order, cancellation, refund, privacy, and delivery terms.
6. Customer pays through a supported payment provider's hosted checkout.
7. Only a verified successful payment creates a **PAID** order eligible for production planning. A browser redirect or screenshot is never proof of payment.
8. Customer receives an order number and can view order/payment/production/shipping status.
9. PUI89 schedules and manufactures against paid orders, then performs QA and dispatch.

The storefront should feel familiar to customers of large e-commerce marketplaces, but it is a single-brand PUI89 store, not a third-party marketplace.

## 2. Made-to-order policy

- Do not manufacture speculative finished-goods inventory.
- Manufacture against valid, paid customer orders.
- Do not accept payment for more units than the verified production capacity and material/supplier capacity can support.
- Capacity limits must be enforced server-side and reserved atomically at checkout/payment confirmation; never rely on a client-side stock counter.
- No fixed delivery date is required as a prerequisite to payment under the requested model. Before payment, clearly explain that the product is made to order and that production starts after payment confirmation. After payment, provide progress updates and a delivery estimate when it can be responsibly assessed.
- Cancellation, refund, delay, warranty, returns, customs, duties, and consumer-rights terms must be explicit and legally reviewed for each sales market before accepting live payments.
- If a payment succeeds but capacity cannot be reserved, do not silently queue an unbounded order: stop fulfillment, notify the customer, and issue a full refund under the published policy.

## 3. Order lifecycle

| State | Meaning |
|---|---|
| CHECKOUT_PENDING | Customer is entering checkout; no order is paid |
| PAYMENT_PENDING | Payment provider checkout started |
| PAID | Payment verified server-to-server; order is eligible for production planning |
| ORDER_CONFIRMED | Order details and capacity reservation confirmed |
| PRODUCTION_QUEUED | Awaiting a production slot |
| IN_PRODUCTION | Manufacturing started |
| QUALITY_INSPECTION | Product undergoing final QA |
| READY_TO_SHIP | QA passed and shipment prepared |
| SHIPPED | Carrier handoff recorded with tracking where available |
| DELIVERED | Delivery confirmed |
| CANCELLED | Order cancelled under the applicable policy |
| REFUND_PENDING | Refund requested/being processed |
| REFUNDED | Refund confirmed by payment provider |
| PAYMENT_FAILED | Payment failed or expired |

All transitions must be recorded in an append-only order event log with timestamps and actor/source.

## 4. Minimum data model

- **Order:** immutable order ID, created time, customer account/contact reference, destination, currency, item/configuration, quantity, item price, shipping/tax amounts, total, accepted terms version, order status.
- **Payment:** provider, provider payment/checkout ID, amount, currency, status, verified event ID, timestamps. Never store card numbers, CVV, or raw payment credentials.
- **Capacity reservation:** product/configuration, reserved quantity, capacity window, reservation state, source order ID.
- **Production job:** order ID, work-order ID, BOM/revision reference, production status, QA result, traceability/serial ID.
- **Shipment:** order ID, carrier, tracking reference, dispatch and delivery events.
- **Order events:** event ID, order ID, previous/new state, timestamp, source, safe metadata.

Collect only data needed to fulfill the order, comply with law, support the customer, and protect the transaction.

## 5. Payment and security requirements

- Use a payment provider that supports the intended countries, currencies, business/legal status, refunds, and required verification. Provider selection is **not yet made**.
- Use hosted checkout/tokenized payment pages; PUI89 must not handle raw card details.
- Confirm payments only through authenticated, signature-verified provider webhooks.
- Make webhook processing idempotent; duplicate events must not create duplicate orders or production jobs.
- Verify amount, currency, merchant account, order reference, and payment status server-side.
- Use HTTPS, strict input validation, rate limiting, CSRF protection where applicable, access controls, audit logs, and secret management.
- Do not place payment secrets or customer records in the public GitHub repository or static website JavaScript.
- The existing Google Apps Script Interest endpoint is not a payment backend and must not be repurposed as one.

## 6. Proposed architecture

- **Storefront:** PUI89 GitHub Pages product/store pages. Static pages may display product information and initiate checkout but must not hold secrets or determine payment success.
- **Order API:** a server-side component for checkout creation, order records, capacity reservations, provider webhook verification, and customer order status.
- **Database:** durable transactional database for orders, payment events, capacity reservations, production jobs, and audit history.
- **Payment provider:** hosted checkout plus signed webhooks; provider remains to be selected after eligibility and market review.
- **Operations view:** authenticated admin interface for paid orders, capacity, production, QA, refunds, and shipping.
- **Customer updates:** order confirmation and status notifications through a verified communication channel.

A static GitHub Pages site plus the current Apps Script endpoint alone is not sufficient for secure paid checkout, webhook verification, transactional capacity reservation, or production operations.

## 7. Release gates — no live payment until all pass

1. Confirm product configuration, sale price, taxes/shipping handling, warranty, cancellation/refund and consumer terms.
2. Verify production BOM, supplier provenance, real unit cost, lead-time assumptions, and manufacturing/QA capability.
3. Establish a conservative production capacity limit and test atomic reservation/release.
4. Select an eligible payment provider for PUI89's legal/business status and target countries.
5. Implement and test signed webhooks, idempotency, refunds, failed payments, chargebacks, and reconciliation.
6. Complete security, privacy, accessibility, and country-specific legal reviews.
7. Run end-to-end sandbox tests; then a controlled pilot only after all gates are approved.

## 8. Current status and boundary

- This document records the requested business model and proposed technical design.
- It does **not** activate checkout, collect payment, promise a delivery date, reserve a production slot, or represent AI HOME as commercially ready.
- The existing Global Interest form/Apps Script work is a separate interest-capture flow. It must not be labelled or treated as paid ordering.
- No payment provider, production capacity, verified production cost, final selling price, or live order database has been confirmed in this design task.
