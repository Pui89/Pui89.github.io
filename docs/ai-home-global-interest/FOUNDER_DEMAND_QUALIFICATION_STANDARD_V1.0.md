# PUI89 AI HOME — Founder Demand Qualification & Batch Decision Standard

**Status:** Development specification; not a public privacy notice, sales offer, order, reservation, pre-order, or production authorization.  
**Applies to:** Global Interest intake and founder-only demand review.  
**Operating model:** Direct-to-customer only. PUI89 remains the seller and owns the customer relationship.  
**Cost rule:** Use the existing free GitHub Pages + Google Apps Script + private Google Sheets design. No paid CRM, ads, CAPTCHA vendor, paid API, deposit, payment, or purchase is introduced.

## 1. Founder objective

Measure the number of identifiable, credible prospective buyers and the total number of AI HOME units they say they intend to buy, by country and customer group. Do not confuse website traffic, survey responses, expressions of interest, or stated intent with orders or revenue.

The primary demand metric is:

**Qualified stated demand (units) = sum of the quantity stated by each unique, qualified prospective buyer.**

Always report the number of unique leads and the number of units separately. Never multiply a lead count by an assumed household quantity.

## 2. Evidence levels (never collapse them)

| Level | Definition | Counts in qualified unit demand? |
|---|---|---:|
| E0 — Anonymous reach | Page view, video view, click, social impression | No |
| E1 — Expression | Survey submitted with country and consent, without explicit purchase intent | No |
| E2 — Stated intent | Respondent explicitly says they want to buy directly from PUI89 when available | No, report separately |
| E3 — Quantity-stated intent | E2 plus a valid whole-number quantity | Provisional only |
| E4 — Qualified stated demand | E3 plus contact channel, customer type, intended use, target purchase timeframe, and a selected acceptable price/budget range; duplicate review completed | Yes, as stated demand only |
| E5 — Commercially confirmed | After a validated product, price, terms and lawful order process exist, the buyer confirms a real order under those terms | Only then report confirmed orders; still distinct from paid/fulfilled sales |

E4 is not a binding commitment, order, reservation, pre-order, proof of ability to pay, or guarantee of conversion. Email verification, if later implemented, proves control of an email address only—not willingness or ability to buy.

## 3. Required evidence for E4

A lead may be counted as E4 only when all are present and reviewed:

1. A unique lead record; duplicate or conflicting records are resolved manually.
2. Country/territory.
3. Customer type: homeowner/family, housekeeper/home caretaker, office/company, condominium/juristic person, or building management company.
4. Explicit direct-purchase intent (buy_when_available); organisation-information requests are tracked separately.
5. A positive whole-number quantity.
6. Purchase timeframe (e.g. within 0–3 months after launch, 4–6 months, 7–12 months, more than 12 months, or undecided).
7. Selected acceptable price/budget range. Do not infer willingness to pay from a free-text note.
8. Contact email or another explicitly consented response channel, where contact is needed to qualify.
9. Privacy notice and consent version accepted; controller/privacy release gates must be closed before public collection.
10. Founder/operator review of obvious duplicates, spam, impossible values and contradictory answers.

If any item is missing, classify below E4 and state the missing evidence. Never silently upgrade a lead.

## 4. Demand reporting rules

Report these separately:
- Total submitted records.
- Unique leads after manual duplicate review.
- E1 expressions.
- E2 stated-intent leads.
- E3 quantity-stated leads and their provisional unit total.
- E4 qualified leads and their qualified stated unit total.
- E5 commercially confirmed orders and units (must remain zero/not applicable until lawful ordering is actually enabled).
- Units by country, customer type, price range and timeframe.
- Unknown/missing values as their own category; never infer them.
- Data-quality exceptions, spam exclusions, duplicate exclusions and withdrawn/deleted records.

**Do not add E1/E2/E3 quantities into E4 totals.** A lead can appear in exactly one current evidence level. Keep raw submitted quantity visible for audit, but only E4 contributes to the qualified-demand headline.

When showing percentages, state the denominator. For example, “E4 leads / unique leads reviewed,” not “conversion rate” unless the population and observation window are defined.

## 5. Batch planning: demand is an input, not an automatic trigger

There is no universal minimum order quantity. Obtain written, non-binding capability information for small-batch engineering and production only after the technical and privacy release gates permit it. A factory's advertised prototype quantity is not proof it will accept PUI89's project.

Use these planning bands as decision prompts, not automatic authorisations:

| E4 qualified stated units | Founder action |
|---:|---|
| 1–4 | Continue validation; investigate whether a single engineering demonstrator is feasible without commitment |
| 5–9 | Ask shortlisted small-batch partners for non-binding feasibility/MOQ/NRE information only when approved |
| 10–19 | Compare a 5–10 unit pilot scenario and a smaller first delivery scenario; do not assume every lead converts |
| 20–49 | Model staged batches and capacity; do not build all units before confirmed demand |
| 50+ | Consider scale only after product, supplier, quality, regulatory and fulfilment gates close |

The number of units to build must never exceed a defensible, explicitly approved demand-backed quantity. Even then, apply a conservative conversion scenario and do not treat E4 as paid orders.

Before any paid commitment or production, verify at minimum: final validated product and safety, BOM/MPN/COO/ownership, supplier capacity, exact MOQ/NRE/setup cost, unit cost, test/quality plan, delivery schedule, warranty/returns, applicable regulatory obligations, cash-flow, lawful payment/refund terms and founder approval.

## 6. Direct-to-customer and no-payment boundary

- PUI89 sells directly to end customers. Do not solicit distributors, agents, resellers, brokers or marketplace sellers.
- “I want to buy when available” means an expression of future intent only.
- Do not accept money, deposits, refundable deposits, reservations, purchase orders, pre-orders or payments through the interest form.
- Do not promise a price, product availability, delivery date, certification, performance or warranty that has not been verified.
- An organisation asking for information is an organisational lead, not a purchase-intent unit.
- No manufacturing quantity is approved by survey results alone.

## 7. Founder review cadence

A lightweight weekly review is sufficient during early validation:

1. Review new submissions and consent/notice version.
2. Exclude obvious spam; do not delete ambiguous records without review.
3. Check duplicate emails/organisations manually; do not automatically merge people.
4. Assign evidence level and record why an E4 lead is or is not qualified.
5. Review qualified units by country, price and timeframe.
6. Record changes in a dated decision log.
7. Keep a count of withdrawals/deletion requests and honour the approved privacy process.
8. Revisit the product explanation and customer questions; do not manipulate respondents or imply the product is ready.

## 8. Current release gates and limitations

As of this specification:

- Repository mock tests do not prove a live Apps Script deployment or a real Google Sheets write.
- The production /exec endpoint, spreadsheet privacy/sharing and end-to-end persistence remain owner-verified gates.
- Actual data-controller identity, contact details, lawful bases, international-transfer review, retention and deletion process require completion before public intake.
- CAPTCHA and IP-based rate limiting are not implemented. Existing honeypot, validation, script lock and email cooldown are basic friction only.
- No automated duplicate detection, verified email OTP, automated deletion scheduler or automated abuse alert is claimed.
- The public EN/TH intake remains CLOSED until all release gates are evidenced and the owner explicitly authorises activation.
- No real customer personal data is to be used in tests.

## 9. Decision principle

**Count evidence, not optimism. Count units stated by qualified people, not traffic. Keep stated demand separate from confirmed orders. Build only after product readiness, economics, legal/privacy, supplier capacity and explicit founder approval are all established.**
