// COLLEGIO Google Sheets receiver
// 1. Create a Google Sheet and name the first tab "Student Enquiries".
// 2. In Extensions > Apps Script, paste this code.
// 3. Deploy > New deployment > Web app.
// 4. Execute as: Me. Who has access: Anyone.
// 5. Copy the Web app URL into GOOGLE_SCRIPT_URL in script.js.
// Note: Anyone with the URL can submit an enquiry. Do not store sensitive documents or passwords here.

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Student Enquiries");
  if (!sheet) throw new Error('Create a tab named "Student Enquiries".');

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp", "Full Name", "Phone", "Email", "State", "City",
      "Course", "Branch", "Admission Year", "Consent", "Status"
    ]);
  }

  const p = e.parameter || {};
  const required = ["fullName", "phone", "state", "course", "consent"];
  required.forEach(key => {
    if (!p[key]) throw new Error("Missing required field: " + key);
  });

  sheet.appendRow([
    new Date(), p.fullName, p.phone, p.email || "", p.state, p.city || "",
    p.course, p.branch || "", p.admissionYear || "", p.consent, "New"
  ]);

  return ContentService.createTextOutput(JSON.stringify({ok:true}))
    .setMimeType(ContentService.MimeType.JSON);
}
