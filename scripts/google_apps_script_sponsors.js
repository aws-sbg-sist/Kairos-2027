/**
 * ==============================================================================
 * KAIROS 2027 — CORPORATE SPONSORSHIP EMAIL & SHEET WEBHOOK (Google Apps Script)
 * ==============================================================================
 *
 * Receives sponsor proposals submitted on /sponsors, logs them to a Google Sheet,
 * and sends a formatted email directly to sistawscc@gmail.com with Reply-To set
 * to the corporate sponsor's email address.
 *
 * SETUP INSTRUCTIONS (~2 minutes, completely free under Gmail quota):
 * 1. Open Google Sheets (https://sheets.new) while signed into sistawscc@gmail.com.
 * 2. Name the spreadsheet: "KAIROS 2027 — Corporate Sponsor Inquiries".
 * 3. Top menu: Extensions > Apps Script.
 * 4. Delete all existing code and paste this ENTIRE file.
 * 5. Save (Ctrl+S), select "testSetup" in the toolbar dropdown, and click "Run"
 *    once to grant Google Sheets and MailApp email permissions.
 * 6. Click "Deploy" > "New deployment" > gear icon > "Web app":
 *    - Description: "Kairos 2027 Sponsor Inquiry Emailer"
 *    - Execute as: "Me" (sistawscc@gmail.com)
 *    - Who has access: "Anyone"
 * 7. Copy the Web app URL (https://script.google.com/macros/s/.../exec) and set:
 *    SPONSOR_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
 *    in Render Dashboard > Environment Variables (and .env.local).
 */

var DEFAULT_NOTIFY_EMAIL = "sistawscc@gmail.com";

function setupSponsorHeaders(sheet) {
  var headers = [
    "Timestamp (IST)",
    "Inquiry ID",
    "Organization",
    "Partnership Tier",
    "Contact Person",
    "Corporate Email",
    "Phone / WhatsApp",
    "Custom Requirements"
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
      sheet.setColumnWidth(i, i === 8 ? 360 : 200);
    }
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(15000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    setupSponsorHeaders(sheet);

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
    var inquiryId = String(data.inquiryId || "sp-" + now.getTime());
    var toEmail = String(data.to || DEFAULT_NOTIFY_EMAIL).trim();
    var replyTo = String(data.replyTo || data.contactEmail || "").trim();
    var company = String(data.companyName || "Unknown Organization").trim();
    var contact = String(data.contactPerson || "Unknown Contact").trim();
    var contactEmail = String(data.contactEmail || "").trim();
    var contactPhone = String(data.contactPhone || "Not provided").trim();
    var tier = String(data.interestedTier || "Custom Partnership").trim();
    var requirements = String(data.customRequirements || "None specified").trim();

    sheet.appendRow([
      formattedTime,
      inquiryId,
      company,
      tier,
      contact,
      contactEmail,
      contactPhone,
      requirements
    ]);

    var subject = String(
      data.subject || ("KAIROS 2027 Sponsor Proposal: " + company + " (" + tier + ")")
    ).replace(/[\r\n]+/g, " ");

    var plainBody = String(
      data.text ||
        [
          "KAIROS 2027 — NEW CORPORATE PARTNERSHIP PROPOSAL",
          "Inquiry ID        : " + inquiryId,
          "Submitted (IST)   : " + formattedTime,
          "Organization      : " + company,
          "Partnership Tier  : " + tier,
          "Contact Person    : " + contact,
          "Corporate Email   : " + contactEmail,
          "Phone / WhatsApp  : " + contactPhone,
          "",
          "Custom Requirements / Questions:",
          requirements
        ].join("\n")
    );

    var mailOptions = {
      to: toEmail,
      subject: subject,
      body: plainBody
    };
    if (replyTo && replyTo.indexOf("@") > 0) {
      mailOptions.replyTo = replyTo;
    }
    if (data.html) {
      mailOptions.htmlBody = String(data.html);
    }

    MailApp.sendEmail(mailOptions);

    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      messageId: "gas-" + inquiryId,
      notified: toEmail,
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

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({
    status: "online",
    service: "KAIROS 2027 Corporate Sponsor Email & Sheet Webhook",
    notifyEmail: DEFAULT_NOTIFY_EMAIL
  })).setMimeType(ContentService.MimeType.JSON);
}

function testSetup() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  setupSponsorHeaders(sheet);
  Logger.log("Sponsor webhook sheet & MailApp permissions verified for " + DEFAULT_NOTIFY_EMAIL);
}
