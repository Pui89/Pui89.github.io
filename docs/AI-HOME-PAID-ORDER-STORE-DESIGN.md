# PUI89 AI HOME — Official Store Deferral & Launch Gates

**Decision date:** 30 December 2026  
**Current state:** PRODUCT DEVELOPMENT / PRE-EVT  
**Store state:** DEFERRED — NOT AN ACTIVE STORE  
**Physical prototype:** NOT BUILT  
**Orders and payments:** NOT ACCEPTED

## 1. Product-first decision

PUI89 AI HOME is still in engineering development. The physical prototype has not been built. The immediate priority is to close the controlled Rev X1 engineering baseline, authorise and build a supervised prototype only after the engineering gates pass, and then complete prototype verification.

The ai-home-store-preview.html page is therefore a **product-development information page only**. It must not be presented as an official store, sales offer, order form, reservation system or payment service. It collects and transmits no customer data and has no checkout.

Do not spend effort implementing live ordering, payment, customer accounts, order tracking or fulfilment integrations before prototype validation and commercial readiness. The prior storefront proposal is retained as a future architecture reference, not an implementation authorisation.

## 2. Intended future brand experience

When the launch gates pass, the future **PUI89 AI HOME Official Store** will be integrated directly into the main PUI89 brand website: https://pui89.github.io/. It will be a single-brand official manufacturer-style experience, not a third-party marketplace or standalone marketplace storefront.

Future information architecture:
- Product: approved product description, real prototype photographs, validated specifications and limitations.
- Order Now: made-to-order order creation and payment, enabled only after all release gates.
- My Orders: customer order lookup and status.
- Shipping: carrier and tracking information.
- Support: manuals, warranty, returns and after-sales information.

Do not publish unverified price, availability, delivery date, certification, coverage, performance or manufacturing claims.

## 3. Launch sequence and hard gates

### Gate A — Rev X1 engineering closure (current priority)
- Reconcile the native CAD source, linked dependencies, revision history, STEP exports and drawings.
- Verify dimensions, assembly instances, clearances, cable routing, service access, mass budget and centre-of-gravity inputs.
- Select exact components only from primary manufacturer evidence.
- Verify non-China country of origin, manufacturing site, ownership/control and supply-chain eligibility for every component and material.
- Close electrical/power, battery, drive/braking, sensors/signals, camera privacy, software interfaces and independent safety controls.
- Define repeatable test protocols, acceptance thresholds, risk controls and evidence records.

**Exit:** controlled engineering package suitable for a formal EVT readiness decision. This does not itself mean the prototype exists or that manufacturing is authorised.

### Gate B — Physical prototype and verification
- Authorise one supervised prototype build only after the EVT readiness review approves the package.
- Record actual as-built configuration, deviations, component traceability and measured mass/dimensions.
- Execute bench and controlled indoor tests; correct defects and repeat failed tests.
- Verify mobility, stopping, stability, battery/electrical/thermal behaviour, sensor faults, privacy shutter, emergency stop, recovery and serviceability.

**Exit:** a documented prototype test report and an explicit engineering decision on remaining risks. No certification or production readiness is implied.

### Gate C — Commercial and fulfilment readiness
- Verify final non-China BOM, suppliers, actual unit cost, lead times and confirmed build/QA/fulfilment capacity.
- Establish the price, supported destination countries, currencies, taxes/duties/shipping treatment and delivery estimates.
- Confirm legal/business eligibility for a payment provider and international sales.
- Publish market-reviewed cancellation, refund, warranty, returns, privacy and consumer terms.
- Complete secure backend, transactional capacity reservation, payment webhook verification, idempotency, order audit trail, customer notifications and shipping integration.
- Test successful/failed payments, duplicate webhooks, cancellations, refunds, capacity exhaustion, data access and end-to-end fulfilment.

**Exit:** documented approval to open a controlled sales pilot. Never accept more paid orders than verified capacity can fulfil.

## 4. Future customer-visible order statuses

Keep customer-facing status simple:
1. Pending Payment
2. Order Confirmed
3. In Production
4. Shipping
5. Delivered

Exceptional cases such as cancellation, delay or refund are communicated only when applicable. Detailed internal production and payment events may exist behind the scenes but should not clutter the customer-facing tracker.

## 5. Made-to-order business policy (future, not active)

The intended model remains pay-first, made-to-order production, with no speculative finished-goods stock. Payment may only be enabled after the actual production cost, non-China sourcing, capacity, delivery terms, refund rights, payment-provider eligibility and secure system have been verified. A customer must not be charged against unconfirmed production capacity.

The model does not require a guaranteed fixed delivery date before payment, but it does require clear made-to-order disclosure and a responsible delivery estimate when one can be assessed. Customers must receive status updates. If a paid order cannot be fulfilled under the disclosed policy, the customer must be notified and refunded appropriately.

## 6. Technical separation

- GitHub Pages is a public presentation layer; it must never contain payment secrets or decide that a payment succeeded.
- The existing Google Apps Script Global Interest endpoint is not an order/payment backend and must remain separate.
- A future paid-order system requires a server-side API, transactional database, authenticated payment-provider webhooks, server-side capacity reservation, access controls, audit logs and tested refund/reconciliation processes.
- No customer data should be collected by this development preview.

## 7. Current status

| Item | Status |
|---|---|
| Product development page | Preview only |
| Official brand store | Deferred |
| Physical prototype | Not built |
| Verified production BOM / cost | Not verified |
| Confirmed suppliers / capacity | Not verified |
| Final price / delivery terms | Not set |
| Payment provider / eligibility | Not selected / verified |
| Live checkout / order database | Not implemented |
| Order tracking / shipping integration | Not implemented |
| Global sales launch | Not authorised |

**Decision:** keep the development page non-transactional. Complete Rev X1 engineering, then build and validate the physical prototype. Only after that should the PUI89 AI HOME Official Store be implemented and integrated into the main PUI89 brand website.