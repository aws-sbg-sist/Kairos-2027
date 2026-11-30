/**
 * ==============================================================================
 * KAIROS 2027 | GRAND EDITION — GOOGLE DRIVE REGISTRATION WEBHOOK
 * ==============================================================================
 * 
 * Instructions to install in your personal Google Drive:
 * 1. Open Google Sheets (https://sheets.new) in your personal Google account.
 * 2. Name the sheet: "KAIROS 2027 — National Registrations".
 * 3. In the top menu, go to: Extensions > Apps Script.
 * 4. Replace any existing code with this entire script.
 * 5. Click "Save" (disk icon).
 * 6. Click "Deploy" > "New deployment".
 * 7. Click the gear icon (Select type) > Choose "Web app".
 *    - Description: "Kairos 2027 Registration Webhook"
 *    - Execute as: "Me" (your email)
 *    - Who has access: "Anyone" (allows the website to send registrations securely)
 * 8. Click "Deploy". Authorize access with your Google account.
 * 9. Copy the "Web app URL" (looks like: https://script.google.com/macros/s/.../exec).
 * 10. Add this URL to your Render environment variables as:
 *     GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
 * 
 * Done! Every student registration from the website will automatically appear
 * in this Google Sheet in real time.
 */

function setupHeaders(sheet) {
  var headers = [
    "Timestamp (IST)",
    "Registration ID",
    "Full Name",
    "Email Address",
    "WhatsApp Phone",
    "College Register / Roll No",
    "Institution / College",
    "Department",
    "Year of Study",
    "City",
    "State",
    "Preferred Track",
    "T-Shirt Size",
    "GitHub Profile",
    "Meetup Profile URL",
    "Meetup RSVP Verified",
    "AWS Builder Center Profile",
    "Team Status / Code",
    "Status"
  ];
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    var headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setBackground("#18181b"); // Obsidian dark
    headerRange.setFontColor("#f4f4f5"); // Clean text
    headerRange.setFontWeight("bold");
    headerRange.setHorizontalAlignment("center");
    sheet.setFrozenRows(1);
    
    // Auto-fit column widths
    for (var i = 1; i <= headers.length; i++) {
      sheet.setColumnWidth(i, 160);
    }
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000); // 10s concurrency lock for busy hackathon traffic

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    setupHeaders(sheet);

    var data = {};
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (parseErr) {
        data = e.parameter || {};
      }
    } else if (e.parameter) {
      data = e.parameter;
    }

    var now = new Date();
    var formattedTime = Utilities.formatDate(now, "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss 'IST'");

    var row = [
      formattedTime,
      data.registrationId || data.id || "REG-" + Utilities.getUuid().substring(0, 8).toUpperCase(),
      data.fullName || data.name || "",
      data.email || "",
      data.phone || "",
      data.collegeRegNo || data.regNo || "",
      data.institution || data.college || "",
      data.department || "",
      data.yearOfStudy || "",
      data.city || "",
      data.state || "",
      data.preferredTrack || data.track || "",
      data.tShirtSize || data.tshirtSize || "",
      data.githubUrl || data.githubUsername || "",
      data.meetupProfileUrl || "",
      data.meetupVerified ? "VERIFIED (YES)" : "PENDING (NO)",
      data.awsBuilderCenterUrl || "",
      data.teamCode || data.teamStatus || "",
      data.status || "Registered"
    ];

    sheet.appendRow(row);

    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: "Registration successfully recorded in Google Sheets",
      timestamp: formattedTime
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: "online",
    service: "KAIROS 2027 Google Sheets Registration Webhook",
    time: new Date().toISOString()
  })).setMimeType(ContentService.MimeType.JSON);
}
