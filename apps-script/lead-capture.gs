/**
 * Health Cross lead capture: Google Apps Script web app.
 *
 * Receives a lead from the website's lead form (src/components/common/LeadForm.jsx),
 * validates it, appends a row to the "Leads" sheet with status "New", emails
 * the care team, and answers { ok: true, id } only after the row is saved.
 * The website shows its success message only after that answer arrives.
 *
 * Setup: see apps-script/README.md. Configuration lives in Script Properties
 * (Project Settings > Script properties), never in the website's code:
 *   NOTIFY_EMAIL    who receives each lead (comma-separated for several)
 *   SPREADSHEET_ID  optional: the sheet's ID, if the script is not bound to it
 */

var SHEET_NAME = 'Leads';

var COLUMNS = [
  'Received at', 'Status', 'Lead ID', 'Name', 'Mobile', 'Area', 'Service',
  'Question', 'Answer', 'Page URL', 'Page path', 'gclid', 'gbraid', 'wbraid',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
  'Submitted at (browser)'
];

var ATTRIBUTION_KEYS = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium',
  'utm_campaign', 'utm_term', 'utm_content'];

// A repeat of the same mobile number and service within this window is
// treated as a double submit: no second row, no second email.
var DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

function doPost(e) {
  try {
    var data = parseBody_(e);

    // Honeypot: the form's hidden "website" field is filled only by bots.
    // Answer ok so the bot moves on, but store nothing.
    if (data.website) return json_({ ok: true, id: 'ignored' });

    var lead = validate_(data);

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var sheet = getSheet_();
      var duplicateId = findRecentDuplicate_(sheet, lead);
      if (duplicateId) return json_({ ok: true, id: duplicateId, duplicate: true });

      var id = Utilities.getUuid().slice(0, 8);
      var row = [
        new Date(), 'New', id, lead.name, lead.phone, lead.area, lead.service,
        lead.question, lead.answer, lead.page_url, lead.page_path
      ];
      ATTRIBUTION_KEYS.forEach(function (key) { row.push(lead[key]); });
      row.push(lead.submitted_at);

      // Every cell goes through safeCell_ so nothing can run as a formula.
      sheet.appendRow(row.map(safeCell_));
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }

    // The row is saved; a failed email must not turn that into an error.
    try {
      notify_(lead, id);
    } catch (mailError) {
      console.error('Lead ' + id + ' saved but email failed: ' + mailError);
    }

    return json_({ ok: true, id: id });
  } catch (error) {
    console.error('Lead rejected: ' + error.message);
    return json_({ ok: false, error: error.publicMessage || 'The lead could not be saved.' });
  }
}

// A quick check that the deployment is live: open the web app URL in a browser.
function doGet() {
  return json_({ ok: true, service: 'health-cross-leads' });
}

function parseBody_(e) {
  if (!e || !e.postData || !e.postData.contents) throw publicError_('Empty request.');
  if (e.postData.contents.length > 10000) throw publicError_('Request too large.');
  try {
    return JSON.parse(e.postData.contents);
  } catch (err) {
    throw publicError_('Invalid request.');
  }
}

function validate_(data) {
  var lead = {
    name: text_(data.name, 80),
    phone: String(data.phone || '').replace(/\D/g, ''),
    area: text_(data.area, 80),
    service: text_(data.service, 120),
    question: text_(data.question, 200),
    answer: text_(data.answer, 120),
    page_url: text_(data.page_url, 1000),
    page_path: text_(data.page_path, 300),
    submitted_at: text_(data.submitted_at, 40)
  };
  ATTRIBUTION_KEYS.forEach(function (key) { lead[key] = text_(data[key], 300); });

  if (lead.phone.length === 12 && lead.phone.indexOf('91') === 0) lead.phone = lead.phone.slice(2);
  if (lead.name.length < 2) throw publicError_('Please enter your name.');
  if (!/^[6-9]\d{9}$/.test(lead.phone)) throw publicError_('Please enter a valid 10-digit mobile number.');
  if (lead.area.length < 2) throw publicError_('Please enter your area.');
  if (!lead.service) throw publicError_('Missing service.');
  if (lead.page_url && !/^https?:\/\//i.test(lead.page_url)) lead.page_url = '';
  return lead;
}

// Plain text only: control characters removed, length capped.
function text_(value, max) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

// Formula injection: a cell starting with = + - @ (or a tab/return) would be
// read by Sheets or Excel as a formula. A leading apostrophe keeps it as text.
function safeCell_(value) {
  if (value instanceof Date) return value;
  var s = String(value == null ? '' : value);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function getSheet_() {
  var id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  var book = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
  if (!book) throw new Error('No spreadsheet: bind the script to a sheet or set SPREADSHEET_ID.');
  var sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS);
    sheet.setFrozenRows(1);
    // Keep mobile numbers as text so leading digits are never altered.
    sheet.getRange('E:E').setNumberFormat('@');
  }
  return sheet;
}

function findRecentDuplicate_(sheet, lead) {
  var last = sheet.getLastRow();
  if (last < 2) return null;
  var first = Math.max(2, last - 20);
  var rows = sheet.getRange(first, 1, last - first + 1, 7).getValues();
  var now = Date.now();
  for (var i = rows.length - 1; i >= 0; i--) {
    var received = rows[i][0] instanceof Date ? rows[i][0].getTime() : 0;
    if (now - received > DUPLICATE_WINDOW_MS) continue;
    // Stored cells may carry the apostrophe added by safeCell_.
    var storedService = String(rows[i][6]).replace(/^'/, '');
    if (String(rows[i][4]).replace(/\D/g, '') === lead.phone && storedService === lead.service) {
      return String(rows[i][2]);
    }
  }
  return null;
}

function notify_(lead, id) {
  var to = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL');
  if (!to) {
    console.warn('NOTIFY_EMAIL is not set; lead ' + id + ' saved without an email.');
    return;
  }
  var lines = [
    'New website lead (' + id + ')',
    '',
    'Name: ' + lead.name,
    'Mobile: ' + lead.phone,
    'Area: ' + lead.area,
    'Service: ' + lead.service
  ];
  if (lead.question) lines.push(lead.question + ' ' + (lead.answer || '-'));
  lines.push('Page: ' + (lead.page_url || lead.page_path));
  var source = ATTRIBUTION_KEYS.filter(function (k) { return lead[k]; })
    .map(function (k) { return k + '=' + lead[k]; });
  if (source.length) lines.push('Source: ' + source.join(', '));
  lines.push('', 'The lead is in the "' + SHEET_NAME + '" sheet with status New.');

  MailApp.sendEmail({
    to: to,
    subject: 'New lead: ' + lead.service + ' - ' + lead.area,
    body: lines.join('\n')
  });
}

function publicError_(message) {
  var error = new Error(message);
  error.publicMessage = message;
  return error;
}

function json_(object) {
  return ContentService.createTextOutput(JSON.stringify(object))
    .setMimeType(ContentService.MimeType.JSON);
}
