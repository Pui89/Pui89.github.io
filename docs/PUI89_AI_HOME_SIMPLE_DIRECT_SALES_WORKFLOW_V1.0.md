# PUI89 AI HOME — Simple Direct-Sales Operating Workflow

**Status:** MVP design and repository implementation for lead tracking. Live customer intake and all transaction services remain closed until their release gates pass.

## Goal

Make it easy for a household or organisation anywhere in the world to express interest, while PUI89 keeps one clear customer record and owns the direct customer relationship. Avoid paid CRM subscriptions and unnecessary sales intermediaries.

## Customer journey

1. **Discover:** customer reaches the official PUI89 AI HOME page from search, YouTube, social media, a referral or a campaign link.
2. **Express interest:** once the live intake is verified and opened, customer submits country, customer type, intended use, estimated quantity and only the contact details needed for the requested follow-up.
3. **PUI89 reviews:** one private Google Sheet holds the lead and its source attribution. PUI89 reviews and contacts the customer directly.
4. **Quote and order later:** only after product, price, capacity, legal, delivery, cancellation/refund and payment readiness are verified may PUI89 activate quotation and order steps.
5. **After-sales later:** product registration, warranty, repair, spare parts and service history are a separate release phase.

No distributors, agents, resellers, brokers or third-party sales marketplaces. Payment providers, banks, couriers, customs brokers and local service contractors may be operational vendors; PUI89 remains the seller and owns customer contracts and warranty decisions.

## One-sheet CRM

Use the private `Interest` tab as the single source of truth. Do not create multiple spreadsheets or copy customer details into public repositories.

| Field | Purpose |
|---|---|
| Submitted at / Country / Customer type / Intended use | Understand the lead |
| Interested quantity / Interest type | Understand buying intent |
| Email (optional) / Consent / Language | Permitted direct follow-up |
| Source channel / UTM source / medium / campaign / content / term | Understand acquisition source |
| Referrer / Landing page | Understand entry path |
| Lead status | Simple pipeline stage |
| Follow-up due / Assigned owner / Last contact date | Prevent missed follow-ups |
| Sales outcome | Record closure reason |

Customer-submitted data cannot set internal lead status, owner, contact history or sales outcome. New leads start as `NEW`.

## Simple status vocabulary

- `NEW`: received, not reviewed.
- `REVIEW`: review country, customer type, use case and quantity.
- `FOLLOW_UP`: direct contact is required.
- `WAITING_PRODUCT`: customer wants a notification when AI HOME is ready.
- `READY_FOR_QUOTE`: prepare to quote only after an approved price and commercial process exist.
- `CLOSED_NO_ACTION`: duplicate, invalid, withdrawn or no further action.

Daily handling: review NEW → assign an owner → set a follow-up date if needed → contact directly → record the date and outcome → update status. Do not collect unnecessary personal or sensitive information.

## Acquisition links

Use tagged links for campaign measurement, for example:

```text
https://pui89.github.io/home.html?utm_source=youtube&utm_medium=video&utm_campaign=ai_home_intro
https://pui89.github.io/home.html?utm_source=linkedin&utm_medium=organic&utm_campaign=ai_home_intro
```

The backend accepts UTM/source fields when the live form is connected. Attribution remains blank when the source is unknown; do not infer it from country or customer type.

## Release gates — do not bypass

1. Run automated regression tests.
2. Run the isolated owner-authorised Apps Script live smoke test in a disposable project.
3. Verify the intended production Apps Script deployment and exact `/exec` endpoint.
4. Verify a real synthetic submission is written to the private sheet and privacy/sharing settings are correct.
5. Publish a privacy notice covering purpose, access, retention and deletion requests.
6. Only then enable the public interest form and verify EN/TH end-to-end.

The current website CTA is not a live registration form. It must remain clearly marked closed until these gates are passed.

## Not included in this MVP

No checkout, price calculation, quote PDF, contract signing, payment collection, tax invoice/receipt, shipping integration, automated marketing emails, warranty claims, repair tickets or spare-parts store. Do not describe these as active services. Build them only when product and operational readiness justify them.

## Free-first operating model

- Official static website for product information and discovery.
- Google Apps Script + private Google Sheets for the initial intake/lead tracker, subject to owner authorisation and live verification.
- GitHub repository for source code, tests and public technical documentation only; never store customer records or spreadsheet credentials there.
- No paid CRM, paid API, cloud server or subscription is required by this design.
