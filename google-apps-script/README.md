# PUI89 AI HOME Global Interest — Google Apps Script

## Purpose
This Web App records expressions of interest only. It does **not** accept orders, reservations, pre-orders, or payments. The spreadsheet is created automatically on the first valid submission and is private to the deploying Google account. The system is a lightweight lead register, not a full sales platform.

## Supported request contracts

### Legacy HTML form (backward compatible)
Send URL-encoded form fields:
- `fullName` (optional; retained for older forms)
- `email` (optional)
- `country` (required)
- `role` (optional)
- `intendedUse` (optional)
- `purchaseIntent=yes` (optional; identifies a request to be notified when AI HOME is available; requires an email address)
- `privacyConsent=yes` (required)
- `companyWebsite` (honeypot; leave blank)

### JSON v2
Send `Content-Type: application/json`:
```json
{
  "fullName": "Example Name",
  "email": "person@example.com",
  "country": "Thailand",
  "role": "Home user",
  "intendedUse": "Indoor assistance",
  "price": "Expected price range",
  "purchaseTimeframe": "3_6_months",
  "decisionMakerRole": "decision_maker",
  "concern": "Privacy and safety",
  "note": "Optional comment",
  "lang": "en",
  "consent": "yes",
  "website": ""
}
```
The backend also accepts the bilingual website form's URL-encoded fields: `country`, `priceRange`, `primaryConcern`, `note`, `email` (optional), `language`, `privacyConsent=yes`, and `companyWebsite` (honeypot). For JSON, `priceRange` aliases `price`, `primaryConcern` aliases `concern`, `language` aliases `lang`, `name` aliases `fullName`, and `privacyConsent` aliases `consent`. Name and email are optional in the privacy-minimised survey; country and consent are required.

JSON responses use `{ "ok": true|false, "code": "..." }`. Form submissions receive a human-readable HTML response.

## Sheet behavior
- Script Property: `PUI89_AI_HOME_INTEREST_SHEET_ID`
- Tab: `Interest`
- Existing seven-column legacy sheets keep every original column in its original position. The legacy seventh `Record type` column is never relabeled as `Price interest`; new fields are appended to the right, and new submissions are written by header name. Existing rows are not rewritten or deleted.
- User-provided text is length-limited and escaped against spreadsheet formula injection. JSON request bodies are capped at 12,000 characters; form fields are individually length-limited.
- Every accepted lead receives a generated Lead ID, consent timestamp and privacy-notice version so the owner can trace which notice was accepted.
- Referrer and landing-page values are limited to HTTP(S) URLs and query strings/fragments are removed to avoid storing URL tokens or personal query parameters.
- Unknown acquisition attribution remains blank; the backend does not infer a source.
- Customer payloads cannot set internal status, assigned owner, follow-up date, contact history or sales outcome.
- A script lock serializes writes.
- If a configured spreadsheet cannot be opened, the script fails safely instead of silently creating a second spreadsheet.

## Founder demand qualification

Use [FOUNDER_DEMAND_QUALIFICATION_STANDARD_V1.0](../docs/ai-home-global-interest/FOUNDER_DEMAND_QUALIFICATION_STANDARD_V1.0.md) as the source of truth for distinguishing expressions, stated intent, quantity-stated intent, qualified stated demand and commercially confirmed orders. Only E4 qualified stated demand contributes to the qualified-unit headline; it is still not an order or guarantee. Review evidence and duplicates manually. Do not activate public intake until the privacy and live-integration release gates are closed.

## Purchase evidence and founder dashboard

Additional optional JSON / URL-encoded fields:
- `purchaseTimeframe`: `0_3_months`, `3_6_months`, `6_12_months`, `over_12_months`, or `not_sure`.
- `decisionMakerRole`: `decision_maker`, `joint_decision_maker`, `influencer`, `end_user`, `procurement`, or `other`.
- `interestedQuantity`: positive whole number; validated server-side.
- `priceRange`: customer-selected price/budget range, retained as stated without interpreting it as an accepted PUI89 selling price.

The backend derives submission evidence levels and never accepts a customer-supplied level or founder approval:
- E1: expression of interest without explicit purchase intent.
- E2: explicit direct-purchase intent with contact email.
- E3: E2 plus a stated positive quantity; units remain provisional.
- E4: not assigned automatically. A Founder must manually review identity/contact, duplicates, buyer role, country, quantity, timeframe, price range, consent and supporting context, then set `Founder review status` to `QUALIFIED`. The dashboard formula also requires all mandatory fields to be present.
- E5: not created by this intake; commercial orders must be tracked separately after a lawful, approved ordering process exists.

After the first valid test submission has created the private spreadsheet, the owner may run `setupPui89DemandDashboard()` manually in the Apps Script editor. It creates/refreshes a dedicated `Dashboard` tab with E1/E2/E3 record counts, provisional E3 units, E4 Founder-qualified lead/unit totals, and pending reviews. It does not publish the spreadsheet or activate public intake. Do not mark a lead QUALIFIED until the manual review and duplicate check are complete.

## Local automated regression tests

The dependency-free Node.js test harness uses only built-in modules and mocked Apps Script services. From the repository root, run:

```sh
node --test google-apps-script/tests/Code.test.js
```

The suite covers legacy form intake, JSON v2, alias fallback, required-field and email validation, malformed/oversized JSON, honeypot behavior, formula injection, legacy-sheet migration, lock contention, and inaccessible spreadsheet handling. These tests do not connect to Google or write to a real spreadsheet; a separate Apps Script runtime smoke test is still required.

## Required regression checks before deployment
- Start with a blank spreadsheet: first valid submission creates the expected headers and one row.
- Start with a legacy seven-column sheet (`Submitted at`, `Name`, `Email (optional)`, `Country`, `Role`, `Intended use`, `Record type`) containing old rows: migration appends new headers to the right, preserves all old values, and writes `Expression of interest only` under the `Record type` header.
- Submit the original legacy URL-encoded contract, the current bilingual website URL-encoded contract (`priceRange` / `primaryConcern` with no name or email), and JSON v2; verify all optional fields and aliases.
- Submit missing consent, invalid email, malformed JSON, oversized JSON, and a filled honeypot; verify no unintended row is written.
- Submit formula-like values beginning with `=`, `+`, `-`, or `@`; verify they are stored as text, not formulas.
- Verify an inaccessible configured spreadsheet fails safely and does not create a replacement.

## Deployment (manual; do not overwrite a live deployment without testing)
1. Open the existing Apps Script project.
2. Review and back up its current `Code.gs`.
3. Replace `Code.gs` with the source in this folder.
4. Save and run a controlled test in a separate test project/spreadsheet first.
5. Deploy as **Web app**, **Execute as: Me**. Choose access deliberately; public anonymous intake requires **Anyone**.
6. Verify both the legacy form request and JSON request, then update the website endpoint only after the tests pass.

A new Apps Script deployment or permission grant requires the owner's action. This repository change does not modify or deploy the live Google Apps Script project.

## Isolated live runtime smoke test (owner-run)

The repository also includes `LiveSmokeTest.gs`. This is an owner-run verification aid; ChatGPT cannot execute it against the owner's Google account. Run it only in a **fresh, disposable Apps Script test project**, never in the production project:

1. Create a separate Apps Script project and copy in the current `Code.gs` plus `LiveSmokeTest.gs`.
2. Confirm the test project's Script Properties do not contain `PUI89_AI_HOME_INTEREST_SHEET_ID`.
3. In the test project, set Script Property `PUI89_TEST_ENVIRONMENT` to the exact value `YES`. Deploy the test project as a Web App (Execute as: Me; choose access deliberately). Save its exact deployed `/exec` URL as Script Property `PUI89_TEST_WEB_APP_URL`. The helper checks for the test-environment marker on GET and aborts before sending any POST if the endpoint is not marked as a test deployment.
4. Run `runPui89LiveSmokeTest` manually from the Apps Script editor and approve the required Google permissions.
5. Inspect the execution log/result. A passing run checks the deployed GET response, deployed JSON POST, English and Thai URL-encoded form submissions, the legacy URL-encoded form, five marker-tagged real synthetic rows, private spreadsheet title/tab, Script Properties ID persistence, spreadsheet reuse, and absence of public/anyone-with-link sharing. The legacy compatibility row is also written with synthetic values; the disposable spreadsheet is trashed during cleanup.
6. The helper removes its synthetic rows, trashes the disposable test spreadsheet, and clears the test spreadsheet ID in `finally`. If cleanup reports an error, inspect the test Drive manually and remove any remaining test artifact.

The helper deliberately refuses to run if the interest-sheet ID property already exists. It must not be used against the production project or a spreadsheet containing real submissions. A passing isolated test validates the Apps Script/Sheets integration path, but does **not** prove that the production project has been deployed, that its existing `/exec` URL is correct, or that the public production form is ready. Those remain owner-authorized release gates.

## Privacy and abuse limitations
- Collect only information needed to understand product interest.
- Publish a privacy notice covering purpose, retention, access, and deletion requests before public collection.
- Restrict spreadsheet sharing to authorized operators; never publish its ID or URL.
- Honeypot and validation are basic controls, not comprehensive bot/rate-limit protection. Do not represent them as such.
- Do not submit real personal data during tests.

## Commercial boundary
This is an expression-of-interest intake only. It is not an order, pre-order, reservation, payment, or promise of availability/delivery. Any future paid ordering requires separate production, capacity, legal, privacy, payment, cancellation, and refund readiness gates.


## Purchase-intent classification
- Send `purchaseIntent=yes` to classify a submission as `Purchase intent — notify when available` and set the `Purchase intent` column to `yes`.
- Purchase-intent submissions require a valid email address for future availability notification. Other interest submissions retain the privacy-minimised optional-email policy.
- This classification is not a sale, order, reservation, pre-order, price commitment, delivery promise, or payment authorization.
- The EN/TH website CTA is visible, but its registration path remains explicitly inactive until the owner-run live Apps Script / Google Sheets checks pass and the production endpoint is configured. Do not claim that button clicks are being stored before that gate passes.

## Worldwide direct-customer data model (v2)

Five end-customer segments: homeowner_family, housekeeper_home_caretaker, office_company, condominium_juristic_person, building_management_company. Housekeepers/home caretakers are daily users and influencers; they are not assumed to be purchase decision-makers.

Interest types: buy_when_available, organization_information. PUI89 is the direct seller and customer-contracting party. The system does not recruit distributors, agents, resellers, marketplace sellers or sales intermediaries.

Optional fields: interestedQuantity (whole number 1–100000), organizationName, organizationRequest=yes. Country is not hard-coded to Thailand; use ISO 3166-1 alpha-2 country codes in the UI where practical while preserving compatibility with legacy submissions.

The server validates the five end-customer segments and two direct-interest values. Former distributor/agent segment values, opportunity types and positive distributor application fields are rejected. Any historical spreadsheet column named `Distributor interest` is left untouched for audit/history compatibility, but the new backend no longer adds to or writes to that column. These fields record interest only and do not create a quote, order, reservation, pre-order or payment.

## Commercial readiness gates

1. Demand evidence: qualify country, segment, deployment context, quantity bands, buyer/decision-maker and willingness-to-pay evidence; deduplicate leads.
2. Product evidence: close controlled CAD, exact BOM/MPNs, verified country of origin, safety analysis, prototype, reliability and maintainability tests.
3. Unit economics: calculate landed COGS, fabrication, assembly, QA, packaging, freight, duties, taxes, warranty, returns, support and channel margin before setting price.
4. Market access: map product safety, radio, battery, EMC, electrical, privacy, consumer, import/export and labelling obligations for each country; obtain competent review and required conformity assessment.
5. Operations: define supplier qualification, serial traceability, quality inspection, spares, repair, manuals, customer support, incident response and recall process.
6. Pilot: start only after product, compliance, supply and support gates pass; define cohort, service levels, warranty and returns.
7. Scale: expand country by country only when local compliance, import route, service, spares and customer outcomes are measurable.

Monthly metrics: qualified opt-in end-customer leads by country/segment; decision-maker share; organization enquiries; quantity distribution (not forecast sales); discovery-to-qualified conversion; willingness-to-pay evidence; direct-sales conversion; delivery performance; warranty/support response; BOM/COO verification; prototype test closure; landed cost and gross margin; pilot uptime, defects and repair turnaround.

Before public collection, publish a privacy notice covering controller identity/contact, purpose, legal basis, retention, processors/transfers, rights and deletion route for applicable jurisdictions. Collect only necessary data; keep organization name optional. Add rate limiting, abuse monitoring and a deletion workflow. The honeypot is only a basic spam control.

Release status: repository schema and tests only. Live Apps Script deployment, production /exec, real spreadsheet writes, privacy/legal review and public activation remain unverified and blocked pending owner-authorized checks.

## Lightweight sales CRM and acquisition tracking

The same private `Interest` tab is the first-stage CRM; no separate paid CRM is required.

Each accepted record receives `Lead status = NEW`. The backend also captures optional acquisition fields when supplied: `sourceChannel`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `referrer`, and `landingPage`. These fields help attribute leads to search, video, social, referral, or campaign links. Missing attribution stays blank; it is never guessed.

The following columns are reserved for PUI89 operators and are deliberately not accepted from customer payloads: `Lead status`, `Follow-up due`, `Assigned owner`, `Last contact date`, and `Sales outcome`. Update these manually in the private sheet. Suggested simple status vocabulary:

- `NEW` — received; not reviewed.
- `REVIEW` — check customer type, country, use case and quantity.
- `FOLLOW_UP` — PUI89 needs to contact the customer.
- `WAITING_PRODUCT` — customer asked to be updated when the product is ready.
- `READY_FOR_QUOTE` — information request can be handled when an approved price and quotation process exist.
- `CLOSED_NO_ACTION` — duplicate, invalid, withdrawn or no further action.

Minimum daily routine: review NEW records, assign an owner, set a follow-up date only when needed, record the contact date, and update the status. Keep the sheet private and restrict access to the smallest authorised operator group. Do not place payment-card, identity-document or other unnecessary sensitive data in notes.

This is a lightweight lead tracker, not a full CRM, automated email system, order-management system, payment gateway, accounting system or warranty platform. The `READY_FOR_QUOTE` status is a preparation marker only; quotations, orders, payments, receipts, product registration, warranty and repair remain inactive until separately implemented and verified.


## Founder-first operating rules (free-first)

Keep one private spreadsheet and one operator (the founder) until lead volume proves a team is needed. No paid CRM, paid automation, or extra database is required for this stage. Google Apps Script and Google Sheets remain subject to Google's account quotas, access policies and service availability; this is not an unlimited or guaranteed-uptime service.

### 10-minute daily routine
1. Open the private `Interest` tab; filter `Lead status` to `NEW`.
2. Review country, customer type, use case and interested quantity.
3. Change status to `REVIEW` or `FOLLOW_UP`; set a follow-up date only when action is needed.
4. Contact the customer directly using the consented contact channel; never send bulk marketing from this sheet.
5. Record the last contact date and a short, non-sensitive outcome; do not store payment details, identity documents, access codes or sensitive personal notes.
6. Leave enquiries at `WAITING_PRODUCT` until product availability is genuinely approved. `READY_FOR_QUOTE` is not permission to quote before price/commercial readiness.

### Preventive controls
- Use a dedicated founder-controlled Google account with 2-Step Verification and current recovery options. Do not share its password or Apps Script owner access.
- Keep the spreadsheet restricted to the owner; never enable "Anyone with the link", publish it, or place its ID/URL, customer rows, credentials or Script Properties in GitHub.
- Keep public website source separate from private customer data. Use synthetic-only test records.
- Review Google Account security activity and spreadsheet sharing monthly. Remove access promptly when a collaborator no longer needs it.
- Keep the website form closed until the exact production `/exec` endpoint, live write, private sharing, privacy notice and EN/TH journey have been verified.
- The honeypot, validation and payload-size limit are basic controls, not a full bot defence. Monitor unusual submissions; do not claim IP-based rate limiting or CAPTCHA protection exists.
- If the sheet is inaccessible, stop and investigate permissions/ID; do not create a replacement sheet or copy records into another place.
- If a suspected disclosure, unauthorised edit, wrong customer message or data loss occurs: pause intake, restrict sharing, preserve the audit evidence, assess affected records, correct credentials/access, and follow the published incident and notification process for the applicable jurisdiction.
- Maintain a simple manual recovery copy in the owner's private Drive at a controlled interval (for example monthly) and test that it can be opened. Keep it access-restricted and delete expired copies according to the approved retention policy.

### Privacy lifecycle decisions required before public launch
- Publish a plain-language privacy notice in English and Thai with the actual responsible party/contact, purposes, contact channel, retention period, processors/transfers, rights and deletion-request route.
- Decide and document a retention period before launch. A possible starting proposal is to review/delete inactive leads after 12 months, subject to applicable Thai PDPA and each target market's laws; this is not a legal compliance certification.
- Provide a manual way for the founder to find a lead by Lead ID/email, correct it, and action a deletion request. Do not promise automated deletion until implemented and tested.
- Consent timestamp and privacy notice version are recorded per lead. Changing the notice requires a version update and review of the form wording.

### Known limits — deliberately not hidden
No automatic founder alerts, duplicate-person matching, scheduled follow-up reminders, export automation, automated deletion, CAPTCHA, IP rate limiting, order checkout, quote generation, payment, tax receipt, shipping, warranty or repair workflow is included. These are separate features and must be added only when they reduce a real operational burden and can be tested without creating paid dependencies.


## Privacy, retention and release gate

The consolidated bilingual privacy-notice draft, manual retention/deletion procedure, anti-abuse limitations and release checklist are maintained in [docs/ai-home-global-interest/RELEASE_READINESS_EN_TH.md](../docs/ai-home-global-interest/RELEASE_READINESS_EN_TH.md).

**Important:** the document is a draft and is not approved for publication. The actual legal controller identity/contact, applicable lawful bases, market-specific review, retention approval, Google processor/transfer review and deletion procedure remain owner/legal-review gates. The 12-month inactive-lead review is a proposal only. A 60-second email-based cooldown is implemented as basic abuse friction (SHA-256 cache key; raw email is not cached), but it is not IP throttling and can be bypassed with rotating/disposable addresses. No automated deletion, CAPTCHA or IP rate limiting is implemented. Keep public intake closed until the checklist and live owner-run integration tests pass.
