/**
 * KTS website enquiries -> Google Sheet.
 *
 * Paste this into the sheet's Apps Script editor (Extensions -> Apps Script) and deploy it
 * as a web app. Setup steps: integrations/google-sheets/README.md in the website repo.
 *
 * Every submission is written to the "All Leads" tab. The "Source" column says which
 * website it came from ("KTS Website").
 */

// The website forms allowed to submit. Keep in step with LeadSource in src/lib/leads.ts.
var SOURCES = ['KTS Website'];
var ALL_TAB = 'All Leads';
// Columns A-L. New columns only ever go on the end, so existing rows stay lined up.
var HEADERS = ['Timestamp', 'Source', 'Name', 'Organization', 'Institution Type', 'Email', 'Phone', 'Message', 'Page', 'Interested In',
               'Preferred Format', 'Contact Time'];

// Optional: an address to email on every new lead, e.g. 'info@ktsfinishingschool.com'.
// Leave empty for no emails. Changing it needs a new deployment version (README step 5).
var NOTIFY_EMAIL = '';

// Flood protection. The web app URL is public, so cap what any one sender, or everyone
// together, can write. A refused submission makes the website open the visitor's email
// app instead, so real people still reach you.
var MAX_PER_HOUR = 60;            // all submissions together
var MAX_PER_EMAIL_PER_HOUR = 5;   // one email address
var DUPLICATE_WINDOW_SECONDS = 300; // an identical resubmission inside this window is saved once

// Longest value kept for each field; anything longer is cut.
var LIMITS = { name: 200, organization: 200, institutionType: 50, email: 254, phone: 40, message: 5000, page: 500, interest: 100,
               format: 50, contactTime: 50 };

function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Hidden field only bots fill in: pretend it worked and keep nothing.
    if (clean_(data.website, 200)) return json_({ ok: true });

    var source = String(data.source || '');
    if (SOURCES.indexOf(source) === -1) return json_({ ok: false, error: 'unknown source' });

    var lead = {};
    Object.keys(LIMITS).forEach(function (key) { lead[key] = clean_(data[key], LIMITS[key]); });
    // The website checks these too; this catches anyone calling the script directly.
    if (lead.name.length < 2) return json_({ ok: false, error: 'name is required' });
    if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(lead.email)) return json_({ ok: false, error: 'a valid email is required' });
    var phoneDigits = lead.phone.replace(/\D/g, '').length;
    if (lead.phone && (!/^\+?[\d\s().-]+$/.test(lead.phone) || phoneDigits < 7 || phoneDigits > 15)) {
      return json_({ ok: false, error: 'invalid phone number' });
    }

    var row = [new Date(), source, lead.name, lead.organization, lead.institutionType,
               lead.email, lead.phone, lead.message, lead.page, lead.interest, lead.format, lead.contactTime].map(safeCell_);

    var cache = CacheService.getScriptCache();
    var hour = Math.floor(Date.now() / 3600000);
    var totalKey = 'total:' + hour;
    var emailKey = 'email:' + hour + ':' + hash_(lead.email.toLowerCase());
    var duplicateKey = 'dup:' + hash_([source, lead.email.toLowerCase(), lead.name, lead.message].join('|'));

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      // Double click or resend: report success without a second row.
      if (cache.get(duplicateKey)) return json_({ ok: true });
      var total = Number(cache.get(totalKey) || 0);
      var forEmail = Number(cache.get(emailKey) || 0);
      if (total >= MAX_PER_HOUR || forEmail >= MAX_PER_EMAIL_PER_HOUR) {
        return json_({ ok: false, error: 'too many submissions, try again later' });
      }

      sheet_(SpreadsheetApp.getActiveSpreadsheet(), ALL_TAB).appendRow(row);

      cache.put(totalKey, String(total + 1), 3600);
      cache.put(emailKey, String(forEmail + 1), 3600);
      cache.put(duplicateKey, '1', DUPLICATE_WINDOW_SECONDS);
    } finally {
      lock.releaseLock();
    }

    if (NOTIFY_EMAIL) notify_(source, lead);
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server error' });
  }
}

// Opening the web app URL in a browser shows this, which confirms the deployment works.
function doGet() {
  return json_({ ok: true, service: 'kts-leads', tab: ALL_TAB, sources: SOURCES });
}

/** Run once from the editor: creates the All Leads tab with headers, so the sheet is ready before the first lead. */
function setup() {
  sheet_(SpreadsheetApp.getActiveSpreadsheet(), ALL_TAB);
}

/** Run from the editor to check the script writes to the sheet without using the website. */
function testSubmission() {
  var result = doPost({ postData: { contents: JSON.stringify({
    source: 'KTS Website', name: 'Test Lead', email: 'test@example.com', phone: '+91 98765 43210',
    institutionType: 'Fresh graduate', interest: 'Not sure yet', format: 'Classroom (in person)', contactTime: 'Any time',
    message: 'Test from the Apps Script editor; delete this row.', page: 'apps-script-test'
  }) } });
  console.log(result.getContent());
}

function sheet_(ss, name) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange('A:A').setNumberFormat('yyyy-mm-dd hh:mm:ss');
    sheet.setColumnWidth(8, 400);
  }
  // Adds header cells for columns introduced since the tab was made.
  var header = sheet.getRange(1, 1, 1, HEADERS.length);
  var current = header.getValues()[0];
  for (var i = 0; i < HEADERS.length; i++) {
    if (current[i] === '') {
      sheet.getRange(1, i + 1).setValue(HEADERS[i]);
    }
  }
  header.setFontWeight('bold');
  return sheet;
}

// Short fixed-length key for the cache (keys are limited to 250 characters).
function hash_(text) {
  return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, text, Utilities.Charset.UTF_8));
}

function clean_(value, max) {
  return String(value == null ? '' : value).replace(/\s+$/, '').replace(/^\s+/, '').slice(0, max);
}

// A value starting with = + - @ would run as a formula in Sheets; the leading quote stores it as text.
function safeCell_(value) {
  return typeof value === 'string' && /^[=+\-@]/.test(value) ? "'" + value : value;
}

function notify_(source, lead) {
  try {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: lead.email,
      subject: 'New ' + source + ' lead: ' + lead.name + (lead.organization ? ' (' + lead.organization + ')' : ''),
      body: [
        'Source: ' + source,
        'Name: ' + lead.name,
        'Organization: ' + (lead.organization || '-'),
        'I am a: ' + (lead.institutionType || '-'),
        'Interested in: ' + (lead.interest || '-'),
        'Preferred format: ' + (lead.format || '-'),
        'Contact time: ' + (lead.contactTime || '-'),
        'Email: ' + lead.email,
        'Phone: ' + (lead.phone || '-'),
        'Page: ' + (lead.page || '-'),
        '',
        lead.message || '(no message)',
      ].join('\n'),
    });
  } catch (err) {
    console.error('Notification failed', err); // The row is already saved; don't fail the request.
  }
}

function json_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
