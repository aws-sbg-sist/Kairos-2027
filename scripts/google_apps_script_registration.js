/**
 * ==============================================================================
 * KAIROS 2027 — GOOGLE DRIVE PER-SUBMISSION FOLDER & MASTER SHEET WEBHOOK
 * ==============================================================================
 *
 * Creates a separate folder in your Google Drive for every participant who
 * submits an Individual Interest Registration, stores their formatted details
 * + raw JSON inside that folder, updates the folder when they finish Meetup &
 * AWS Builder ID verification, and maintains a live summary Google Sheet.
 *
 * SETUP INSTRUCTIONS (Takes ~2 minutes):
 * 1. Open Google Sheets (https://sheets.new) in your Google account.
 * 2. Name the spreadsheet: "KAIROS 2027 — Individual Registrations".
 * 3. Top menu: Extensions > Apps Script.
 * 4. Delete all existing code and paste this ENTIRE file.
 * 5. Click Save (Ctrl+S).
 * 6. (Recommended) Select "testSetup" in the top toolbar dropdown and click "Run"
 *    once to grant Google Drive, Docs, and Sheets permissions cleanly.
 * 7. Click "Deploy" > "New deployment".
 * 8. Click the gear icon (Select type) > "Web app":
 *    - Description: "Kairos 2027 Individual Registration Drive Webhook"
 *    - Execute as: "Me" (your Google account)
 *    - Who has access: "Anyone"
 * 9. Click "Deploy" and copy the Web app URL (https://script.google.com/macros/s/.../exec).
 * 10. In Render Dashboard > Environment Variables, set:
 *     GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
 */

var ROOT_FOLDER_NAME = "KAIROS 2027 — Individual Registrations";

function getOrCreateRootFolder() {
  var folders = DriveApp.getFoldersByName(ROOT_FOLDER_NAME);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(ROOT_FOLDER_NAME);
}

function sanitizeSegment(str, maxLen) {
  var clean = String(str || "")
    .replace(/[\\\/:*?"<>|\r\n]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (maxLen && clean.length > maxLen) {
    clean = clean.substring(0, maxLen).trim();
  }
  return clean;
}

function setupHeaders(sheet) {
  var headers = [
    "Timestamp (IST)",
    "Registration ID",
    "Full Name",
    "Year of Study",
    "College Name",
    "Department & Course",
    "Previous Hackathon Experience",
    "Email Address",
    "Phone Number",
    "Meetup Profile / Handle",
    "AWS Builder ID",
    "Verification Status",
    "Drive Folder URL"
  ];

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    var headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setBackground("#18181b");
    headerRange.setFontColor("#f4f4f5");
    headerRange.setFontWeight("bold");
    headerRange.setHorizontalAlignment("center");
    sheet.setFrozenRows(1);

    for (var i = 1; i <= headers.length; i++) {
      sheet.setColumnWidth(i, i === 13 ? 280 : 180);
    }
  }
}

function findOrCreateSubmissionFolder(rootFolder, data, regId) {
  // 1. Direct lookup if folderId was passed back from Step 1
  if (data.driveFolderId) {
    try {
      var direct = DriveApp.getFolderById(data.driveFolderId);
      if (direct) return direct;
    } catch (e) {
      // Fallback to search below
    }
  }

  // 2. Search inside root folder for folder matching [REG_ID]
  if (regId) {
    try {
      var safeRegId = String(regId).replace(/'/g, "");
      var existingByReg = rootFolder.searchFolders("title contains '" + safeRegId + "' and trashed = false");
      if (existingByReg.hasNext()) {
        return existingByReg.next();
      }
    } catch (e) {}
  }

  // 3. Search inside root folder for folder matching email
  var email = sanitizeSegment(data.email || "", 120).toLowerCase();
  if (email) {
    try {
      var safeEmail = email.replace(/'/g, "");
      var existingByEmail = rootFolder.searchFolders("title contains '" + safeEmail + "' and trashed = false");
      if (existingByEmail.hasNext()) {
        return existingByEmail.next();
      }
    } catch (e) {}
  }

  // 4. Create new dedicated submission folder
  var safeName = sanitizeSegment(data.fullName || "Participant", 50) || "Participant";
  var folderTitle = safeName + " — " + (email || "unknown") + " [" + regId + "]";
  return rootFolder.createFolder(folderTitle);
}

function upsertTextFileInFolder(folder, fileName, content, mimeType) {
  var existing = folder.getFilesByName(fileName);
  if (existing.hasNext()) {
    var file = existing.next();
    file.setContent(content);
    // Trash duplicates if any
    while (existing.hasNext()) {
      existing.next().setTrashed(true);
    }
    return file;
  }
  return folder.createFile(fileName, content, mimeType || MimeType.PLAIN_TEXT);
}

function writeOrUpdateSummaryDocument(folder, docTitle, summaryLines) {
  var plainContent = summaryLines.join("\n");

  // Always write clean readable TXT backup
  upsertTextFileInFolder(folder, "Registration_Summary.txt", plainContent, MimeType.PLAIN_TEXT);

  // Also create or update an easy-to-read Google Doc inside the folder
  try {
    var files = folder.getFilesByType(MimeType.GOOGLE_DOCS);
    var doc;
    if (files.hasNext()) {
      var existingFile = files.next();
      doc = DocumentApp.openById(existingFile.getId());
      doc.getBody().setText(plainContent);
      doc.saveAndClose();
    } else {
      doc = DocumentApp.create(docTitle);
      doc.getBody().setText(plainContent);
      doc.saveAndClose();
      DriveApp.getFileById(doc.getId()).moveTo(folder);
    }
  } catch (docErr) {
    // TXT + JSON files remain intact in the folder even if DocumentApp fails
  }
}

function buildSummaryLines(record, folderUrl) {
  return [
    "========================================================",
    "KAIROS 2027 — INDIVIDUAL INTEREST REGISTRATION RECORD",
    "========================================================",
    "",
    "Registration ID          : " + record.registrationId,
    "Submitted / Updated (IST): " + record.timestampIst,
    "Verification Status      : " + record.verificationStatus,
    "",
    "--- STEP 1: PARTICIPANT DETAILS ---",
    "Full Name                : " + record.fullName,
    "Year of Study            : " + record.yearOfStudy,
    "College Name             : " + record.institution,
    "Department & Course      : " + record.departmentAndCourse,
    "Previous Hackathon Exp.  : " + record.previousHackathonExperience,
    "Email Address            : " + record.email,
    "Phone Number             : " + record.phone,
    "",
    "--- STEP 2: COMMUNITY & AWS BUILDER VERIFICATION ---",
    "Meetup Profile / Handle  : " + (record.meetupProfileUrl || "Pending"),
    "AWS Builder ID           : " + (record.awsBuilderId || "Pending"),
    "WhatsApp Community       : " + (record.step2Completed ? "Unlocked on Portal" : "Pending Step 2"),
    "",
    "Drive Folder URL         : " + folderUrl,
    "========================================================"
  ];
}

function findRowIndexByRegOrEmail(sheet, regId, email) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return -1;

  // Registration ID is Column B (index 1), Email Address is Column H (index 7)
  var values = sheet.getRange(2, 1, lastRow - 1, 13).getValues();
  var normEmail = String(email || "").trim().toLowerCase();
  var cleanRegId = String(regId || "").trim();

  for (var i = 0; i < values.length; i++) {
    var rowRegId = String(values[i][1] || "").trim();
    var rowEmail = String(values[i][7] || "").trim().toLowerCase();
    if ((cleanRegId && rowRegId === cleanRegId) || (normEmail && rowEmail === normEmail)) {
      return i + 2; // 1-indexed sheet row
    }
  }
  return -1;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(15000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    setupHeaders(sheet);

    var data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (parseErr) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    var now = new Date();
    var formattedTime = Utilities.formatDate(now, "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss 'IST'");
    var regId = String(data.registrationId || data.id || "REG-" + Utilities.getUuid().substring(0, 8).toUpperCase());
    var email = String(data.email || "").trim().toLowerCase();
    var isStep2 = Boolean(data.step2Completed || data.action === "step2_complete_folder");

    var rootFolder = getOrCreateRootFolder();
    var submissionFolder = findOrCreateSubmissionFolder(rootFolder, data, regId);
    var folderId = submissionFolder.getId();
    var folderUrl = submissionFolder.getUrl();

    var record = {
      registrationId: regId,
      timestampIst: formattedTime,
      fullName: String(data.fullName || data.name || ""),
      yearOfStudy: String(data.yearOfStudy || ""),
      institution: String(data.institution || data.college || ""),
      departmentAndCourse: String(data.departmentAndCourse || data.department || ""),
      previousHackathonExperience: String(data.previousHackathonExperience || ""),
      email: email,
      phone: String(data.phone || ""),
      meetupProfileUrl: String(data.meetupProfileUrl || ""),
      awsBuilderId: String(data.awsBuilderId || data.awsBuilderCenterUrl || ""),
      step2Completed: isStep2,
      verificationStatus: isStep2
        ? "VERIFIED (WhatsApp Unlocked)"
        : "STEP 1 SAVED (Pending Meetup & AWS ID)",
      driveFolderId: folderId,
      driveFolderUrl: folderUrl
    };

    // Save raw JSON & human-readable Google Doc / TXT inside this submission's dedicated folder
    upsertTextFileInFolder(
      submissionFolder,
      "submission.json",
      JSON.stringify(record, null, 2),
      MimeType.PLAIN_TEXT
    );

    if (isStep2) {
      upsertTextFileInFolder(
        submissionFolder,
        "step2_verification.json",
        JSON.stringify({
          registrationId: regId,
          email: email,
          meetupProfileUrl: record.meetupProfileUrl,
          awsBuilderId: record.awsBuilderId,
          verifiedAtIst: formattedTime
        }, null, 2),
        MimeType.PLAIN_TEXT
      );
    }

    var docTitle = "KAIROS 2027 - " + sanitizeSegment(record.fullName, 50) + " [" + regId + "]";
    writeOrUpdateSummaryDocument(submissionFolder, docTitle, buildSummaryLines(record, folderUrl));

    var rowValues = [
      record.timestampIst,
      record.registrationId,
      record.fullName,
      record.yearOfStudy,
      record.institution,
      record.departmentAndCourse,
      record.previousHackathonExperience,
      record.email,
      record.phone,
      record.meetupProfileUrl,
      record.awsBuilderId,
      record.verificationStatus,
      folderUrl
    ];

    var existingRow = findRowIndexByRegOrEmail(sheet, regId, email);
    if (existingRow > 0) {
      sheet.getRange(existingRow, 1, 1, rowValues.length).setValues([rowValues]);
    } else {
      sheet.appendRow(rowValues);
    }

    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: "Registration saved to dedicated Google Drive folder and master sheet",
      registrationId: regId,
      folderId: folderId,
      folderUrl: folderUrl,
      timestamp: formattedTime
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    if (lock) {
      lock.releaseLock();
    }
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: "online",
    service: "KAIROS 2027 Individual Registration Google Drive & Sheets Webhook",
    time: new Date().toISOString()
  })).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Run this manually once in the Apps Script editor before deploying
 * to authorize Drive, Docs, and Spreadsheet permissions cleanly.
 */
function testSetup() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  setupHeaders(sheet);
  var rootFolder = getOrCreateRootFolder();
  Logger.log("Ready! Root Drive Folder: " + rootFolder.getUrl());
}
