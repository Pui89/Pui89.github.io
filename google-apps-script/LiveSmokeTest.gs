/**
 * PUI89 AI HOME — live Apps Script / Google Sheets smoke test.
 *
 * SAFETY:
 * - Add this file to a SEPARATE, disposable Apps Script test project together
 *   with Code.gs. Do not run it in the production project.
 * - Deploy that test project as a Web App (Execute as: Me; access: Anyone)
 *   and save its /exec URL as Script Property PUI89_TEST_WEB_APP_URL.
 * - Run runPui89LiveSmokeTest manually from the Apps Script editor.
 * - Uses synthetic data only. It creates a private test spreadsheet, verifies
 *   GET, deployed JSON POST, actual row persistence, spreadsheet-ID reuse and
 *   sharing access, then removes its test rows and trashes the test spreadsheet.
 * - It refuses to run if the interest-sheet property already exists.
 *
 * This test does not authorize or deploy the production Apps Script project.
 */

function runPui89LiveSmokeTest() {
  const props = PropertiesService.getScriptProperties();
  const endpoint = String(props.getProperty("PUI89_TEST_WEB_APP_URL") || "").trim();
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(endpoint)) {
    throw new Error("Set PUI89_TEST_WEB_APP_URL to this disposable test project's deployed /exec URL.");
  }
  if (props.getProperty(CONFIG.sheetProperty)) {
    throw new Error("Refusing to run: this project already has an interest spreadsheet ID. Use a fresh disposable test project.");
  }

  const token = Utilities.getUuid();
  const marker = "PUI89-LIVE-SMOKE-" + token;
  let spreadsheetId = "";
  let rowsToDelete = [];

  try {
    const getResponse = UrlFetchApp.fetch(endpoint, {
      method: "get",
      followRedirects: true,
      muteHttpExceptions: true
    });
    const getCode = getResponse.getResponseCode();
    const getBody = getResponse.getContentText();
    smokeAssert_(getCode === 200, "GET /exec returned HTTP " + getCode);
    smokeAssert_(getBody.indexOf("Endpoint online") !== -1, "GET /exec did not return the expected endpoint health text.");
    smokeAssert_(getBody.indexOf("PUI89_TEST_ENVIRONMENT") !== -1,
      "Target endpoint is not explicitly marked as a disposable test deployment. No POST requests were sent.");

    const payload = {
      country: "ZZ-SYNTHETIC-TEST",
      consent: "yes",
      lang: "en",
      note: marker + "-FIRST"
    };
    const firstResponse = smokePost_(endpoint, payload);
    smokeAssert_(firstResponse.httpCode === 200, "First POST returned HTTP " + firstResponse.httpCode);
    smokeAssert_(firstResponse.body.ok === true && firstResponse.body.code === "received",
      "First deployed POST did not return {ok:true, code:received}.");

    spreadsheetId = props.getProperty(CONFIG.sheetProperty) || "";
    smokeAssert_(!!spreadsheetId, "The deployed POST did not persist the spreadsheet ID in Script Properties.");

    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    smokeAssert_(spreadsheet.getName() === CONFIG.spreadsheetName,
      "Unexpected spreadsheet name: " + spreadsheet.getName());

    const sheet = spreadsheet.getSheetByName(CONFIG.sheetName);
    smokeAssert_(!!sheet, "The Interest tab was not created.");
    const headerValues = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
    const noteColumn = headerValues.indexOf("Additional note") + 1;
    const countryColumn = headerValues.indexOf("Country") + 1;
    const leadIdColumn = headerValues.indexOf("Lead ID") + 1;
    const consentTimeColumn = headerValues.indexOf("Consent timestamp") + 1;
    const noticeVersionColumn = headerValues.indexOf("Privacy notice version") + 1;
    smokeAssert_(noteColumn > 0 && countryColumn > 0, "Required headers are missing.");
    smokeAssert_(leadIdColumn > 0 && consentTimeColumn > 0 && noticeVersionColumn > 0,
      "Lead identity and consent audit columns are missing.");

    let matchingRows = smokeFindRows_(sheet, noteColumn, marker);
    smokeAssert_(matchingRows.length === 1, "First submission was not written exactly once.");
    rowsToDelete = matchingRows;

    const firstId = spreadsheetId;
    const secondResponse = smokePost_(endpoint, {
      country: "ZZ-SYNTHETIC-TEST",
      consent: "yes",
      lang: "th",
      note: marker + "-SECOND"
    });
    smokeAssert_(secondResponse.httpCode === 200, "Second POST returned HTTP " + secondResponse.httpCode);
    smokeAssert_(secondResponse.body.ok === true && secondResponse.body.code === "received",
      "Second deployed POST did not return success.");
    smokeAssert_(props.getProperty(CONFIG.sheetProperty) === firstId,
      "The spreadsheet ID changed between submissions; reuse failed.");

    const formEn = smokePostForm_(endpoint, {
      country: "ZZ-SYNTHETIC-TEST",
      priceRange: "TEST-ONLY",
      primaryConcern: "TEST-ONLY",
      note: marker + "-FORM-EN",
      language: "en",
      privacyConsent: "yes",
      companyWebsite: ""
    });
    smokeAssert_(formEn.httpCode === 200 && /interest was recorded/i.test(formEn.body),
      "English URL-encoded survey form did not return the expected success page.");

    const formTh = smokePostForm_(endpoint, {
      country: "ZZ-SYNTHETIC-TEST",
      priceRange: "TEST-ONLY",
      primaryConcern: "TEST-ONLY",
      note: marker + "-FORM-TH",
      language: "th",
      privacyConsent: "yes",
      companyWebsite: ""
    });
    smokeAssert_(formTh.httpCode === 200 && /interest was recorded/i.test(formTh.body),
      "Thai URL-encoded survey form did not return the expected success page.");

    const legacy = smokePostForm_(endpoint, {
      fullName: "PUI89 Synthetic Smoke Test",
      country: "ZZ-SYNTHETIC-TEST",
      role: "Test only",
      intendedUse: "Live endpoint verification",
      note: marker + "-LEGACY",
      privacyConsent: "yes",
      companyWebsite: ""
    });
    smokeAssert_(legacy.httpCode === 200 && /interest was recorded/i.test(legacy.body),
      "Legacy URL-encoded form did not return the expected success page.");

    matchingRows = smokeFindRows_(sheet, noteColumn, marker);
    smokeAssert_(matchingRows.length === 5, "Expected five marker-tagged persisted rows (two JSON, EN/TH forms and legacy form); found " + matchingRows.length + ".");
    rowsToDelete = matchingRows;

    const headerMap = {};
    headerValues.forEach((header, index) => { headerMap[header] = index + 1; });
    const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
    const enRow = rows.find(row => String(row[noteColumn - 1]).indexOf(marker + "-FORM-EN") === 0);
    const thRow = rows.find(row => String(row[noteColumn - 1]).indexOf(marker + "-FORM-TH") === 0);
    smokeAssert_(!!enRow && enRow[headerMap["Language"] - 1] === "en", "English form language was not persisted.");
    smokeAssert_(!!enRow[leadIdColumn - 1], "A generated Lead ID was not persisted.");
    smokeAssert_(enRow[consentTimeColumn - 1] instanceof Date, "Consent timestamp was not persisted.");
    smokeAssert_(enRow[noticeVersionColumn - 1] === CONFIG.privacyNoticeVersion, "Privacy notice version was not persisted.");
    smokeAssert_(!!thRow && thRow[headerMap["Language"] - 1] === "th", "Thai form language was not persisted.");
    smokeAssert_(enRow[headerMap["Price interest"] - 1] === "TEST-ONLY", "English form price alias was not persisted.");
    smokeAssert_(thRow[headerMap["Concern"] - 1] === "TEST-ONLY", "Thai form concern alias was not persisted.");

    const sharing = DriveApp.getFileById(spreadsheetId).getSharingAccess();
    smokeAssert_(
      sharing === DriveApp.Access.PRIVATE,
      "The test spreadsheet is not owner-only PRIVATE; sharing access is " + sharing + "."
    );

    return {
      ok: true,
      checks: [
        "GET /exec health response",
        "Deployed JSON POST response",
        "English and Thai URL-encoded form submissions",
        "Backward-compatible legacy URL-encoded form submission",
        "Real Google Sheets row persistence",
        "Exact private spreadsheet title and Interest tab",
        "Script Properties spreadsheet-ID persistence",
        "Spreadsheet reuse across two submissions",
        "No public or anyone-with-link sharing"
      ],
      syntheticRowsVerified: 5,
      spreadsheetSharingAccess: String(sharing),
      cleanup: "Test rows removed and disposable spreadsheet trashed in finally."
    };
  } finally {
    spreadsheetId = spreadsheetId || props.getProperty(CONFIG.sheetProperty) || "";
    const cleanupErrors = [];
    if (spreadsheetId) {
      try {
        const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(CONFIG.sheetName);
        if (sheet) {
          const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
          const noteColumn = headers.indexOf("Additional note") + 1;
          if (noteColumn > 0) {
            const markerRows = smokeFindRows_(sheet, noteColumn, marker);
            markerRows.sort((a, b) => b - a).forEach(row => sheet.deleteRow(row));
          }
        }
      } catch (cleanupError) {
        cleanupErrors.push("Synthetic row cleanup failed: " + cleanupError);
      }
      try {
        const testFile = DriveApp.getFileById(spreadsheetId);
        testFile.setTrashed(true);
        smokeAssert_(testFile.isTrashed(), "Disposable test spreadsheet was not moved to trash.");
      } catch (cleanupError) {
        cleanupErrors.push("Disposable spreadsheet cleanup failed: " + cleanupError);
      }
      try {
        props.deleteProperty(CONFIG.sheetProperty);
        smokeAssert_(!props.getProperty(CONFIG.sheetProperty), "Test spreadsheet ID property was not cleared.");
      } catch (cleanupError) {
        cleanupErrors.push("Test Script Property cleanup failed: " + cleanupError);
      }
    }
    if (cleanupErrors.length) {
      throw new Error("PUI89 live smoke test cleanup FAILED: " + cleanupErrors.join(" | "));
    }
  }
}

function smokePost_(endpoint, payload) {
  const response = UrlFetchApp.fetch(endpoint, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload),
    followRedirects: true,
    muteHttpExceptions: true
  });
  let body;
  try {
    body = JSON.parse(response.getContentText());
  } catch (err) {
    throw new Error("POST response was not JSON. HTTP " + response.getResponseCode() + ".");
  }
  return { httpCode: response.getResponseCode(), body: body };
}

function smokePostForm_(endpoint, fields) {
  const response = UrlFetchApp.fetch(endpoint, {
    method: "post",
    contentType: "application/x-www-form-urlencoded",
    payload: fields,
    followRedirects: true,
    muteHttpExceptions: true
  });
  return { httpCode: response.getResponseCode(), body: response.getContentText() };
}

function smokeFindRows_(sheet, noteColumn, marker) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  const values = sheet.getRange(2, noteColumn, lastRow - 1, 1).getValues();
  const rows = [];
  values.forEach((value, index) => {
    if (String(value[0]).indexOf(marker) === 0) rows.push(index + 2);
  });
  return rows;
}

function smokeAssert_(condition, message) {
  if (!condition) throw new Error("PUI89 live smoke test FAILED: " + message);
}
