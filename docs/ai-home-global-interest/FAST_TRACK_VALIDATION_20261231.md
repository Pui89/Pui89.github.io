# PUI89 AI HOME Global Interest — Fast Track Validation

**Validation date:** 2026-12-31  
**Repository:** `Pui89/Pui89.github.io`  
**Branch:** `gpt/global-interest-unified-backend-20261230`  
**PR:** [#908 — Unify AI HOME Global Interest intake backend](https://github.com/Pui89/Pui89.github.io/pull/908)  
**Validated head:** `36a6d973d2cc0d5e814d8c984c16fdb6c828eb8a`

## Executive status

- **Repository source + GitHub CI:** PASS at the validated head.
- **Apps Script / Google Sheets live integration:** HOLD — no owner-authorized Google Runtime execution evidence.
- **Privacy and retention approval:** HOLD — controller details, legal bases, transfer review, retention and deletion process remain incomplete.
- **Public intake / production deployment:** NOT APPROVED. Keep EN/TH registration closed and collect no customer data.

## Source correction made

The email cooldown previously reserved the 60-second cache entry before attempting the spreadsheet append. If the append failed, a legitimate retry could be incorrectly rate-limited.

The implementation now:
1. Checks for an existing hashed-email cooldown while holding the script lock.
2. Appends the lead row.
3. Sets the 60-second cooldown only after the row is persisted.
4. Treats a cache-write failure as non-fatal after a successful row write.

The raw email is not stored in the cache. This remains basic email-based abuse friction, not IP throttling or comprehensive bot protection.

Source commits:
- Code correction: `5a082953b8eb9debde3eb9c75bae5c44e46325ea`
- Regression coverage: `36a6d973d2cc0d5e814d8c984c16fdb6c828eb8a`

## Regression and CI evidence

- Node.js Apps Script regression: **27 passed, 0 failed**.
- Regression run: [52825603603](https://github.com/Pui89/Pui89.github.io/actions/runs/52825603603)
- Security audit: [52825603523](https://github.com/Pui89/Pui89.github.io/actions/runs/52825603523)
- Website verification: [52825603562](https://github.com/Pui89/Pui89.github.io/actions/runs/52825603562)
- Website quality: [52825603569](https://github.com/Pui89/Pui89.github.io/actions/runs/52825603569)
- Cross-project verification: [52825603650](https://github.com/Pui89/Pui89.github.io/actions/runs/52825603650)
- Pages build: [52825603597](https://github.com/Pui89/Pui89.github.io/actions/runs/52825603597) — build passed; deploy job skipped because this was a pull-request run.

At the time of this report, 14 pull-request workflow runs and 4 push workflow runs for the validated head were completed with successful workflow conclusions. The Pages workflow's deploy job was skipped; no production deployment is claimed.

## Remaining release gates

| Gate | Status | Evidence required to close |
|---|---|---|
| Disposable live Apps Script `/exec` | HOLD | Owner runs `runPui89LiveSmokeTest()` in a fresh disposable project and provides execution result |
| Five real synthetic Google Sheets rows | HOLD | Live test proves five marker-tagged rows were persisted and read back |
| Spreadsheet sharing = PRIVATE | HOLD | Live test reports `DriveApp.Access.PRIVATE`; owner verifies actual Drive sharing |
| Cleanup / deletion | HOLD | Live test proves marker rows removed, disposable spreadsheet trashed, and sheet-ID Script Property cleared; owner inspects Drive cleanup |
| Privacy Notice EN/TH | DRAFT | Actual controller name, postal address, privacy contact and rights-request channel; lawful bases by purpose/market; processor/transfer review; approved version/effective date; competent review |
| Retention / deletion | HOLD | Controller approves periods including backups; manual request workflow is approved and passes synthetic test. 12 months remains a proposal only |
| CAPTCHA | NOT IMPLEMENTED | Deliberately excluded pending privacy, international-transfer, accessibility and cost review |
| IP rate limiting | NOT IMPLEMENTED | No trustworthy client IP source is available in the current Apps Script request design; do not trust client-supplied IP or arbitrary forwarded headers |
| Production endpoint / deployment | NOT APPROVED | Owner separately verifies production `/exec`, production sheet and sharing, then explicitly approves deployment and opening intake |

## Owner-run live integration procedure

The exact procedure is maintained in [google-apps-script/README.md](../../google-apps-script/README.md) and the test helper in [LiveSmokeTest.gs](../../google-apps-script/LiveSmokeTest.gs).

Run only in a **fresh disposable Apps Script project**, with synthetic values:
1. Copy the current `Code.gs` and `LiveSmokeTest.gs`.
2. Set `PUI89_TEST_ENVIRONMENT=YES`.
3. Deploy the test project as a Web App and set `PUI89_TEST_WEB_APP_URL` to that test deployment's exact `/exec` URL.
4. Run `runPui89LiveSmokeTest()` and authorize the requested Google permissions.
5. Inspect the complete execution result and Google Drive cleanup. Do not run against the production project or any spreadsheet containing real leads.

ChatGPT/GitHub repository access does not grant access to the owner's Google account, production Apps Script project, Drive sharing settings or live spreadsheet. Those checks cannot be truthfully marked PASS without owner-run evidence.

## Release decision

**Do not merge, deploy, activate public EN/TH interest intake, or collect customer data yet.** GitHub source and automated tests are passing, but live integration and privacy/legal release gates remain open. No CAPTCHA vendor or paid service was added.
