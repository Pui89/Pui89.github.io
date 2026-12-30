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
    smokeAssert_(noteColumn > 0 && countryColumn > 0, "Required headers are missing.");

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

    matchingRows = smokeFindRows_(sheet, noteColumn, marker);
    smokeAssert_(matchingRows.length === 2, "Expected exactly two persisted synthetic submissions; found " + matchingRows.length + ".");
    rowsToDelete = matchingRows;

    const sharing = DriveApp.getFileById(spreadsheetId).getSharingAccess();
    smokeAssert_(
      sharing !== DriveApp.Access.ANYONE && sharing !== DriveApp.Access.ANYONE_WITH_LINK,
      "The test spreadsheet is publicly shared; privacy check failed."
    );

    return {
      ok: true,
      checks: [
        "GET /exec health response",
        "Deployed JSON POST response",
        "Real Google Sheets row persistence",
        "Exact private spreadsheet title and Interest tab",
        "Script Properties spreadsheet-ID persistence",
        "Spreadsheet reuse across two submissions",
        "No public or anyone-with-link sharing"
      ],
      syntheticRowsVerified: 2,
      spreadsheetSharingAccess: String(sharing),
      cleanup: "Test rows removed and disposable spreadsheet trashed in finally."
    };
  } finally {
    if (spreadsheetId) {
      try {
        const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(CONFIG.sheetName);
        if (sheet && rowsToDelete.length) {
          rowsToDelete.sort((a, b) => b - a).forEach(row => sheet.deleteRow(row));
        }
      } catch (cleanupError) {
        console.error("Smoke-test row cleanup failed: " + cleanupError);
      }
      try {
        DriveApp.getFileById(spreadsheetId).setTrashed(true);
      } catch (cleanupError) {
        console.error("Smoke-test spreadsheet cleanup failed: " + cleanupError);
      }
      props.deleteProperty(CONFIG.sheetProperty);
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
