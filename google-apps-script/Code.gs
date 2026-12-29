/**
 * PUI89 AI HOME — Global Interest intake
 * Expressions of interest only. No orders, pre-orders, or payments.
 * Creates a private Google Sheet on first valid submission.
 */
const CONFIG = { sheetProperty: "PUI89_AI_HOME_INTEREST_SHEET_ID", sheetName: "Interest" };

function doGet() {
  return page_("PUI89 AI HOME Interest Endpoint", "Endpoint online. This service accepts expressions of interest only; no orders or payments.");
}

function doPost(e) {
  const p = e && e.parameter ? e.parameter : {};
  if (String(p.companyWebsite || "").trim()) return page_("Submission received", "Thank you. You may close this window.");

  const name = clean_(p.fullName, 120);
  const email = clean_(p.email, 254).toLowerCase();
  const country = clean_(p.country, 100);
  const role = clean_(p.role, 100);
  const intendedUse = clean_(p.intendedUse, 500);
  if (!name || !country || String(p.privacyConsent || "") !== "yes")
    return page_("Submission not completed", "Please provide your name, country, and privacy consent.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return page_("Submission not completed", "Please check the email address and try again.");

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return page_("Please try again", "The form is busy. Please wait a moment.");
  try {
    const sheet = getSheet_();
    sheet.appendRow([new Date(), name, email, country, role, intendedUse, "Expression of interest only"]);
    return page_("Thank you — your interest was recorded", "Your expression of interest has been received. This is not an order, reservation, or pre-order. No payment has been taken.");
  } catch (err) {
    console.error(err);
    return page_("Submission could not be saved", "Please try again later. No order or payment has been created.");
  } finally { lock.releaseLock(); }
}

function getSheet_() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty(CONFIG.sheetProperty), ss;
  if (id) {
    try { ss = SpreadsheetApp.openById(id); }
    catch (err) { props.deleteProperty(CONFIG.sheetProperty); id = null; }
  }
  if (!id) {
    ss = SpreadsheetApp.create("PUI89 AI HOME — Global Interest (Private)");
    props.setProperty(CONFIG.sheetProperty, ss.getId());
  }
  let sh = ss.getSheetByName(CONFIG.sheetName);
  if (!sh) sh = ss.insertSheet(CONFIG.sheetName);
  if (sh.getLastRow() === 0) {
    sh.appendRow(["Submitted at","Name","Email (optional)","Country","Role","Intended use","Record type"]);
    sh.setFrozenRows(1);
    sh.getRange(1,1,1,7).setFontWeight("bold");
  }
  return sh;
}

function clean_(v, n) { return String(v || "").replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0,n); }
function page_(title, message) {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  return HtmlService.createHtmlOutput(
    "<!doctype html><html><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'></head>" +
    "<body style='font:16px/1.6 system-ui;background:#08111f;color:#eef5ff;padding:22px'><main style='max-width:620px;margin:20px auto;border:1px solid #29415a;border-radius:14px;padding:24px;background:#101d2e'>" +
    "<h2>"+esc(title)+"</h2><p>"+esc(message)+"</p><small>PUI89 AI HOME · Global Interest</small></main></body></html>"
  ).setTitle(title);
}