/**
 * Dependency-free regression tests for PUI89 AI HOME Global Interest Apps Script.
 * Run from repository root: node --test google-apps-script/tests/Code.test.js
 */
"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const source = fs.readFileSync(
  path.join(__dirname, "..", "Code.gs"),
  "utf8"
);

function makeHarness(options = {}) {
  const state = {
    rows: options.rows ? options.rows.map(row => row.slice()) : [],
    headers: options.headers ? options.headers.slice() : [],
    sheetCreated: false,
    appended: [],
    cache: new Map(),
    properties: { ...(options.scriptProperties || {}), ...(options.sheetId ? { PUI89_AI_HOME_INTEREST_SHEET_ID: options.sheetId } : {}) },
    lockAcquired: options.lockAcquired !== false,
    spreadsheetCreated: false,
    spreadsheetCreateCount: 0,
    spreadsheetName: null,
    openAttempted: false,
    failAppendCount: options.failAppendCount || 0
  };

  const sheet = {
    getLastRow() { return state.rows.length + (state.headers.length ? 1 : 0); },
    getLastColumn() {
      return Math.max(state.headers.length, ...state.rows.map(r => r.length), 0);
    },
    getRange(row, col, numRows, numCols) {
      return {
        getValues() {
          if (row === 1) {
            const headerSlice = state.headers.slice(col - 1, col - 1 + numCols);
            return [headerSlice.concat(Array(Math.max(0, numCols - headerSlice.length)).fill(""))];
          }
          return Array.from({ length: numRows }, (_, ri) =>
            Array.from({ length: numCols }, (_, ci) =>
              (state.rows[row - 2 + ri] || [])[col - 1 + ci] ?? ""
            )
          );
        },
        setValues(values) {
          if (row === 1) {
            values[0].forEach((v, i) => { state.headers[col - 1 + i] = v; });
            return;
          }
          values.forEach((vals, ri) => {
            const target = row - 2 + ri;
            while (state.rows.length <= target) state.rows.push([]);
            vals.forEach((v, ci) => { state.rows[target][col - 1 + ci] = v; });
          });
        },
        setFontWeight() {}
      };
    },
    setFrozenRows() {},
    appendRow(row) {
      if (state.failAppendCount > 0) {
        state.failAppendCount -= 1;
        throw new Error("synthetic append failure");
      }
      state.rows.push(row.slice());
      state.appended.push(row.slice());
    }
  };

  const spreadsheet = {
    getSheetByName() { return sheet; },
    insertSheet() { state.sheetCreated = true; return sheet; },
    getId() { return "test-sheet-id"; }
  };

  const context = {
    console: { error() {} },
    Utilities: {
      getUuid() { return "mock-lead-" + (state.rows.length + 1); },
      DigestAlgorithm: { SHA_256: "SHA_256" },
      Charset: { UTF_8: "UTF_8" },
      computeDigest(algorithm, value) {
        assert.equal(algorithm, "SHA_256");
        const input = String(value);
        return Array.from({ length: 32 }, (_, i) =>
          (input.charCodeAt(i % input.length) + i) & 0xff
        );
      }
    },
    CacheService: {
      getScriptCache() {
        return {
          get(key) { return state.cache.has(key) ? state.cache.get(key) : null; },
          put(key, value, seconds) {
            assert.equal(seconds, 60);
            state.cache.set(key, value);
          }
        };
      }
    },
    LockService: {
      getScriptLock() {
        return {
          tryLock() { return state.lockAcquired; },
          releaseLock() {}
        };
      }
    },
    PropertiesService: {
      getScriptProperties() {
        return {
          getProperty(key) { return state.properties[key] || null; },
          setProperty(key, value) { state.properties[key] = value; }
        };
      }
    },
    SpreadsheetApp: {
      create(name) {
        state.spreadsheetCreated = true;
        state.spreadsheetCreateCount += 1;
        state.spreadsheetName = name;
        return spreadsheet;
      },
      openById() {
        state.openAttempted = true;
        if (options.openFails) throw new Error("permission denied");
        return spreadsheet;
      }
    },
    ContentService: {
      MimeType: { JSON: "application/json" },
      createTextOutput(text) {
        return {
          text,
          mimeType: "application/json",
          setMimeType(type) { this.mimeType = type; return this; }
        };
      }
    },
    HtmlService: {
      createHtmlOutput(html) {
        return { html, setTitle(title) { this.title = title; return this; } };
      }
    },
    Date
  };

  vm.runInNewContext(source, context, { filename: "Code.gs" });
  return { context, state };
}

function jsonRequest(payload, type = "application/json") {
  return { postData: { type, contents: typeof payload === "string" ? payload : JSON.stringify(payload) } };
}

function formRequest(parameter) {
  return { parameter };
}

function parseJsonResponse(result) {
  return JSON.parse(result.text);
}

test("GET identifies a disposable test environment only when explicitly configured", () => {
  const productionLike = makeHarness();
  assert.doesNotMatch(productionLike.context.doGet().html, /PUI89_TEST_ENVIRONMENT/);

  const testLike = makeHarness({ scriptProperties: { PUI89_TEST_ENVIRONMENT: "YES" } });
  assert.match(testLike.context.doGet().html, /PUI89_TEST_ENVIRONMENT/);
});

test("legacy URL-encoded contract records an interest row", () => {
  const { context, state } = makeHarness();
  const result = context.doPost(formRequest({
    fullName: "Ada Example", country: "Thailand", email: "",
    role: "Home user", intendedUse: "Indoor assistance", privacyConsent: "yes"
  }));
  assert.match(result.html, /interest was recorded/i);
  assert.equal(state.rows.length, 1);
  assert.equal(state.rows[0][state.headers.indexOf("Name")], "Ada Example");
  assert.equal(state.rows[0][state.headers.indexOf("Email (optional)")], "");
});

test("JSON v2 records all extended fields", () => {
  const { context, state } = makeHarness();
  const result = context.doPost(jsonRequest({
    fullName: "Test User", country: "Thailand", role: "Home user",
    intendedUse: "Indoor", price: "USD 500", concern: "Privacy",
    note: "Please update me", lang: "en", consent: "yes"
  }));
  assert.deepEqual(parseJsonResponse(result), { ok: true, code: "received" });
  const headers = state.headers;
  const row = state.rows[0];
  assert.equal(row[headers.indexOf("Price interest")], "USD 500");
  assert.equal(row[headers.indexOf("Concern")], "Privacy");
  assert.equal(row[headers.indexOf("Additional note")], "Please update me");
  assert.equal(row[headers.indexOf("Language")], "en");
});

test("JSON aliases fall through when the first alias is blank", () => {
  const { context, state } = makeHarness();
  context.doPost(jsonRequest({
    fullName: " ", name: "Alias Name", country: "Thailand",
    privacyConsent: "", consent: "yes"
  }));
  assert.equal(state.rows[0][state.headers.indexOf("Name")], "Alias Name");
});

test("missing consent or required fields is rejected without writing", () => {
  const { context, state } = makeHarness();
  const result = context.doPost(jsonRequest({ fullName: "Ada", country: "Thailand" }));
  assert.equal(parseJsonResponse(result).code, "required_fields_missing");
  assert.equal(state.rows.length, 0);
});

test("malformed JSON is rejected", () => {
  const { context, state } = makeHarness();
  const result = context.doPost(jsonRequest("{broken"));
  assert.equal(parseJsonResponse(result).code, "invalid_json");
  assert.equal(state.rows.length, 0);
});

test("oversized JSON is rejected before parsing or writing", () => {
  const { context, state } = makeHarness();
  const result = context.doPost(jsonRequest("x".repeat(20001)));
  assert.equal(parseJsonResponse(result).code, "payload_too_large");
  assert.equal(state.rows.length, 0);
});

test("filled honeypot returns generic success and writes nothing", () => {
  const { context, state } = makeHarness();
  const result = context.doPost(jsonRequest({
    fullName: "Bot", country: "Thailand", consent: "yes", website: "https://spam.invalid"
  }));
  assert.deepEqual(parseJsonResponse(result), { ok: true, code: "received" });
  assert.equal(state.rows.length, 0);
});

test("formula-like user input is stored as text", () => {
  const { context, state } = makeHarness();
  context.doPost(jsonRequest({
    fullName: "=IMPORTXML(1)", country: "Thailand", consent: "yes",
    note: "  +SUM(1,2)"
  }));
  const headers = state.headers;
  const row = state.rows[0];
  assert.equal(row[headers.indexOf("Name")], "'=IMPORTXML(1)");
  assert.equal(row[headers.indexOf("Additional note")], "'+SUM(1,2)");
});

test("legacy seven-column sheet keeps its original columns and historical rows", () => {
  const legacyHeaders = [
    "Submitted at", "Name", "Email (optional)", "Country",
    "Role", "Intended use", "Record type"
  ];
  const oldRow = [new Date("2025-01-01T00:00:00Z"), "Old User", "", "TH", "", "", "Expression of interest only"];
  const { context, state } = makeHarness({ headers: legacyHeaders, rows: [oldRow] });
  context.doPost(jsonRequest({
    fullName: "New User", country: "Thailand", consent: "yes", price: "TBD"
  }));
  assert.deepEqual(state.headers.slice(0, 7), legacyHeaders);
  assert.equal(state.rows[0][6], "Expression of interest only");
  const recordTypeColumn = state.headers.indexOf("Record type");
  assert.equal(state.rows[1][recordTypeColumn], "Expression of interest only");
  assert.equal(state.rows[1][state.headers.indexOf("Price interest")], "TBD");
});

test("busy script lock rejects submission without writing", () => {
  const { context, state } = makeHarness({ lockAcquired: false });
  const result = context.doPost(jsonRequest({
    fullName: "Ada", country: "Thailand", consent: "yes"
  }));
  assert.equal(parseJsonResponse(result).code, "temporarily_busy");
  assert.equal(state.rows.length, 0);
});

test("inaccessible configured spreadsheet fails safely without replacement", () => {
  const { context, state } = makeHarness({ sheetId: "configured-id", openFails: true });
  const result = context.doPost(jsonRequest({
    fullName: "Ada", country: "Thailand", consent: "yes"
  }));
  assert.equal(parseJsonResponse(result).code, "save_failed");
  assert.equal(state.openAttempted, true);
  assert.equal(state.spreadsheetCreated, false);
  assert.equal(state.rows.length, 0);
});

test("same email is rate-limited for 60 seconds without storing the raw email in cache", () => {
  const { context, state } = makeHarness();
  const payload = {
    country: "Thailand", email: "repeat@example.com", consent: "yes"
  };
  const first = context.doPost(jsonRequest(payload));
  const second = context.doPost(jsonRequest(payload));
  assert.deepEqual(parseJsonResponse(first), { ok: true, code: "received" });
  assert.deepEqual(parseJsonResponse(second), { ok: false, code: "rate_limited" });
  assert.equal(state.rows.length, 1);
  assert.equal([...state.cache.keys()].some(key => key.includes("repeat@example.com")), false);
  assert.equal(state.cache.size, 1);
});

test("failed spreadsheet append does not reserve the email cooldown and retry can succeed", () => {
  const { context, state } = makeHarness({ failAppendCount: 1 });
  const payload = {
    country: "Thailand", email: "retry@example.com", consent: "yes"
  };
  const failed = context.doPost(jsonRequest(payload));
  assert.deepEqual(parseJsonResponse(failed), { ok: false, code: "save_failed" });
  assert.equal(state.rows.length, 0);
  assert.equal(state.cache.size, 0);

  const retry = context.doPost(jsonRequest(payload));
  assert.deepEqual(parseJsonResponse(retry), { ok: true, code: "received" });
  assert.equal(state.rows.length, 1);
  assert.equal(state.cache.size, 1);
});

test("invalid email is rejected", () => {
  const { context, state } = makeHarness();
  const result = context.doPost(jsonRequest({
    fullName: "Ada", country: "Thailand", email: "bad-email", consent: "yes"
  }));
  assert.equal(parseJsonResponse(result).code, "invalid_email");
  assert.equal(state.rows.length, 0);
});


test("bilingual URL-encoded form contract accepts optional name/email and mapped fields", () => {
  const { context, state } = makeHarness();
  const result = context.doPost(formRequest({
    country: "Thailand",
    priceRange: "600-999",
    primaryConcern: "water-leaks",
    note: "Survey response",
    email: "",
    language: "en",
    privacyConsent: "yes",
    companyWebsite: ""
  }));
  assert.match(result.html, /interest was recorded/i);
  const headers = state.headers;
  const row = state.rows[state.rows.length - 1];
  assert.equal(row[headers.indexOf("Name")], "");
  assert.equal(row[headers.indexOf("Price interest")], "600-999");
  assert.equal(row[headers.indexOf("Concern")], "water-leaks");
  assert.equal(row[headers.indexOf("Language")], "en");
  assert.equal(row[headers.indexOf("Consent")], "yes");
});

test("JSON v2 accepts priceRange and primaryConcern aliases without a name", () => {
  const { context, state } = makeHarness();
  const result = context.doPost(jsonRequest({
    country: "Thailand",
    priceRange: "300-599",
    primaryConcern: "privacy",
    language: "th",
    privacyConsent: "yes"
  }));
  assert.deepEqual(parseJsonResponse(result), { ok: true, code: "received" });
  const headers = state.headers;
  const row = state.rows[state.rows.length - 1];
  assert.equal(row[headers.indexOf("Name")], "");
  assert.equal(row[headers.indexOf("Price interest")], "300-599");
  assert.equal(row[headers.indexOf("Concern")], "privacy");
  assert.equal(row[headers.indexOf("Language")], "th");
});

test("first valid submission creates the named private spreadsheet once and reuses its ID", () => {
  const { context, state } = makeHarness();
  const request = jsonRequest({
    country: "Thailand",
    privacyConsent: "yes"
  });

  const first = context.doPost(request);
  assert.deepEqual(parseJsonResponse(first), { ok: true, code: "received" });
  assert.equal(state.spreadsheetCreated, true);
  assert.equal(state.spreadsheetName, "PUI89 AI HOME — Global Interest (Private)");
  assert.equal(state.properties.PUI89_AI_HOME_INTEREST_SHEET_ID, "test-sheet-id");
  assert.equal(state.spreadsheetCreateCount, 1);

  const second = context.doPost(request);
  assert.deepEqual(parseJsonResponse(second), { ok: true, code: "received" });
  assert.equal(state.spreadsheetCreateCount, 1);
});


test("purchase intent is recorded separately and requires a contact email", () => {
  const { context, state } = makeHarness();
  const missingContact = context.doPost(jsonRequest({
    country: "Thailand", purchaseIntent: "yes", consent: "yes", lang: "en"
  }));
  assert.equal(parseJsonResponse(missingContact).code, "contact_required");
  assert.equal(state.rows.length, 0);

  const result = context.doPost(jsonRequest({
    fullName: "Interested Buyer", email: "buyer@example.com", country: "Thailand",
    purchaseIntent: "yes", consent: "yes", lang: "en"
  }));
  assert.deepEqual(parseJsonResponse(result), { ok: true, code: "received" });
  const headers = state.headers;
  const row = state.rows[0];
  assert.equal(row[headers.indexOf("Purchase intent")], "yes");
  assert.equal(row[headers.indexOf("Record type")], "Purchase intent — notify when available");
  assert.equal(row[headers.indexOf("Evidence level")], "E2");
  assert.equal(row[headers.indexOf("Founder review status")], "PENDING");
  assert.equal(row[headers.indexOf("Founder reviewed at")], "");
  assert.match(parseJsonResponse(result).code, /received/);
});

test("quantity, purchase timeframe and buyer role are recorded as provisional evidence only", () => {
  const { context, state } = makeHarness();
  const result = context.doPost(jsonRequest({
    email: "quantity-buyer@example.com", country: "DE", purchaseIntent: "yes",
    interestedQuantity: "3", purchaseTimeframe: "3_6_months",
    decisionMakerRole: "joint_decision_maker", priceRange: "EUR 500-700",
    consent: "yes", founderReviewStatus: "QUALIFIED", evidenceLevel: "E4"
  }));
  assert.deepEqual(parseJsonResponse(result), { ok: true, code: "received" });
  const h = state.headers, row = state.rows[0];
  assert.equal(row[h.indexOf("Interested quantity")], 3);
  assert.equal(row[h.indexOf("Purchase timeframe")], "3_6_months");
  assert.equal(row[h.indexOf("Decision-maker role")], "joint_decision_maker");
  assert.equal(row[h.indexOf("Price interest")], "EUR 500-700");
  assert.equal(row[h.indexOf("Evidence level")], "E3");
  assert.equal(row[h.indexOf("Founder review status")], "PENDING");
});

test("invalid purchase timeframe and buyer role are rejected", () => {
  for (const fields of [{ purchaseTimeframe: "tomorrow" }, { decisionMakerRole: "owner_king" }]) {
    const { context, state } = makeHarness();
    const result = context.doPost(jsonRequest({ country: "US", consent: "yes", ...fields }));
    assert.equal(parseJsonResponse(result).ok, false);
    assert.equal(state.rows.length, 0);
  }
});


test("five worldwide end-customer segments and direct purchase/organization interests are accepted", () => {
  const cases = [
    ["homeowner_family", "buy_when_available", "no"],
    ["housekeeper_home_caretaker", "buy_when_available", "no"],
    ["office_company", "organization_information", "yes"],
    ["condominium_juristic_person", "organization_information", "yes"],
    ["building_management_company", "organization_information", "yes"]
  ];
  for (const [customerType, interestType, organizationRequest] of cases) {
    const { context, state } = makeHarness();
    const result = context.doPost(jsonRequest({ country: "JP", customerType, interestedQuantity: "12", interestType, organizationName: "Example Org", organizationRequest, consent: "yes" }));
    assert.deepEqual(parseJsonResponse(result), { ok: true, code: "received" });
    const h = state.headers, row = state.rows[0];
    assert.equal(row[h.indexOf("Customer type")], customerType);
    assert.equal(row[h.indexOf("Interested quantity")], 12);
    assert.equal(row[h.indexOf("Interest type")], interestType);
    assert.equal(row[h.indexOf("Organization request")], organizationRequest);
    assert.equal(h.includes("Distributor interest"), false);
  }
});

test("former distributor segments, interest types and application fields are rejected", () => {
  const cases = [
    { customerType: "distributor_agent" },
    { interestType: "distributor_opportunity" },
    { customerType: "homeowner_family", distributorInterest: "yes" },
    { distributor_interest: "yes" }
  ];
  for (const fields of cases) {
    const { context, state } = makeHarness();
    const result = context.doPost(jsonRequest({ country: "US", consent: "yes", ...fields }));
    assert.equal(parseJsonResponse(result).ok, false);
    assert.equal(state.rows.length, 0);
  }
});

test("invalid end-customer segment, interest type and quantity are rejected", () => {
  const cases = [
    { customerType: "unknown" },
    { customerType: "homeowner_family", interestedQuantity: "1.5" },
    { customerType: "homeowner_family", interestedQuantity: "0" },
    { interestType: "unknown" }
  ];
  for (const fields of cases) {
    const { context, state } = makeHarness();
    const result = context.doPost(jsonRequest({ country: "US", consent: "yes", ...fields }));
    assert.equal(parseJsonResponse(result).ok, false);
    assert.equal(state.rows.length, 0);
  }
});


test("new CRM records start in NEW and retain campaign attribution", () => {
  const { context, state } = makeHarness();
  const result = context.doPost(jsonRequest({
    country: "GB", consent: "yes", email: "lead@example.com",
    sourceChannel: "social", utm_source: "linkedin", utm_medium: "organic",
    utm_campaign: "ai-home-launch", utm_content: "video-a",
    utm_term: "home robot", referrer: "https://www.linkedin.com/",
    landingPage: "https://pui89.github.io/home.html"
  }));
  assert.deepEqual(parseJsonResponse(result), { ok: true, code: "received" });
  const headers = state.headers, row = state.rows[0];
  assert.equal(row[headers.indexOf("Lead status")], "NEW");
  assert.equal(row[headers.indexOf("Follow-up due")], "");
  assert.equal(row[headers.indexOf("Assigned owner")], "");
  assert.equal(row[headers.indexOf("Source channel")], "social");
  assert.equal(row[headers.indexOf("UTM source")], "linkedin");
  assert.equal(row[headers.indexOf("UTM medium")], "organic");
  assert.equal(row[headers.indexOf("UTM campaign")], "ai-home-launch");
  assert.equal(row[headers.indexOf("UTM content")], "video-a");
  assert.equal(row[headers.indexOf("UTM term")], "home robot");
  assert.equal(row[headers.indexOf("Referrer")], "https://www.linkedin.com/");
  assert.equal(row[headers.indexOf("Landing page")], "https://pui89.github.io/home.html");
});

test("customer-supplied CRM status and ownership cannot override operator fields", () => {
  const { context, state } = makeHarness();
  context.doPost(jsonRequest({
    country: "US", consent: "yes", leadStatus: "WON",
    assignedOwner: "attacker", salesOutcome: "paid"
  }));
  const headers = state.headers, row = state.rows[0];
  assert.equal(row[headers.indexOf("Lead status")], "NEW");
  assert.equal(row[headers.indexOf("Assigned owner")], "");
  assert.equal(row[headers.indexOf("Sales outcome")], "");
});


test("each accepted lead gets a unique ID and consent audit metadata", () => {
  const { context, state } = makeHarness();
  context.Utilities.getUuid = () => "synthetic-lead-uuid";
  context.doPost(jsonRequest({
    country: "Thailand", consent: "yes", email: "lead@example.com"
  }));
  const headers = state.headers, row = state.rows[0];
  assert.equal(row[headers.indexOf("Lead ID")], "synthetic-lead-uuid");
  assert.ok(row[headers.indexOf("Consent timestamp")] instanceof Date);
  assert.equal(row[headers.indexOf("Privacy notice version")], "2026-12-30-v1");
});

test("source URLs drop query strings and fragments to avoid storing tracking tokens", () => {
  const { context, state } = makeHarness();
  context.Utilities.getUuid = () => "synthetic-lead-uuid";
  context.doPost(jsonRequest({
    country: "Thailand", consent: "yes",
    referrer: "https://example.com/article?email=private@example.com#section",
    landingPage: "https://pui89.github.io/home.html?token=secret&utm_source=search"
  }));
  const headers = state.headers, row = state.rows[0];
  assert.equal(row[headers.indexOf("Referrer")], "https://example.com/article");
  assert.equal(row[headers.indexOf("Landing page")], "https://pui89.github.io/home.html");
});

test("invalid source URL schemes are not stored", () => {
  const { context, state } = makeHarness();
  context.Utilities.getUuid = () => "synthetic-lead-uuid";
  context.doPost(jsonRequest({
    country: "Thailand", consent: "yes",
    referrer: "javascript:alert(1)",
    landingPage: "data:text/html,unsafe"
  }));
  const headers = state.headers, row = state.rows[0];
  assert.equal(row[headers.indexOf("Referrer")], "");
  assert.equal(row[headers.indexOf("Landing page")], "");
});
