/**
 * PUI89 AI HOME — Global Interest intake
 * Direct-to-customer expressions of interest only. No intermediaries, orders, reservations, pre-orders, or payments.
 *
 * Backward-compatible form fields:
 * fullName (optional for the privacy-minimised survey), email (optional),
 * country, role, intendedUse, privacyConsent=yes, companyWebsite (honeypot)
 *
 * JSON v2 fields:
 * name/fullName, email (optional), country, role, intendedUse,
 * price/priceRange, concern/primaryConcern, purchaseTimeframe,
 * decisionMakerRole, note, lang/language, consent/privacyConsent=yes, website/companyWebsite
 */

const CONFIG = {
  sheetProperty: "PUI89_AI_HOME_INTEREST_SHEET_ID",
  sheetName: "Interest",
  spreadsheetName: "PUI89 AI HOME — Global Interest (Private)",
  maxPayloadChars: 12000,
  privacyNoticeVersion: "2026-12-30-v1"
};

const HEADERS = [
  "Submitted at",
  "Lead ID",
  "Consent timestamp",
  "Privacy notice version",
  "Name",
  "Email (optional)",
  "Country",
  "Role",
  "Intended use",
  "Price interest",
  "Concern",
  "Additional note",
  "Language",
  "Consent",
  "Record type",
  "Purchase intent",
  "Customer type",
  "Interested quantity",
  "Purchase timeframe",
  "Decision-maker role",
  "Evidence level",
  "Founder review status",
  "Founder reviewed at",
  "Founder review note",
  "Interest type",
  "Organization name",
  "Organization request",
  "Lead status",
  "Follow-up due",
  "Assigned owner",
  "Last contact date",
  "Sales outcome",
  "Source channel",
  "UTM source",
  "UTM medium",
  "UTM campaign",
  "UTM content",
  "UTM term",
  "Referrer",
  "Landing page"
];

function doGet() {
  const isTestEnvironment = PropertiesService.getScriptProperties()
    .getProperty("PUI89_TEST_ENVIRONMENT") === "YES";
  const testMarker = isTestEnvironment ? " PUI89_TEST_ENVIRONMENT" : "";
  return page_(
    "PUI89 AI HOME Interest Endpoint",
    "Endpoint online. Expressions of interest only. No orders, reservations, or payments." + testMarker
  );
}

function doPost(e) {
  const isJson = !!(e && e.postData && /application\/json/i.test(e.postData.type || ""));
  let p;

  try {
    if (isJson) {
      const raw = String(e.postData.contents || "");
      if (raw.length > CONFIG.maxPayloadChars) return json_(false, "payload_too_large");
      p = JSON.parse(raw);
      if (!p || typeof p !== "object" || Array.isArray(p)) return json_(false, "invalid_payload");
    } else {
      p = e && e.parameter ? e.parameter : {};
    }
  } catch (err) {
    return isJson ? json_(false, "invalid_json") :
      page_("Submission not completed", "Please check the submitted information and try again.");
  }

  const honeypot = first_(p, ["companyWebsite", "website"]);
  if (String(honeypot || "").trim()) {
    return isJson ? json_(true, "received") : page_("Submission received", "Thank you.");
  }

  const name = clean_(first_(p, ["fullName", "name"]), 120);
  const email = clean_(p.email, 254).toLowerCase();
  const country = clean_(p.country, 100);
  const role = clean_(p.role, 100);
  const intendedUse = clean_(first_(p, ["intendedUse", "use"]), 500);
  const price = clean_(first_(p, ["price", "priceRange"]), 120);
  const concern = clean_(first_(p, ["concern", "primaryConcern"]), 500);
  const note = clean_(p.note, 1000);
  const lang = clean_(first_(p, ["lang", "language"]), 10).toLowerCase();
  const consent = String(first_(p, ["privacyConsent", "consent"]) || "");
  const purchaseIntent = String(first_(p, ["purchaseIntent", "purchase_intent"]) || "").toLowerCase() === "yes";
  const customerType = clean_(first_(p, ["customerType", "customer_type", "segment"]), 60).toLowerCase();
  const quantityRaw = clean_(first_(p, ["interestedQuantity", "interested_quantity", "quantity"]), 12);
  const purchaseTimeframe = clean_(first_(p, ["purchaseTimeframe", "purchase_timeframe", "timeframe"]), 40).toLowerCase();
  const decisionMakerRole = clean_(first_(p, ["decisionMakerRole", "decision_maker_role", "buyerRole"]), 40).toLowerCase();
  const interestType = clean_(first_(p, ["interestType", "interest_type"]), 60).toLowerCase();
  const organizationName = clean_(first_(p, ["organizationName", "organization_name", "companyName"]), 160);
  const organizationRequest = String(first_(p, ["organizationRequest", "organization_request"]) || "").toLowerCase() === "yes";
  const sourceChannel = clean_(first_(p, ["sourceChannel", "source_channel"]), 80);
  const utmSource = clean_(first_(p, ["utm_source", "utmSource"]), 120);
  const utmMedium = clean_(first_(p, ["utm_medium", "utmMedium"]), 120);
  const utmCampaign = clean_(first_(p, ["utm_campaign", "utmCampaign"]), 160);
  const utmContent = clean_(first_(p, ["utm_content", "utmContent"]), 160);
  const utmTerm = clean_(first_(p, ["utm_term", "utmTerm"]), 160);
  const referrer = cleanUrl_(p.referrer);
  const landingPage = cleanUrl_(first_(p, ["landingPage", "landing_page"]));
  const legacyDistributorInterest = String(first_(p, ["distributorInterest", "distributor_interest"]) || "").toLowerCase() === "yes";
  const allowedSegments = ["homeowner_family", "housekeeper_home_caretaker", "office_company", "condominium_juristic_person", "building_management_company"];
  const allowedInterests = ["buy_when_available", "organization_information"];
  const allowedTimeframes = ["0_3_months", "3_6_months", "6_12_months", "over_12_months", "not_sure"];
  const allowedDecisionRoles = ["decision_maker", "joint_decision_maker", "influencer", "end_user", "procurement", "other"];
  const quantity = quantityRaw ? Number(quantityRaw) : "";
  if (customerType && allowedSegments.indexOf(customerType) < 0) return response_(isJson, false, "invalid_customer_type", "Please select a valid customer type.");
  if (quantityRaw && (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 100000)) return response_(isJson, false, "invalid_quantity", "Please enter a whole number from 1 to 100000.");
  if (interestType && allowedInterests.indexOf(interestType) < 0) return response_(isJson, false, "invalid_interest_type", "Please select a valid interest type.");
  if (purchaseTimeframe && allowedTimeframes.indexOf(purchaseTimeframe) < 0) return response_(isJson, false, "invalid_purchase_timeframe", "Please select a valid purchase timeframe.");
  if (decisionMakerRole && allowedDecisionRoles.indexOf(decisionMakerRole) < 0) return response_(isJson, false, "invalid_decision_maker_role", "Please select a valid buyer role.");
  if (legacyDistributorInterest) return response_(isJson, false, "unsupported_sales_channel", "PUI89 sells directly to end customers and does not accept distributor or agent applications.");

  // Name and email are optional in the privacy-minimised global interest survey.
  if (!country || consent !== "yes") {
    return response_(isJson, false, "required_fields_missing",
      "Please provide your country and privacy consent.");
  }
  if (purchaseIntent && !email) {
    return response_(isJson, false, "contact_required",
      "Please provide an email address so PUI89 can notify you when AI HOME is available.");
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return response_(isJson, false, "invalid_email", "Please check your email address.");
  }

  // Evidence level is server-derived. Customer input can never set E4/E5 or Founder approval.
  const evidenceLevel = !purchaseIntent ? "E1" : (quantity !== "" ? "E3" : "E2");

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    return response_(isJson, false, "temporarily_busy", "The form is busy. Please try again.");
  }

  try {
    // Best-effort abuse friction: one accepted submission per normalised email per 60 seconds.
    // Check while holding the script lock, but set the cooldown only after the row is saved.
    // This avoids blocking a retry when the spreadsheet append fails.
    // Email is hashed before it is used as a CacheService key; no raw email is stored in cache.
    // This is NOT IP-based throttling and does not stop distributed or email-rotation abuse.
    if (email && isEmailCoolingDown_(email)) {
      return response_(isJson, false, "rate_limited",
        "Please wait before submitting another request with this email address.");
    }
    const sheet = getSheet_();
    const headers = ensureHeaders_(sheet);
    const values = new Array(sheet.getLastColumn()).fill("");
    const record = {
      "Submitted at": new Date(),
      "Lead ID": Utilities.getUuid(),
      "Consent timestamp": new Date(),
      "Privacy notice version": CONFIG.privacyNoticeVersion,
      "Name": safeCell_(name),
      "Email (optional)": safeCell_(email),
      "Country": safeCell_(country),
      "Role": safeCell_(role),
      "Intended use": safeCell_(intendedUse),
      "Price interest": safeCell_(price),
      "Concern": safeCell_(concern),
      "Additional note": safeCell_(note),
      "Language": safeCell_(lang),
      "Consent": "yes",
      "Record type": purchaseIntent ? "Purchase intent — notify when available" : "Expression of interest only",
      "Purchase intent": purchaseIntent ? "yes" : "no",
      "Customer type": safeCell_(customerType),
      "Interested quantity": quantity === "" ? "" : quantity,
      "Purchase timeframe": safeCell_(purchaseTimeframe),
      "Decision-maker role": safeCell_(decisionMakerRole),
      "Evidence level": evidenceLevel,
      "Founder review status": "PENDING",
      "Founder reviewed at": "",
      "Founder review note": "",
      "Interest type": safeCell_(interestType || (purchaseIntent ? "buy_when_available" : "")),
      "Organization name": safeCell_(organizationName),
      "Organization request": organizationRequest ? "yes" : "no",
      // Operator-only CRM fields. Customer submissions cannot set sales status or ownership.
      "Lead status": "NEW",
      "Follow-up due": "",
      "Assigned owner": "",
      "Last contact date": "",
      "Sales outcome": "",
      "Source channel": safeCell_(sourceChannel),
      "UTM source": safeCell_(utmSource),
      "UTM medium": safeCell_(utmMedium),
      "UTM campaign": safeCell_(utmCampaign),
      "UTM content": safeCell_(utmContent),
      "UTM term": safeCell_(utmTerm),
      "Referrer": safeCell_(referrer),
      "Landing page": safeCell_(landingPage)
    };
    Object.keys(record).forEach(header => {
      const column = headers[header];
      if (column) values[column - 1] = record[header];
    });
    sheet.appendRow(values);
    // Cache is an auxiliary abuse control; a cache write failure must not turn a
    // successfully persisted lead into a reported failure.
    if (email) markEmailCooldown_(email);
    return response_(isJson, true, "received",
      purchaseIntent
        ? "Your purchase interest has been recorded. PUI89 may contact you when AI HOME is available. This is not an order or pre-order. No payment has been taken."
        : "Your expression of interest has been received. This is not an order or pre-order. No payment has been taken.");
  } catch (err) {
    console.error("PUI89 Global Interest save failed: " + err);
    return response_(isJson, false, "save_failed",
      "Your submission could not be saved. Please try again later.");
  } finally {
    lock.releaseLock();
  }
}

/**
 * Return the opaque cache key for a normalised email. The raw email is never cached.
 */
function emailCooldownKey_(email) {
  const digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    String(email).trim().toLowerCase(),
    Utilities.Charset.UTF_8
  );
  return "PUI89_EMAIL_COOLDOWN_" + digest
    .map(byte => ("0" + (byte & 0xff).toString(16)).slice(-2))
    .join("");
}

/** Check cooldown while the script lock is held; do not reserve it before persistence. */
function isEmailCoolingDown_(email) {
  return !!CacheService.getScriptCache().get(emailCooldownKey_(email));
}

/**
 * Mark a successfully persisted email for 60 seconds.
 * Cache failure is non-fatal because the lead row has already been saved.
 */
function markEmailCooldown_(email) {
  try {
    CacheService.getScriptCache().put(emailCooldownKey_(email), "1", 60);
  } catch (err) {
    console.error("PUI89 email cooldown cache write failed: " + err);
  }
}

function getSheet_() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty(CONFIG.sheetProperty);
  let ss = null;
  if (id) {
    try {
      ss = SpreadsheetApp.openById(id);
    } catch (err) {
      throw new Error("Configured interest spreadsheet is inaccessible. Check its ID and permissions.");
    }
  } else {
    ss = SpreadsheetApp.create(CONFIG.spreadsheetName);
    props.setProperty(CONFIG.sheetProperty, ss.getId());
  }
  let sh = ss.getSheetByName(CONFIG.sheetName);
  if (!sh) sh = ss.insertSheet(CONFIG.sheetName);
  ensureHeaders_(sh);
  return sh;
}

/** Preserve legacy columns in place and append missing fields only. */
function ensureHeaders_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  const lastColumn = Math.max(sheet.getLastColumn(), 1);
  const existing = sheet.getRange(1, 1, 1, lastColumn).getValues()[0]
    .map(value => String(value || "").trim());
  const seen = {};
  existing.forEach((header, index) => {
    if (header && !seen[header]) seen[header] = index + 1;
  });
  const missing = HEADERS.filter(header => !seen[header]);
  if (missing.length) {
    const firstNewColumn = sheet.getLastColumn() + 1;
    sheet.getRange(1, firstNewColumn, 1, missing.length).setValues([missing]);
    missing.forEach((header, index) => { seen[header] = firstNewColumn + index; });
    sheet.getRange(1, 1, 1, sheet.getLastColumn()).setFontWeight("bold");
  }
  return seen;
}

function first_(obj, keys) {
  for (let i = 0; i < keys.length; i++) {
    const value = obj[keys[i]];
    if (value !== undefined && value !== null && String(value).trim() !== "") return value;
  }
  return "";
}

function clean_(value, maxLength) {
  return String(value === undefined || value === null ? "" : value)
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, maxLength);
}

/** Keep only an HTTP(S) origin and path; strip query strings/fragments that may contain personal tokens. */
function cleanUrl_(value) {
  const raw = clean_(value, 1000);
  const lower = raw.toLowerCase();
  const prefixLength = lower.indexOf("https://") === 0 ? 8 :
    (lower.indexOf("http://") === 0 ? 7 : 0);
  if (!prefixLength || raw.length <= prefixLength || raw.charAt(prefixLength) === "/") return "";
  const queryAt = raw.search(/[?#]/);
  return (queryAt >= 0 ? raw.slice(0, queryAt) : raw).slice(0, 500);
}

function safeCell_(value) {
  const s = String(value === undefined || value === null ? "" : value);
  return /^[\s]*[=+@-]/.test(s) ? "'" + s : s;
}

function response_(isJson, ok, code, message) {
  return isJson ? json_(ok, code) :
    page_(ok ? "Thank you — your interest was recorded" : "Submission not completed", message);
}

function json_(ok, code) {
  return ContentService.createTextOutput(JSON.stringify({ ok: !!ok, code: code }))
    .setMimeType(ContentService.MimeType.JSON);
}

function page_(title, message) {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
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
