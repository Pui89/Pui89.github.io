# PUI89 AI HOME Global Interest — Google Apps Script

## Purpose
This Web App records expressions of interest only. It does not accept orders, pre-orders, reservations, or payments. The Google Sheet is created automatically on the first valid submission and remains private to the deploying Google account.

## One-time deployment (Google account authorization required)
1. Open https://script.google.com/ and create a standalone project named **PUI89 AI HOME Global Interest**.
2. Replace the contents of `Code.gs` with the complete source in this folder.
3. Save, then choose **Deploy → New deployment → Web app**.
4. Set **Execute as: Me** and **Who has access: Anyone**.
5. Deploy and complete Google's authorization prompts.
6. Copy the Web app URL ending in `/exec` and provide it to GPT to connect the public HTML form.

The spreadsheet is generated on first valid submission. Keep it private; do not publish its URL or ID.

## Data collected
Name, optional email, country, optional role, optional intended use, and consent timestamp. Do not collect payment details, government IDs, health information, or other sensitive personal data.

## Important safeguards
- This is not an order or pre-order system.
- Before any future pre-order/payment activity, verify actual production cost and factory-confirmed capacity, and publish clear cancellation/refund terms.
- Never accept more pre-orders than confirmed production capacity.
- Public access allows anonymous submissions. The included honeypot and validation are basic anti-spam controls, not comprehensive abuse prevention.
