# PUI89 AI HOME Global Interest — Google Apps Script v2

## Purpose
This Web App records expressions of interest only. It does not accept orders, reservations, pre-orders, or payments. It writes to the existing private Google Sheet configured in Code.gs.

## Expected request
The HTML form must send a JSON request body with these exact fields:
- country — required
- price — required
- concern — required
- note — optional
- email — required and validated
- lang — required
- consent — must equal yes
- website — hidden honeypot; must remain empty

Send JSON as text/plain;charset=utf-8 to avoid a browser CORS preflight. The frontend must display success only after receiving JSON with ok:true.

## Anti-spam and input safeguards
- Hidden website honeypot rejects automated submissions that fill it.
- Consent and email format are validated server-side.
- Text inputs are sanitized and length-limited.
- The same email cannot submit another accepted record within 10 minutes; the check uses recent accepted Sheet rows.
- A global limit of 100 accepted submissions per UTC day is enforced.
- LockService serializes duplicate/rate-limit checks and writes.
- User-provided cell values are prefixed to prevent spreadsheet formula injection.

These controls reduce basic spam but do not provide bot-proof protection. A public Apps Script endpoint has no reliable client identity or IP-based rate limiting in doPost(e); attackers may rotate email addresses. This is not CAPTCHA or comprehensive abuse prevention.

## Deploy / update
For an existing deployment, use Deploy > Manage deployments > Edit (pencil) > New version > Deploy. Update the existing deployment rather than creating a new one so its /exec URL can remain unchanged. Confirm the URL after deployment.

The deployment runs as the deploying Google account and is publicly accessible to anyone with the endpoint URL. Review Google's authorization prompt before granting access. Never share the Sheet URL or ID publicly.

## Data handling
The sheet contains email addresses and submitted interest answers. Keep it private and restrict access to the account owner. Publish an accurate retention period and a working contact route for access/deletion requests before collecting real submissions.

## Product and payment status
AI HOME is a concept under development. The form is an expression of interest only; no orders, reservations, pre-orders, or payments are accepted. Before any future pre-order/payment activity, verify actual production cost and factory-confirmed capacity, publish clear cancellation/refund terms, and never accept more pre-orders than confirmed capacity.