/**
 * RSVP + QR check-in backend for the wedding website (Google Apps Script Web App).
 * Paste this whole file into Extensions > Apps Script of your Google Sheet. See README.md for the steps.
 *
 *  - doPost : the website sends each RSVP here. One row is added to the "RSVPs" sheet.
 *  - doGet  : used by the staff check-in page (checkin/index.html) to look up and tick off QR passes.
 */

// >>> CHANGE THIS to a private passcode that only your check-in team knows <<<
var CHECKIN_KEY = 'CHANGE-THIS-TO-A-SECRET-PASSCODE';

var SHEET_NAME = 'RSVPs';
var TZ = 'Africa/Lagos';
var HEADERS = ['Timestamp', 'Ticket ID', 'Name', 'Phone', 'Attending', 'Guests', 'Events', 'Message', 'Checked in', 'Checked in at', 'Note'];
var COL = { TIME: 1, TICKET: 2, NAME: 3, PHONE: 4, ATT: 5, GUESTS: 6, EVENTS: 7, MSG: 8, IN: 9, INAT: 10, NOTE: 11 };

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); }
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold').setBackground('#f3e7cc');
    sh.setFrozenRows(1);
  }
  return sh;
}

/** Stops spreadsheet formula injection: text starting with = + - @ is neutralised. */
function clean_(v, max) {
  v = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim();
  if (max) v = v.substring(0, max);
  if (/^[=+\-@\t\r]/.test(v)) v = "'" + v;
  return v;
}
function cleanPhone_(v) {
  v = String(v == null ? '' : v).replace(/[^0-9+()\- ]/g, '').trim().substring(0, 24);
  return v;                       // stored as text so leading zeros are kept
}
function norm_(code) { return String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
function json_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
function now_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss'); }

/* ------------------------------------------------------------------ RSVP from the website */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return json_({ ok: true });                        // honeypot: bots filled the hidden field
    var name = clean_(d.name, 80), ticket = clean_(d.ticketId, 24);
    if (!name || !ticket) return json_({ ok: false, error: 'missing' });
    var sh = getSheet_();
    var last = sh.getLastRow();
    var tickets = last > 1 ? sh.getRange(2, COL.TICKET, last - 1, 1).getValues() : [];
    for (var i = 0; i < tickets.length; i++) { if (norm_(tickets[i][0]) === norm_(ticket)) return json_({ ok: true, duplicate: true }); }
    var phone = cleanPhone_(d.phone), note = '';
    if (last > 1 && phone) {
      var phones = sh.getRange(2, COL.PHONE, last - 1, 1).getValues();
      for (var j = 0; j < phones.length; j++) { if (String(phones[j][0]).replace(/\D/g, '') === phone.replace(/\D/g, '')) { note = 'Repeat phone number'; break; } }
    }
    var attending = String(d.attending).toLowerCase() === 'yes' ? 'Yes' : 'No';
    var guests = attending === 'Yes' ? Math.max(1, Math.min(50, parseInt(d.guests, 10) || 1)) : 0;
    var row = last + 1;
    var range = sh.getRange(row, 1, 1, HEADERS.length);
    range.setNumberFormat('@');                                         // every cell is plain text: no formulas, keeps leading zeros
    range.setValues([[now_(), ticket.toUpperCase(), name, phone, attending, guests, clean_(d.events, 120), clean_(d.message, 400), '', '', note]]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* ------------------------------------------------------------------ staff check-in (needs the passcode) */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (!p.action) return json_({ ok: true, service: 'wedding-rsvp' });
  if (!p.key || p.key !== CHECKIN_KEY) return json_({ ok: false, error: 'unauthorized' });
  var sh = getSheet_(), last = sh.getLastRow();
  var data = last > 1 ? sh.getRange(2, 1, last - 1, HEADERS.length).getValues() : [];

  if (p.action === 'stats') {
    var passes = 0, expected = 0, arrived = 0, arrivedGuests = 0;
    data.forEach(function (r) {
      if (r[COL.ATT - 1] === 'Yes') { passes++; expected += Number(r[COL.GUESTS - 1]) || 0; if (r[COL.IN - 1] === 'YES') { arrived++; arrivedGuests += Number(r[COL.GUESTS - 1]) || 0; } }
    });
    return json_({ ok: true, passes: passes, expectedGuests: expected, checkedInPasses: arrived, checkedInGuests: arrivedGuests });
  }

  var code = norm_(p.code);
  if (!code) return json_({ ok: false, error: 'nocode' });
  for (var i = 0; i < data.length; i++) {
    var r = data[i];
    if (norm_(r[COL.TICKET - 1]) !== code) continue;
    var info = { ok: true, found: true, ticketId: r[COL.TICKET - 1], name: r[COL.NAME - 1], phone: r[COL.PHONE - 1], attending: r[COL.ATT - 1], guests: Number(r[COL.GUESTS - 1]) || 0, events: r[COL.EVENTS - 1], checkedIn: r[COL.IN - 1] === 'YES', checkedInAt: r[COL.INAT - 1] || '' };
    if (p.action === 'checkin') {
      var lock = LockService.getScriptLock(); lock.waitLock(10000);
      try {
        var rowNo = i + 2, cur = sh.getRange(rowNo, COL.IN).getValue();
        if (cur === 'YES') { info.alreadyCheckedIn = true; info.checkedIn = true; info.checkedInAt = sh.getRange(rowNo, COL.INAT).getValue(); }
        else {
          var t = now_();
          sh.getRange(rowNo, COL.IN, 1, 2).setNumberFormat('@').setValues([['YES', t]]);
          sh.getRange(rowNo, 1, 1, HEADERS.length).setBackground('#e6f4ea');
          info.checkedIn = true; info.checkedInAt = t; info.justCheckedIn = true;
        }
      } finally { lock.releaseLock(); }
    }
    return json_(info);
  }
  return json_({ ok: true, found: false });
}
