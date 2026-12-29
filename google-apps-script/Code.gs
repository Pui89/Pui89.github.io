/**
 * PUI89 AI HOME — Global Interest v2
 * Expressions of interest only. No orders, reservations, pre-orders, or payments.
 *
 * Public endpoint safeguards:
 * - Honeypot field (website)
 * - Explicit consent validation
 * - Strict field validation and length limits
 * - Per-email 10-minute cooldown (checks recent accepted rows)
 * - Global daily cap (100 accepted submissions, UTC)
 * - ScriptLock to serialize checks and writes
 * - Formula-injection protection for all user-provided cell values
 *
 * Expected JSON fields:
 * country, price, concern, note, email, lang, consent, website
 */
const CONFIG = {
  SHEET_ID: "17AM4s1gmIRlkOWkYPvTz8Fg6eUSQVBwdr6R6WvN81xM",
  DAILY_LIMIT: 100,
  EMAIL_COOLDOWN_MS: 10 * 60 * 1000,
  DAILY_STATE_PROPERTY: "PUI89_AI_HOME_V2_DAILY_STATE"
};

function json_(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

function clean_(value, maxLength) {
  return String(value == null ? "" : value)
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, maxLength);
}

function sheetSafe_(value) {
  // Prefix a single quote so user input cannot be interpreted as a formula.
  return "'" + String(value == null ? "" : value).slice(0, 500);
}

function doPost(e) {
  var lock;
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json_({ ok: false, error: "invalid_request" });
    }

    var d = JSON.parse(e.postData.contents);

    if (clean_(d.website, 200) !== "") {
      return json_({ ok: false, error: "invalid_input" });
    }
    if (d.consent !== "yes") {
      return json_({ ok: false, error: "consent_required" });
    }

    var country = clean_(d.country, 100);
    var price = clean_(d.price, 50);
    var concern = clean_(d.concern, 200);
    var note = clean_(d.note, 500);
    var email = clean_(d.email, 254).toLowerCase();
    var lang = clean_(d.lang, 10);

    if (!country || !price || !concern || !lang ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json_({ ok: false, error: "invalid_fields" });
    }

    lock = LockService.getScriptLock();
    if (!lock.tryLock(10000)) {
      return json_({ ok: false, error: "busy" });
    }

    var now = new Date();
    var nowMs = now.getTime();
    var utcDay = Utilities.formatDate(now, "Etc/UTC", "yyyy-MM-dd");
    var props = PropertiesService.getScriptProperties();
    var state = {};
    try {
      state = JSON.parse(props.getProperty(CONFIG.DAILY_STATE_PROPERTY) || "{}");
    } catch (ignored) {
      state = {};
    }

    var dailyCount = state.day === utcDay ? Number(state.count || 0) : 0;
    if (dailyCount >= CONFIG.DAILY_LIMIT) {
      return json_({ ok: false, error: "daily_limit" });
    }

    var sheet = SpreadsheetApp.openById(CONFIG.SHEET_ID).getSheets()[0];
    var lastRow = sheet.getLastRow();

    // At most 100 accepted records per UTC day; 101 rows also cover
    // a submission immediately before midnight UTC.
    if (lastRow >= 2) {
      var firstRow = Math.max(2, lastRow - 100);
      var recent = sheet.getRange(firstRow, 1, lastRow - firstRow + 1, 6).getValues();
      for (var i = recent.length - 1; i >= 0; i--) {
        var submittedAt = recent[i][0];
        var storedEmail = String(recent[i][5] || "").replace(/^'/, "").trim().toLowerCase();
        if (storedEmail === email && submittedAt instanceof Date &&
            nowMs - submittedAt.getTime() >= 0 &&
            nowMs - submittedAt.getTime() < CONFIG.EMAIL_COOLDOWN_MS) {
          return json_({ ok: false, error: "duplicate_wait" });
        }
      }
    }

    sheet.appendRow([
      now, sheetSafe_(country), sheetSafe_(price), sheetSafe_(concern),
      sheetSafe_(note), sheetSafe_(email), sheetSafe_(lang), "yes"
    ]);

    props.setProperty(CONFIG.DAILY_STATE_PROPERTY, JSON.stringify({
      day: utcDay,
      count: dailyCount + 1
    }));

    return json_({ ok: true });
  } catch (err) {
    console.error("PUI89 AI HOME intake error: " + err);
    return json_({ ok: false, error: "server_error" });
  } finally {
    if (lock && lock.hasLock()) lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput("PUI89 AI HOME v2");
}
