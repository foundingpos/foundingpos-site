/**
 * Founding POS website: demo form -> "Website Submissions" Google Sheet.
 * Columns: First name, Last name, Company name, Email, Phone, Operating address,
 * Instagram handle, Date and time submitted, Time submitted (same value; legacy), City, State.
 */
const SHEET_ID = '1KoS_6scDMSGFc7deYjmFtQ0uM0U4ylQ0pRqK1lUYYfA';
const TAB = 'Submissions';

function doPost(e) {
  const d = JSON.parse(e.postData.contents || '{}');
  const now = new Date();
  const clean = v => String(v || '').slice(0, 300);
  SpreadsheetApp.openById(SHEET_ID).getSheetByName(TAB).appendRow([
    clean(d.first), clean(d.last), clean(d.company), clean(d.email),
    "'" + clean(d.phone), clean(d.address), clean(d.instagram),
    now, // Date and time submitted
    now, // Time submitted (duplicate of the column before)
    clean(d.city), clean(d.state)
  ]);
  return ContentService.createTextOutput('ok');
}
