/**
 * PUI89 AI HOME — Global Interest intake
 * Expressions of interest only. No orders, reservations, pre-orders, or payments.
 * The private Google Sheet is created on the first valid submission.
 *
 * Form contract: country, priceRange, primaryConcern, note, email,
 * language, privacyConsent=yes, companyWebsite (honeypot).
 */
const CONFIG = {
  sheetProperty: "PUI89_AI_HOME_INTEREST_SHEET_ID",
  sheetName: "Interest"
};

function doGet() {
  return page_(
    "PUI89 AI HOME Interest Endpoint",
    "Endpoint online. This service accepts expressions of interest only; no orders or payments."
  );
}

function doPost(e) {
  const p = e && e.parameter ? e.parameter : {};

  // Honeypot: silently accept bot submissions without storing them.
  if (clean_(p.companyWebsite, 200)) {
    return page_("Submission received", "Thank you. You may close this window.");
  }

  const country = clean_(p.country, 100);
  const priceRange = clean_(p.priceRange, 40);
  const primaryConcern = clean_(p.primaryConcern, 100);
  const note = clean_(p.note, 500);
  const email = clean_(p.email, 254).toLowerCase();
  const language = clean_(p.language, 5) || "en";
  const consent = String(p.privacyConsent || "") === "yes";

  if (!country || !consent) {
    return page_(
      "Submission not completed",
      "Please select your country and confirm the privacy consent and age requirement."
    );
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return page_("Submission not completed", "Please check the email address and try again.");
  }

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    return page_("Please try again", "The form is busy. Please wait a moment.");
  }

  try {
    const sheet = getSheet_();
    sheet.appendRow([
      new Date(),
      safeCell_(country),
      safeCell_(priceRange),
      safeCell_(primaryConcern),
      safeCell_(note),
      safeCell_(email),
      safeCell_(language),
      "yes",
      "Expression of interest only"
    ]);

    return page_(
      "Thank you — your interest was recorded",
      "Your expression of interest has been received. This is not an order, reservation, or pre-order. No payment has been taken."
    );
  } catch (err) {
    // Do not log submitted field values or personal data.
    console.error("AI HOME interest submission failed: " + String(err && err.message || err));
    return page_(
      "Submission could not be saved",
      "Please try again later. No order or payment has been created."
    );
  } finally {
    lock.releaseLock();
  }
}

function getSheet_() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty(CONFIG.sheetProperty);
  let ss;

  if (id) {
    try {
      ss = SpreadsheetApp.openById(id);
    } catch (err) {
      // Do not silently create a replacement sheet if the configured sheet
      // is inaccessible: preserve the property and fail visibly instead.
      throw new Error("Configured private spreadsheet is inaccessible.");
    }
  } else {
    ss = SpreadsheetApp.create("PUI89 AI HOME — Global Interest (Private)");
    props.setProperty(CONFIG.sheetProperty, ss.getId());
  }

  let sh = ss.getSheetByName(CONFIG.sheetName);
  if (!sh) sh = ss.insertSheet(CONFIG.sheetName);

  if (sh.getLastRow() === 0) {
    sh.appendRow([
      "Submitted at",
      "Country",
      "Price range (USD)",
      "Main concern",
      "Additional note",
      "Email (optional)",
      "Language",
      "Privacy consent",
      "Record type"
    ]);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, 9).setFontWeight("bold");
  }
  return sh;
}

function clean_(value, maxLength) {
  return String(value == null ? "" : value)
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, maxLength);
}

// Prevent user-entered text from being interpreted as a spreadsheet formula.
function safeCell_(value) {
  const text = clean_(value, 500);
  return /^[\s]*[=+@-]/.test(text) ? "'" + text : text;
}

function page_(title, message) {
  const esc = value => String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));

  return HtmlService.createHtmlOutput(
    "<!doctype html><html><head><meta charset='utf-8'>" +
    "<meta name='viewport' content='width=device-width,initial-scale=1'></head>" +
    "<body style='font:16px/1.6 system-ui;background:#08111f;color:#eef5ff;padding:22px'>" +
    "<main style='max-width:620px;margin:20px auto;border:1px solid #29415a;" +
    "border-radius:14px;padding:24px;background:#101d2e'>" +
    "<h2>" + esc(title) + "</h2><p>" + esc(message) + "</p>" +
    "<small>PUI89 AI HOME · Global Interest</small></main></body></html>"
  ).setTitle(title);
}
