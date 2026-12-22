/**
 * Mrs. Shelbye's Pantry — Free Google Apps Script Sync Backend
 * Manages two main tabs: "Inventory" and "QR_Labels" (plus optional "Log").
 *
 * SETUP:
 * 1. Create a NEW TEST Google Sheet first (before using with real pantry data).
 * 2. Open Extensions -> Apps Script, paste this file into Code.gs, and save.
 * 3. Optional: set HOUSEHOLD_PASSCODE below (leave '' to disable passcode check).
 * 4. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL (.../exec) into Settings -> Google Sheet Sync in the app.
 */

const HOUSEHOLD_PASSCODE = ''; // Optional shared secret; must match Settings in app.
const INVENTORY_SHEET = 'Inventory';
const QR_SHEET = 'QR_Labels';
const LOG_SHEET = 'Log';

const INVENTORY_HEADERS = ['id', 'name', 'brand', 'description', 'size', 'unit', 'category', 'qty', 'minQty', 'updatedAt'];
const QR_HEADERS = ['id', 'type', 'name', 'description', 'size', 'category', 'url', 'updatedAt'];
const LOG_HEADERS = ['timestamp', 'action', 'itemId', 'name', 'delta', 'newQty', 'reason'];

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function checkPasscode(provided) {
  if (!HOUSEHOLD_PASSCODE) return true;
  return String(provided || '') === String(HOUSEHOLD_PASSCODE);
}

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function readObjects(sheet, headers) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];
  const values = sheet.getRange(2, 1, lastRow - 1, headers.length).getValues();
  return values
    .filter((row) => String(row[0] || '').trim() !== '')
    .map((row) => {
      const obj = {};
      headers.forEach((h, i) => {
        if (h === 'qty' || h === 'minQty') obj[h] = Number(row[i]) || 0;
        else obj[h] = row[i] instanceof Date ? row[i].toISOString() : String(row[i] ?? '');
      });
      return obj;
    });
}

function writeObjects(sheet, headers, records) {
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, headers.length).clearContent();
  }
  if (!records || !records.length) return;
  const rows = records.map((rec) =>
    headers.map((h) => {
      if (h === 'qty' || h === 'minQty') return Number(rec[h]) || 0;
      return rec[h] ?? '';
    })
  );
  sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
}

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    if (!checkPasscode(params.passcode)) {
      return jsonResponse({ ok: false, error: 'Invalid household passcode.' });
    }

    const action = params.action || 'pull';
    const invSheet = getOrCreateSheet(INVENTORY_SHEET, INVENTORY_HEADERS);
    const qrSheet = getOrCreateSheet(QR_SHEET, QR_HEADERS);

    if (action === 'ping') {
      return jsonResponse({
        ok: true,
        sheetName: SpreadsheetApp.getActiveSpreadsheet().getName(),
        inventoryCount: Math.max(0, invSheet.getLastRow() - 1),
        qrCount: Math.max(0, qrSheet.getLastRow() - 1)
      });
    }

    return jsonResponse({
      ok: true,
      inventory: readObjects(invSheet, INVENTORY_HEADERS),
      qrLabels: readObjects(qrSheet, QR_HEADERS),
      syncedAt: new Date().toISOString()
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (!checkPasscode(body.passcode)) {
      return jsonResponse({ ok: false, error: 'Invalid household passcode.' });
    }

    const invSheet = getOrCreateSheet(INVENTORY_SHEET, INVENTORY_HEADERS);
    const qrSheet = getOrCreateSheet(QR_SHEET, QR_HEADERS);
    const logSheet = getOrCreateSheet(LOG_SHEET, LOG_HEADERS);

    if (Array.isArray(body.inventory)) {
      writeObjects(invSheet, INVENTORY_HEADERS, body.inventory);
    }
    if (Array.isArray(body.qrLabels)) {
      writeObjects(qrSheet, QR_HEADERS, body.qrLabels);
    }
    if (Array.isArray(body.log) && body.log.length) {
      const existingTs = new Set();
      const lastLog = logSheet.getLastRow();
      if (lastLog > 1) {
        logSheet.getRange(2, 1, lastLog - 1, 1).getValues().forEach((r) => existingTs.add(String(r[0])));
      }
      const newRows = body.log
        .filter((entry) => entry && entry.timestamp && !existingTs.has(String(entry.timestamp)))
        .map((entry) => LOG_HEADERS.map((h) => entry[h] ?? ''));
      if (newRows.length) {
        logSheet.getRange(logSheet.getLastRow() + 1, 1, newRows.length, LOG_HEADERS.length).setValues(newRows);
      }
    }

    return jsonResponse({
      ok: true,
      inventoryCount: Math.max(0, invSheet.getLastRow() - 1),
      qrCount: Math.max(0, qrSheet.getLastRow() - 1),
      syncedAt: new Date().toISOString()
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}
