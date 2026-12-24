const CONFIG = {
  SHEET_NAME: 'Applications',
  DRIVE_FOLDER_NAME: 'TW&D Recruitment Documents',
  MANAGEMENT_EMAIL: 'admin@twdengineeringconsult.com',
  COMPANY_NAME: 'TW&D Engineering Consult & Services Ltd',
  TIMEZONE: 'Africa/Lagos'
};

const HEADERS = [
  'Application ID',
  'Timestamp',
  'Applicant Name',
  'Email',
  'Phone',
  'Position',
  'Location',
  'Qualifications',
  'Experience',
  'Professional Registration',
  'Application Letter',
  'CV Link',
  'Supporting Documents',
  'Status',
  'Interview Date',
  'Interview Time',
  'Interview Location',
  'Interview Type',
  'Management Notes',
  'Aptitude Test Status',
  'Aptitude Score',
  'Aptitude Submitted At',
  'AI Assessment',
  'Applicant Email Status',
  'Management Email Status',
  'Email Error',
  'Email Attempts',
  'Next Email Attempt At',
  'Aptitude Username',
  'Aptitude Password Hash',
  'Aptitude Test Link',
  'Approval Email Status'
];

const VALID_STATUSES = [
  'Application Received',
  'Under Review',
  'Shortlisted',
  'Interview Scheduled',
  'Successful',
  'Not Selected'
];

/**
 * Public recruitment portal.
 */
function doGet(e) {
  const page = e && e.parameter && String(e.parameter.page || '').toLowerCase();
  if (page === 'placement') return HtmlService.createHtmlOutputFromFile('Placement').setTitle('TW&D NYSC & SIWES Placement').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  const file = page === 'aptitude' ? 'Aptitude' : 'Application';
  return HtmlService.createHtmlOutputFromFile(file)
    .setTitle(page === 'aptitude' ? CONFIG.COMPANY_NAME + ' Aptitude Test' : CONFIG.COMPANY_NAME + ' Careers')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * First-time setup.
 * Safe to run repeatedly. It does not delete applications.
 */
function setupRecruitment() {
  const ss = getRecruitmentSpreadsheet_();
  const sheet = getApplicationsSheet_(ss);
  const folder = getRecruitmentFolder_();

  PropertiesService.getScriptProperties().setProperties({
    SHEET_ID: ss.getId(),
    FOLDER_ID: folder.getId()
  });

  installStatusTrigger_();
  installRecruitmentEmailTrigger_();

  return {
    ok: true,
    spreadsheetId: ss.getId(),
    sheetUrl: ss.getUrl(),
    folderUrl: folder.getUrl(),
    message: 'Recruitment system is ready.'
  };
}

/**
 * Creates or returns the recruitment spreadsheet.
 * This works even when the Apps Script project is standalone.
 */
function getRecruitmentSpreadsheet_() {
  const props = PropertiesService.getScriptProperties();
  const savedId = props.getProperty('SHEET_ID');

  if (savedId) {
    try {
      return SpreadsheetApp.openById(savedId);
    } catch (err) {
      props.deleteProperty('SHEET_ID');
    }
  }

  // Reuse the existing recruitment spreadsheet if this project has lost its
  // Script Property, rather than silently creating a second spreadsheet.
  const files = DriveApp.getFilesByName(CONFIG.COMPANY_NAME + ' Recruitment');
  if (files.hasNext()) {
    const file = files.next();
    try {
      const ss = SpreadsheetApp.openById(file.getId());
      props.setProperty('SHEET_ID', ss.getId());
      return ss;
    } catch (err) {
      // Continue below and create a valid spreadsheet if the matching file
      // is not a spreadsheet or cannot be opened.
    }
  }

  const ss = SpreadsheetApp.create(CONFIG.COMPANY_NAME + ' Recruitment');
  props.setProperty('SHEET_ID', ss.getId());
  return ss;
}

/**
 * Creates/repairs the Applications sheet without deleting existing data.
 */
function getApplicationsSheet_(ss) {
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }

  // Expand the sheet before reading/writing the newly added aptitude columns.
  if (sheet.getMaxColumns() < HEADERS.length) {
    sheet.insertColumnsAfter(sheet.getMaxColumns(), HEADERS.length - sheet.getMaxColumns());
  }

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  } else {
    const existing = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
    let changed = false;

    for (let i = 0; i < HEADERS.length; i++) {
      if (!existing[i]) {
        existing[i] = HEADERS[i];
        changed = true;
      }
    }

    if (changed) {
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([existing]);
    }
  }

  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  sheet.autoResizeColumns(1, HEADERS.length);

  return sheet;
}

/**
 * Creates or returns the private recruitment document folder.
 */
function getRecruitmentFolder_() {
  const props = PropertiesService.getScriptProperties();
  const savedId = props.getProperty('FOLDER_ID');

  if (savedId) {
    try {
      return DriveApp.getFolderById(savedId);
    } catch (err) {
      props.deleteProperty('FOLDER_ID');
    }
  }

  const folders = DriveApp.getFoldersByName(CONFIG.DRIVE_FOLDER_NAME);
  const folder = folders.hasNext()
    ? folders.next()
    : DriveApp.createFolder(CONFIG.DRIVE_FOLDER_NAME);

  props.setProperty('FOLDER_ID', folder.getId());
  return folder;
}

/**
 * Installs exactly one spreadsheet edit trigger.
 * This is an installable trigger, so MailApp is authorized when it runs.
 */
function installStatusTrigger_() {
  const props = PropertiesService.getScriptProperties();
  const sheetId = props.getProperty('SHEET_ID');

  if (!sheetId) {
    throw new Error('No recruitment spreadsheet is configured. Run setupRecruitment().');
  }

  const triggers = ScriptApp.getProjectTriggers();

  triggers.forEach(function(trigger) {
    if (trigger.getHandlerFunction() === 'onRecruitmentEdit') {
      ScriptApp.deleteTrigger(trigger);
    }
  });

  ScriptApp.newTrigger('onRecruitmentEdit')
    .forSpreadsheet(sheetId)
    .onEdit()
    .create();
}

/**
 * Run this manually if you ever need to reinstall the edit trigger.
 */
function reinstallStatusTrigger() {
  setupRecruitment();
  return 'Status trigger installed successfully.';
}

/**
 * Receives a public application from Application.html.
 */
function submitApplication(data) {
  if (!data) {
    throw new Error('No application data was received.');
  }

  const placement = data.placement ? validatePlacement_(data.placement) : null;
  if (placement) data.position = placement.program === 'NYSC' ? 'NYSC Corps Member Placement' : 'SIWES / Industrial Training Placement';
  if (!placement && isPlacementPosition_(data.position)) throw new Error('Please use the dedicated NYSC / SIWES placement application.');
  const required = ['name', 'email', 'phone', 'position', 'location', 'qualifications', 'experience', 'letter'];

  required.forEach(function(field) {
    if (!String(data[field] || '').trim()) {
      throw new Error('Please provide: ' + field);
    }
  });

  const email = String(data.email).trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Please provide a valid email address.');
  }

  const props = PropertiesService.getScriptProperties();

  if (!props.getProperty('SHEET_ID') || !props.getProperty('FOLDER_ID')) {
    setupRecruitment();
  }

  const sheetId = props.getProperty('SHEET_ID');
  const folderId = props.getProperty('FOLDER_ID');

  const sheet = SpreadsheetApp
    .openById(sheetId)
    .getSheetByName(CONFIG.SHEET_NAME);

  if (!sheet) {
    throw new Error('Applications sheet is missing. Run setupRecruitment().');
  }

  const folder = DriveApp.getFolderById(folderId);

  // IMPORTANT: record the application BEFORE processing optional files.
  // A Drive/file failure must never prevent the applicant from appearing in the spreadsheet.
  const now = new Date();
  const id =
    'TWD-' +
    Utilities.formatDate(now, CONFIG.TIMEZONE, 'yyyyMMdd-HHmmss') + '-' +
    Utilities.getUuid().slice(0, 6).toUpperCase();

  const row = [
    id,
    now,
    String(data.name).trim(),
    email,
    String(data.phone).trim(),
    String(data.position).trim(),
    String(data.location).trim(),
    String(data.qualifications).trim(),
    String(data.experience).trim(),
    String(data.registration || '').trim(),
    String(data.letter).trim(),
    '',
    '',
    'Application Received',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    'PENDING',
    'PENDING',
    '',
    0,
    ''
  ];

  while (row.length < HEADERS.length) row.push('');

  const submitLock=LockService.getScriptLock();submitLock.waitLock(10000);
  let applicationRowNumber;
  try {
    const placementStorage=placement?placementSheet_(sheet.getParent()):null;
    applicationRowNumber=sheet.getLastRow()+1;
    sheet.getRange(applicationRowNumber,1,1,HEADERS.length).setValues([row.map(recruitmentCell_)]);
    if(placement){
      placementStorage.appendRow([id,JSON.stringify(placement),'','','','']);
      sheet.getRange(applicationRowNumber,14).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(VALID_STATUSES.concat(['Approved','Placement Approved']),true).setAllowInvalid(false).build());
    }
    SpreadsheetApp.flush();
  }finally{submitLock.releaseLock();}

  // Process uploaded files after the application record is safely written.
  // File failures are recorded in the spreadsheet instead of cancelling the application.
  let cvUrl = '';
  let docsUrl = '';
  const fileErrors = [];

  try {
    if (data.cv && data.cv.base64) {
      const bytes = Utilities.base64Decode(data.cv.base64);
      const blob = Utilities.newBlob(
        bytes,
        data.cv.mimeType || 'application/octet-stream',
        data.cv.name || id + '-CV'
      );
      cvUrl = folder.createFile(blob).getUrl();
      sheet.getRange(applicationRowNumber, 12).setValue(cvUrl);row[11]=cvUrl;
    }
  } catch (e) {
    fileErrors.push('CV: ' + (e.message || String(e)));
  }

  try {
    if (data.supporting && data.supporting.base64) {
      const bytes = Utilities.base64Decode(data.supporting.base64);
      const blob = Utilities.newBlob(
        bytes,
        data.supporting.mimeType || 'application/octet-stream',
        data.supporting.name || id + '-Supporting'
      );
      docsUrl = folder.createFile(blob).getUrl();
      sheet.getRange(applicationRowNumber, 13).setValue(docsUrl);row[12]=docsUrl;
    }
  } catch (e) {
    fileErrors.push('Supporting document: ' + (e.message || String(e)));
  }

  if (fileErrors.length) {
    sheet.getRange(applicationRowNumber, 26).setValue(
      'Application recorded; file upload issue: ' + fileErrors.join(' | ').slice(0, 900)
    );
  }

  // Send both confirmation messages immediately after the application row is
  // safely stored. If email delivery fails, the application remains recorded
  // and the exact error is written to the sheet for retry/diagnosis.
  let applicantEmailSent = false;
  let managementEmailSent = false;
  const emailErrors = [];

  try {
    sendApplicantReceiptEmail_(row);
    applicantEmailSent = true;
    sheet.getRange(applicationRowNumber, 24).setValue('SENT');
  } catch (e) {
    emailErrors.push('Applicant email: ' + (e.message || String(e)));
    sheet.getRange(applicationRowNumber, 24).setValue('PENDING');
  }

  try {
    sendManagementNewApplicationEmail_(row);
    managementEmailSent = true;
    sheet.getRange(applicationRowNumber, 25).setValue('SENT');
  } catch (e) {
    emailErrors.push('Management email: ' + (e.message || String(e)));
    sheet.getRange(applicationRowNumber, 25).setValue('PENDING');
  }

  if (emailErrors.length) {
    sheet.getRange(applicationRowNumber, 26).setValue(emailErrors.join(' | ').slice(0, 1000));
  }

  const ssUrl = sheet.getParent().getUrl();

  return {
    ok: true,
    id: id,
    applicantEmailSent: applicantEmailSent,
    managementEmailSent: managementEmailSent,
    emailQueued: emailErrors.length > 0,
    message: 'Application submitted successfully. Your reference is ' + id +
      '. Confirmation email: ' + (applicantEmailSent ? 'sent.' : 'pending.') +
      ' Your application has been recorded for management review.'
  };
}

/**
 * Installs exactly one 1-minute background email queue trigger.
 * Application submission never waits for email delivery.
 */
function installRecruitmentEmailTrigger_() {
  ScriptApp.getProjectTriggers().forEach(function(trigger) {
    if (trigger.getHandlerFunction() === 'processRecruitmentEmailQueue') {
      ScriptApp.deleteTrigger(trigger);
    }
  });

  ScriptApp.newTrigger('processRecruitmentEmailQueue')
    .timeBased()
    .everyMinutes(1)
    .create();
}

/**
 * Public/manual helper to reinstall the background email trigger.
 */
function reinstallRecruitmentEmailTrigger() {
  installRecruitmentEmailTrigger_();
  return 'Recruitment email queue trigger installed successfully.';
}

/**
 * Background worker. It retries pending email jobs without blocking applicants.
 * Column 24 = applicant status, 25 = management status, 26 = error.
 */
function processRecruitmentEmailQueue() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return 'Another recruitment email worker is already running.';

  try {
    const sheet = getApplicationsSheet_(getRecruitmentSpreadsheet_());
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return 'No recruitment emails pending.';

    const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    let processed = 0;
    const nowMs = Date.now();

    for (let i = 0; i < rows.length && processed < 3; i++) {
      const row = rows[i];

      // Ignore blank/test/incomplete rows. They must never become email jobs.
      // A real application always has an Application ID, applicant name, email and position.
      const rowId = String(row[0] || '').trim();
      const rowName = String(row[2] || '').trim();
      const rowEmail = String(row[3] || '').trim();
      const rowPosition = String(row[5] || '').trim();
      if (!rowId || !rowName || !rowEmail || !rowPosition) {
        continue;
      }

      const applicantStatus = String(row[23] || 'PENDING').trim();
      const managementStatus = String(row[24] || 'PENDING').trim();
      const attempts = Number(row[26] || 0);
      const nextAttempt = row[27] ? new Date(row[27]).getTime() : 0;

      if (applicantStatus === 'SENT' && managementStatus === 'SENT') continue;
      if (nextAttempt && nextAttempt > nowMs) continue;

      const rowNumber = i + 2;
      let applicantError = '';
      let managementError = '';
      let hadFailure = false;

      if (applicantStatus !== 'SENT') {
        try {
          sendApplicantReceiptEmail_(row);
          sheet.getRange(rowNumber, 24).setValue('SENT');
        } catch (e) {
          hadFailure = true;
          applicantError = e.message || String(e);
          sheet.getRange(rowNumber, 24).setValue('PENDING');
        }
      }

      if (managementStatus !== 'SENT') {
        try {
          sendManagementNewApplicationEmail_(row);
          sheet.getRange(rowNumber, 25).setValue('SENT');
        } catch (e) {
          hadFailure = true;
          managementError = e.message || String(e);
          sheet.getRange(rowNumber, 25).setValue('PENDING');
        }
      }

      const combinedError = [applicantError, managementError].filter(Boolean).join(' | ');
      if (combinedError) {
        sheet.getRange(rowNumber, 26).setValue(combinedError.slice(0, 1000));
      } else {
        sheet.getRange(rowNumber, 26).clearContent();
      }

      const newAttempts = hadFailure ? attempts + 1 : attempts;
      sheet.getRange(rowNumber, 27).setValue(newAttempts);

      if (hadFailure) {
        const delayMinutes = Math.min(60, Math.pow(2, Math.min(newAttempts, 6)) * 5);
        sheet.getRange(rowNumber, 28).setValue(
          new Date(Date.now() + delayMinutes * 60 * 1000)
        );
      } else {
        sheet.getRange(rowNumber, 28).clearContent();
      }

      processed++;
      Utilities.sleep(500);
    }

    const aptitudeJobs=processAptitudeInvitationQueue_(sheet,3);
    const placementJobs=processPlacementQueue_(sheet,2);
    return 'Processed '+processed+' receipt jobs; aptitude invitations: '+aptitudeJobs+'; placement links: '+placementJobs+'.';
  } finally {
    lock.releaseLock();
  }
}

/**
 * Email management when a new application arrives.
 */
function sendManagementNewApplicationEmail_(row) {
  const id = String(row[0] || '').trim();
  const name = String(row[2] || '').trim();
  const applicantEmail = String(row[3] || '').trim();
  const phone = String(row[4] || '').trim();
  const position = String(row[5] || '').trim();
  const location = String(row[6] || '').trim();

  if (!id || !name || !applicantEmail || !position) {
    throw new Error('Refusing to send an empty/incomplete management application email.');
  }
  const email = applicantEmail;
  const cvUrl = row[11];
  const docsUrl = row[12];

  const html =
    '<h2>New TW&D Job Application</h2>' +
    '<p><b>Application ID:</b> ' + escapeHtml_(id) + '</p>' +
    '<p><b>Name:</b> ' + escapeHtml_(name) + '</p>' +
    '<p><b>Email:</b> ' + escapeHtml_(email) + '</p>' +
    '<p><b>Phone:</b> ' + escapeHtml_(phone) + '</p>' +
    '<p><b>Position:</b> ' + escapeHtml_(position) + '</p>' +
    '<p><b>Location:</b> ' + escapeHtml_(location) + '</p>' +
    '<p><b>CV:</b> ' + (cvUrl ? '<a href="' + cvUrl + '">Open CV</a>' : 'Not supplied') + '</p>' +
    '<p><b>Supporting document:</b> ' + (docsUrl ? '<a href="' + docsUrl + '">Open document</a>' : 'Not supplied') + '</p>';

  return sendTransactionalEmail_(CONFIG.MANAGEMENT_EMAIL, 'New TW&D job application: ' + position, html);
}

/**
 * Confirmation email to applicant.
 */
function sendApplicantReceiptEmail_(row) {
  const id = row[0];
  const name = row[2];
  const email = row[3];
  const position = row[5];

  return sendTransactionalEmail_(
    email,
    'Application received — TW&D Engineering Consult & Services Ltd',
    '<p>Dear ' + escapeHtml_(name) + ',</p>' +
    '<p>Thank you for applying to <b>' + CONFIG.COMPANY_NAME + '</b>.</p>' +
    '<p><b>Application reference:</b> ' + escapeHtml_(id) + '</p>' +
    '<p><b>Position:</b> ' + escapeHtml_(position) + '</p>' +
    '<p>Your application has been received and will be reviewed by our management team. We will contact you regarding the next stage.</p>' +
    '<p>Regards,<br><b>' + CONFIG.COMPANY_NAME + '</b></p>'
  );
}

/**
 * Main status email function.
 * Expects a spreadsheet Range containing exactly one application row.
 */
function sendStatusEmail(row) {
  if (!row || typeof row.getValues !== 'function') throw new Error('No valid application row was supplied.');
  const values=row.getValues()[0];
  const id=values[0], name=values[2], email=String(values[3]||'').trim(), position=values[5], status=String(values[13]||'').trim();
  if(!email) throw new Error('This application does not contain an applicant email address.');
  if(!status) throw new Error('This application does not contain a status.');

  if(status==='Placement Approved'){
    if(!isPlacementPosition_(position)) throw new Error('Placement approval is only for NYSC/SIWES applications.');
    const lock=LockService.getScriptLock();lock.waitLock(10000);
    try{return issuePlacementLetterLink_(row);}finally{lock.releaseLock();}
  }
  if(aptitudeApprovalStatus_(status)) return approveApplicantForAptitude_(row);

  let subject='TW&D application update — '+status;
  let body='<p>Dear '+escapeHtml_(name||'Applicant')+',</p><p>Your application with <b>'+CONFIG.COMPANY_NAME+'</b> has been updated.</p><p><b>Application Reference:</b> '+escapeHtml_(id)+'</p><p><b>Position:</b> '+escapeHtml_(position)+'</p><p><b>Status:</b> '+escapeHtml_(status)+'</p>';
  if(status==='Interview Scheduled'){
    body+='<h3>Interview Details</h3><p><b>Date:</b> '+formatValue_(values[14],'To be confirmed')+'</p><p><b>Time:</b> '+formatValue_(values[15],'To be confirmed')+'</p><p><b>Location:</b> '+escapeHtml_(values[16]||'To be confirmed')+'</p><p><b>Type:</b> '+escapeHtml_(values[17]||'To be confirmed')+'</p>';
  }
  body+='<p>Thank you for your interest in joining TW&D Engineering Consult & Services Ltd.</p><p>Regards,<br><b>'+CONFIG.COMPANY_NAME+'</b></p>';
  sendTransactionalEmail_(email,subject,body);
  return 'Status email sent successfully to '+email;
}

function aptitudeApprovalStatus_(status){
  return ['successful','approved','aptitude approved'].includes(String(status||'').trim().toLowerCase());
}
function aptitudeRetryKey_(id){return 'APTITUDE_RETRY_'+String(id);}
function aptitudeInvitationPassword_(id){
  const props=PropertiesService.getScriptProperties();
  let key=props.getProperty('APTITUDE_INVITATION_SECRET_V1');
  if(!key){key=Utilities.getUuid()+Utilities.getUuid()+Utilities.getUuid();props.setProperty('APTITUDE_INVITATION_SECRET_V1',key);}
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(String(id),key)).replace(/=+$/,'').slice(0,20);
}
function approveApplicantForAptitude_(row) {
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(10000))return 'Approval saved. Aptitude invitation is queued for automatic delivery.';
  try{return deliverAptitudeInvitation_(row);}
  finally{lock.releaseLock();}
}
// Called with script lock held. A retry uses the same private credentials,
// even when the mail provider accepted a message but the response was lost.
function deliverAptitudeInvitation_(row) {
  const values=row.getValues()[0],sheet=row.getSheet(),rowNumber=row.getRow();
  const id=String(values[0]||'').trim(),name=String(values[2]||'Applicant'),email=String(values[3]||'').trim(),position=String(values[5]||'');
  if(!aptitudeApprovalStatus_(values[13]))return 'Application is not approved for aptitude.';
  if(!id||!email||!position)return 'Incomplete application; correct the recruitment record.';
  if(String(values[31]||'').trim().toUpperCase()==='SENT')return 'Aptitude invitation already sent.';
  // An existing test must not be reset or its credentials replaced.
  if(/SUBMITTED|COMPLETED|APPROVED|REJECTED/i.test(String(values[19]||'')))return 'Aptitude assessment already completed or under review.';
  const props=PropertiesService.getScriptProperties(),retryKey=aptitudeRetryKey_(id);
  let retry={attempts:0,next:0};
  try{retry=JSON.parse(props.getProperty(retryKey)||'{"attempts":0,"next":0}');}catch(ignore){}
  if(Number(retry.next||0)>Date.now())return 'Invitation queued for automatic retry.';
  try{
    const username=values[28]?String(values[28]):generateAptitudeUsername_(id);
    const password=aptitudeInvitationPassword_(id),hash=hashAptitudePassword_(password),testUrl=getAptitudeTestUrl_();
    sheet.getRange(rowNumber,29,1,4).setValues([[username,hash,testUrl,'PENDING']]);
    SpreadsheetApp.flush();
    const html='<div style="font-family:Arial,sans-serif;max-width:620px;margin:auto;color:#173451"><div style="background:#08294f;color:#fff;padding:20px;border-bottom:4px solid #c39b3c"><b>TW&amp;D ENGINEERING CONSULT &amp; SERVICES LTD</b><h2>Aptitude test invitation</h2></div><p>Dear '+escapeHtml_(name)+',</p><p>Your application for <b>'+escapeHtml_(position)+'</b> has been approved for the aptitude assessment.</p><div style="background:#f3f6fa;padding:16px"><p><b>Application reference:</b> '+escapeHtml_(id)+'</p><p><b>Username:</b> '+escapeHtml_(username)+'</p><p><b>Temporary password:</b> '+escapeHtml_(password)+'</p><p><a href="'+escapeHtml_(testUrl)+'" style="background:#07539c;color:#fff;padding:12px;text-decoration:none;display:inline-block">Open your aptitude test</a></p><p>'+escapeHtml_(testUrl)+'</p></div><p>50 questions · 1 hour · one submission. Keep your login details private.</p><p>Regards,<br>TW&amp;D Recruitment</p></div>';
    sendTransactionalEmail_(email,'TW&D Aptitude Test — Approved Invitation',html);
    sheet.getRange(rowNumber,32).setValue('SENT');
    props.deleteProperty(retryKey);
    if(/^Aptitude (approval|invitation) email failed:/i.test(String(values[25]||'')))sheet.getRange(rowNumber,26).clearContent();
    return 'Aptitude invitation sent to the registered email.';
  }catch(err){
    const attempts=Math.max(0,Number(retry.attempts)||0)+1;
    const delay=Math.min(60,Math.pow(2,Math.min(attempts,5)));
    props.setProperty(retryKey,JSON.stringify({attempts,next:Date.now()+delay*60000}));
    sheet.getRange(rowNumber,32).setValue('PENDING');
    sheet.getRange(rowNumber,26).setValue(('Aptitude invitation email failed: '+String(err.message||err)).slice(0,900));
    return 'Approval saved. Invitation delivery will retry automatically.';
  }
}
function processAptitudeInvitationQueue_(sheet,limit){
  if(!sheet||sheet.getLastRow()<2)return 0;
  const rows=sheet.getRange(2,1,sheet.getLastRow()-1,HEADERS.length).getValues(),props=PropertiesService.getScriptProperties();
  let count=0;
  for(let i=0;i<rows.length&&count<limit;i++){
    const v=rows[i],id=String(v[0]||'').trim();
    if(!id||!v[2]||!v[3]||!v[5]||!aptitudeApprovalStatus_(v[13])||String(v[31]||'').trim().toUpperCase()==='SENT'||/SUBMITTED|COMPLETED|APPROVED|REJECTED/i.test(String(v[19]||'')))continue;
    let next=0;try{next=Number(JSON.parse(props.getProperty(aptitudeRetryKey_(id))||'{}').next)||0;}catch(ignore){}
    if(next>Date.now())continue;
    deliverAptitudeInvitation_(sheet.getRange(i+2,1,1,HEADERS.length));count++;
  }
  return count;
}

function generateAptitudeUsername_(applicationId){
  return 'TWD-'+String(applicationId).replace(/[^A-Za-z0-9]/g,'').slice(-10).toUpperCase();
}
function generateAptitudePassword_(){
  const chars='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'; let p='';
  for(let i=0;i<12;i++) p+=chars.charAt(Math.floor(Math.random()*chars.length));
  return p;
}
function hashAptitudePassword_(password){
  const bytes=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,String(password),Utilities.Charset.UTF_8);
  return bytes.map(function(b){const v=(b<0?b+256:b).toString(16);return v.length===1?'0'+v:v;}).join('');
}
function getAptitudeTestUrl_(){
  return 'https://script.google.com/macros/s/AKfycby3IUokJR9f7lufO9vXF845KReC2IMdavtdnnrjXDT21lw5pb6y1n641kiAdUO9u8Jqlg/exec?page=aptitude';
}
function resendAptitudeApprovalForRow(rowNumber){
  rowNumber=Number(rowNumber);
  if(!rowNumber||rowNumber<2) throw new Error('Enter a valid application row number.');
  const sheet=getApplicationsSheet_(SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID')));
  if(rowNumber>sheet.getLastRow()) throw new Error('That row does not exist.');
  const status=String(sheet.getRange(rowNumber,14).getValue()||'').trim();
  if(!aptitudeApprovalStatus_(status)) throw new Error('Only an approved applicant can receive aptitude-test credentials.');
  // Compatibility with the old dashboard: never reset delivered credentials.
  return approveApplicantForAptitude_(sheet.getRange(rowNumber,1,1,HEADERS.length));
}

/**
 * Automatically runs when management edits the Applications spreadsheet.
 * Only a change in column 14 (Status) sends an applicant email.
 */
function onRecruitmentEdit(e) {
  if (!e || !e.range) return;

  const range = e.range;
  const sheet = range.getSheet();

  if (range.getRow() === 1) return;

  // Applicant recruitment status changes.
  if (sheet.getName() === CONFIG.SHEET_NAME) {
    if (range.getColumn() !== 14) return;
    const rowNumber = range.getRow();
    const row = sheet.getRange(rowNumber, 1, 1, HEADERS.length);
    const status = String(sheet.getRange(rowNumber, 14).getValue() || '').trim();
    if (!status) return;
    sendStatusEmail(row);
    return;
  }

  // Aptitude result approval: management changes Admin Decision (column 14)
  // to APPROVED after reviewing the AI score/report.
  if (sheet.getName() === 'Aptitude Tests') {
    if (range.getColumn() !== 14) return;
    const decision = String(sheet.getRange(range.getRow(), 14).getValue() || '').trim().toUpperCase();
    if (decision !== 'APPROVED') return;
    const testId = String(sheet.getRange(range.getRow(), 1).getValue() || '').trim();
    if (!testId) return;
    approveAptitudeResult(testId, String(sheet.getRange(range.getRow(), 14).getValue() || '').trim());
  }
}

/**
 * Sends the status email for a specific spreadsheet row.
 * Example: run sendStatusEmailForRow(2)
 */
function sendStatusEmailForRow(rowNumber) {
  rowNumber = Number(rowNumber);

  if (!rowNumber || rowNumber < 2) {
    throw new Error('Enter a valid application row number, for example 2.');
  }

  const sheet = getApplicationsSheet_(
    SpreadsheetApp.openById(
      PropertiesService.getScriptProperties().getProperty('SHEET_ID')
    )
  );

  if (rowNumber > sheet.getLastRow()) {
    throw new Error('That row does not exist.');
  }

  return sendStatusEmail(
    sheet.getRange(rowNumber, 1, 1, HEADERS.length)
  );
}

/**
 * Fully automatic test.
 * Creates a separate TEST application and sends its status email
 * to the management email address.
 */
function testStatusEmail() {
  const setup = setupRecruitment();

  const ss = SpreadsheetApp.openById(setup.spreadsheetId);
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);

  const now = new Date();
  const id =
    'TEST-' +
    Utilities.formatDate(now, CONFIG.TIMEZONE, 'yyyyMMdd-HHmmss');

  const testRow = [
    id,
    now,
    'TW&D Test Applicant',
    CONFIG.MANAGEMENT_EMAIL,
    '08000000000',
    'Site Engineer / Project Engineer',
    'Ibadan, Oyo State',
    'Test Engineering Qualification',
    'Test Professional Experience',
    'Test Registration',
    'This is an automated recruitment system test.',
    '',
    '',
    'Interview Scheduled',
    'Test Interview Date',
    '10:00 AM',
    'TW&D Engineering Office',
    'In Person',
    'Automated system test'
  ];

  sheet.appendRow(testRow);

  const rowNumber = sheet.getLastRow();

  const result = sendStatusEmail(
    sheet.getRange(rowNumber, 1, 1, HEADERS.length)
  );

  return 'SUCCESS — ' + result + ' | Test ID: ' + id;
}

/**
 * Tests basic outgoing email without touching the Applications sheet.
 */
function testApplicantConfirmationEmail() {
  const to = CONFIG.MANAGEMENT_EMAIL;
  const result = sendTransactionalEmail_(
    to,
    'TW&D Recruitment Email Diagnostic',
    '<h2>TW&D Recruitment Email Diagnostic</h2>' +
    '<p>This is a diagnostic email from the TW&D recruitment system.</p>' +
    '<p>If you received this message, outgoing email is working.</p>' +
    '<p><b>Recipient:</b> ' + escapeHtml_(to) + '</p>' +
    '<p><b>Time:</b> ' +
    escapeHtml_(Utilities.formatDate(new Date(), CONFIG.TIMEZONE, 'dd MMMM yyyy, HH:mm:ss')) +
    '</p>'
  );
  return 'SUCCESS: confirmation-email transport is working. Test sent to ' + to;
}

function testRecruitmentEmail() {
  MailApp.sendEmail({
    to: CONFIG.MANAGEMENT_EMAIL,
    subject: 'TW&D Recruitment System Test',
    htmlBody:
      '<h2>TW&D Recruitment System Test</h2>' +
      '<p>This confirms that the recruitment system can send email successfully.</p>' +
      '<p>If you received this message, email authorization is working.</p>'
  });

  return 'Test email sent to ' + CONFIG.MANAGEMENT_EMAIL;
}

/**
 * Checks the recruitment system configuration.
 */
function checkRecruitmentSetup() {
  const props = PropertiesService.getScriptProperties();
  const sheetId = props.getProperty('SHEET_ID');
  const folderId = props.getProperty('FOLDER_ID');

  if (!sheetId) {
    return {
      ok: false,
      message: 'SHEET_ID is missing. Run setupRecruitment().'
    };
  }

  const ss = SpreadsheetApp.openById(sheetId);
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);

  const triggers = ScriptApp.getProjectTriggers()
    .filter(function(trigger) {
      return trigger.getHandlerFunction() === 'onRecruitmentEdit';
    });

  return {
    ok: true,
    spreadsheetUrl: ss.getUrl(),
    spreadsheetId: sheetId,
    applicationsSheetExists: !!sheet,
    applicationCount: sheet ? Math.max(0, sheet.getLastRow() - 1) : 0,
    folderConfigured: !!folderId,
    statusTriggersInstalled: triggers.length,
    message: 'Recruitment system check completed.'
  };
}

/**
 * Simple helper for HTML-safe email text.
 */
function escapeHtml_(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Formats dates and ordinary values safely for emails.
 */
function formatValue_(value, fallback) {
  if (value === '' || value == null) return fallback;

  if (Object.prototype.toString.call(value) === '[object Date]' && !isNaN(value.getTime())) {
    return escapeHtml_(
      Utilities.formatDate(value, CONFIG.TIMEZONE, 'dd MMMM yyyy')
    );
  }

  return escapeHtml_(value);
}


/* ============================================================
   AI APTITUDE TEST SYSTEM
   Requires Script Property: GEMINI_API_KEY
   Optional Script Property: GEMINI_MODEL
   ============================================================ */

const APTITUDE_HEADERS = [
  'Test ID','Application ID','Position','Applicant Email','Status',
  'Started At','Expires At','Submitted At','Score','Score Over 100','AI Assessment',
  'Questions JSON','Answers JSON','Admin Decision','Admin Notes'
];

function getAptitudeSheet_() {
  const ss = getRecruitmentSpreadsheet_();
  let sheet = ss.getSheetByName('Aptitude Tests');
  if (!sheet) sheet = ss.insertSheet('Aptitude Tests');
  if (sheet.getLastRow() === 0) sheet.getRange(1,1,1,APTITUDE_HEADERS.length).setValues([APTITUDE_HEADERS]);
  else {
    const row = sheet.getRange(1,1,1,APTITUDE_HEADERS.length).getValues()[0];
    let changed=false;
    APTITUDE_HEADERS.forEach(function(h,i){ if(!row[i]){row[i]=h;changed=true;} });
    if(changed) sheet.getRange(1,1,1,APTITUDE_HEADERS.length).setValues([row]);
  }
  sheet.setFrozenRows(1);
  return sheet;
}

function generateAptitudeQuestions_(position) {
  const props=PropertiesService.getScriptProperties();
  const key=String(props.getProperty('GEMINI_API_KEY')||'').trim();

  // Gemini is optional. The built-in bank guarantees that every applicant
  // receives an exam even when the API key is missing or Gemini is unavailable.
  if(!key) return fallbackAptitudeQuestions_(position);

  const configuredModel='gemini-3.5-flash-lite';

  const allQuestions=[];
  for(let batch=0;batch<5;batch++){
    const first=batch*10+1;
    const last=first+9;
    try {
      const questions=generateAptitudeBatch_(position,first,last,key,configuredModel);
      questions.forEach(function(q){allQuestions.push(q);});
    } catch(batchError) {
      console.warn('Gemini batch '+first+'-'+last+' failed: '+batchError.message);
      return fallbackAptitudeQuestions_(position);
    }
  }
  if(allQuestions.length!==50) throw new Error('AI generated '+allQuestions.length+' questions instead of exactly 50.');
  const seenQuestions={};
  for(let i=0;i<allQuestions.length;i++){const key=String(allQuestions[i].question||'').replace(/^\s*\d+\.\s*/,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();if(!key||seenQuestions[key]){console.warn('Duplicate/empty AI aptitude question detected; using the unique fallback bank.');return fallbackAptitudeQuestions_(position);}seenQuestions[key]=true;}
  allQuestions.forEach(function(q,i){
    if(!q.question||!Array.isArray(q.options)||q.options.length!==4||typeof q.answer!=='number'||q.answer<0||q.answer>3)
      throw new Error('Invalid AI question at number '+(i+1)+'.');
  });
  return allQuestions;
}


function fallbackAptitudeQuestions_(position){
  const role=String(position||'').toLowerCase();
  const driverRole=/driver|chauffeur|delivery|vehicle operator|transport/.test(role);
  const common=[
    ["What should you do if a supervisor gives an instruction that appears unsafe?",["Pause and clarify the safe procedure before proceeding","Follow it without question","Ask an untrained colleague to decide","Ignore the hazard"],0],
    ["Why should incidents and near misses be reported?",["To identify causes and prevent similar events","Only to assign blame","To avoid maintaining records","Only when equipment is destroyed"],0],
    ["What is the best way to protect confidential company information?",["Share it only with authorised people for a legitimate work purpose","Post it publicly","Send it to any personal contact","Leave it visible in a public area"],0],
    ["A customer raises a complaint. What is the most professional response?",["Listen, record the facts and follow the correct reporting process","Argue immediately","Promise anything to end the discussion","Delete the complaint"],0],
    ["What should you do when you discover a mistake in a work record?",["Report it and correct it transparently using the approved process","Hide the original entry","Change unrelated records","Ask someone to conceal it"],0],
    ["Why is punctuality important at work?",["It supports reliable service and team coordination","It removes the need for quality checks","It guarantees promotion","It means breaks are unnecessary"],0],
    ["What should you do if you do not understand a work instruction?",["Ask the responsible person to explain it","Guess and hope it is correct","Ignore the instruction","Copy an unrelated task"],0],
    ["How should company tools or equipment be treated?",["Use them correctly, inspect them and report defects","Lend them without permission","Ignore damage","Use them for any personal purpose"],0],
    ["What is a good response to a workplace disagreement?",["Discuss the facts respectfully and use the proper escalation route if needed","Threaten the other person","Spread rumours","Stop sharing important safety information"],0],
    ["Why should workers follow approved procedures?",["They help maintain consistent, safe and accountable work","They eliminate all need for judgement","They guarantee no delays","They replace every form of training"],0],
    ["What should you do if you notice a spill that may cause a slip?",["Warn others, secure the area if safe and report or arrange proper cleanup","Walk away without telling anyone","Cover it with paper and leave it","Wait for an accident"],0],
    ["How should you handle a request to falsify attendance or work records?",["Decline and report the request through the proper channel","Comply to avoid questions","Erase the records","Ask a coworker to do it"],0],
    ["What is the purpose of personal protective equipment?",["To reduce exposure to specific hazards when correctly selected and used","To replace every other safety control","To guarantee that no injury is possible","To remove the need for training"],0],
    ["What should happen before using unfamiliar equipment?",["Receive suitable instruction and confirm authorisation","Try it at full speed","Ask a bystander to guess","Remove warning labels"],0],
    ["Why should work-related handovers be clear?",["They help the next person understand status, risks and outstanding tasks","They replace all written records","They prevent every future issue","They are needed only after a failure"],0],
    ["What is the correct response to a conflict of interest?",["Disclose it to the appropriate manager and follow company policy","Hide it if a deal is profitable","Use company resources for personal gain","Ask a client to keep it secret"],0],
    ["How can an employee reduce avoidable waste?",["Use materials responsibly and follow approved storage and disposal practices","Discard usable supplies without checking","Order duplicates without approval","Ignore leaks and damage"],0],
    ["What should you do when a task is beyond your training or authorisation?",["Stop and seek a competent authorised person","Attempt it secretly","Let an unqualified person do it","Remove safety controls"],0],
    ["Why should customer information be checked before processing a request?",["To reduce errors and ensure the request is assigned correctly","To delay the work unnecessarily","To avoid documenting decisions","To share the data more widely"],0],
    ["What makes a useful workplace report?",["Accurate facts, clear timing and relevant actions taken","Rumours and assumptions presented as facts","Only personal opinions","Missing dates and details"],0],
    ["What should you do when two urgent tasks conflict?",["Inform the supervisor and clarify priorities","Silently abandon one task","Choose randomly without telling anyone","Claim both are complete"],0],
    ["How should a worker respond to a safety warning sign?",["Observe it and follow the stated restriction or instruction","Move it to make the route easier","Ignore it if busy","Cover it from view"],0],
    ["Why is respectful communication important in a team?",["It improves coordination and helps resolve issues constructively","It removes the need to do the work","It means concerns should never be raised","It guarantees everyone will agree"],0],
    ["What should you do if company property is lost or damaged?",["Report it promptly with accurate details","Conceal the loss","Create a false replacement record","Wait until someone else notices"],0],
    ["What is the best way to respond to feedback about your work?",["Consider it professionally and clarify practical improvements","Reject all feedback automatically","Blame a colleague","Stop reporting progress"],0]
  ];
  const driver=[
    ["What should a driver check before starting a company vehicle?",["Tyres, brakes, lights, mirrors, fluid leaks and required safety equipment","Only the radio volume","Only the paintwork","The passenger seats only"],0],
    ["What should you do if the brakes feel abnormal before a trip?",["Do not drive; report the defect and arrange inspection","Drive slowly and hope they improve","Carry passengers to test them","Ignore it if the route is short"],0],
    ["What is the safest action when you feel sleepy while driving?",["Stop at a safe place and report the need to rest","Open the window and continue regardless","Drive faster to finish sooner","Use a phone to stay awake"],0],
    ["How should a driver approach a pedestrian crossing?",["Slow down, observe carefully and give way as required","Accelerate through it","Sound the horn continuously instead of slowing","Overtake another vehicle at the crossing"],0],
    ["What should you do after a road traffic collision?",["Stop safely, protect people from further danger, seek assistance and report it","Leave without checking anyone","Argue before checking for injuries","Hide the company vehicle"],0],
    ["Why is maintaining a safe following distance important?",["It provides time and space to react and brake","It allows tailgating","It reduces the need to observe traffic","It guarantees faster arrival"],0],
    ["When should a driver use a seat belt?",["Before moving the vehicle and throughout the journey","Only on highways","Only when carrying a manager","Only when traffic is heavy"],0],
    ["What should you do if a tyre is visibly damaged before a journey?",["Do not use the vehicle until the tyre is assessed and made safe","Inflate it beyond its rating","Hide the damage with a cover","Drive at high speed"],0],
    ["What is the correct approach to speed limits?",["Obey posted limits and drive slower when conditions require it","Exceed them when running late","Follow the fastest vehicle","Ignore limits on familiar roads"],0],
    ["What should you do with a mobile phone while driving?",["Avoid handling it; stop in a safe legal place if communication is necessary","Text while moving slowly","Hold it near the steering wheel","Read messages at traffic lights regardless of safety"],0],
    ["How should cargo be carried in a vehicle?",["Secure it and keep within the vehicle's rated load capacity","Stack it so it blocks the driver's view","Leave heavy items loose","Overload if the trip is short"],0],
    ["What should you do if visibility becomes poor in heavy rain?",["Reduce speed, increase following distance and stop safely if necessary","Use high speed to leave the rain sooner","Follow closely behind a truck","Switch off the headlights at night"],0],
    ["Why should vehicle documents be checked before an assigned trip?",["To ensure required documents are valid and available","To avoid vehicle inspection","To replace a pre-trip check","To determine the passenger's job title"],0],
    ["What should a driver do if a warning light indicates a serious fault?",["Stop safely when appropriate and follow the vehicle fault-reporting procedure","Cover the warning light","Continue until the engine stops","Disconnect the dashboard"],0],
    ["What is defensive driving?",["Anticipating hazards and allowing for mistakes by other road users","Assuming everyone will follow the rules","Driving aggressively to claim space","Using the horn instead of observing"],0],
    ["When reversing a vehicle in a restricted area, what should you do?",["Check all around, use a guide if needed and reverse slowly","Reverse quickly to reduce exposure","Rely only on the horn","Look only in one mirror"],0],
    ["What should you do if a passenger is not wearing a required seat belt?",["Ensure the issue is addressed before moving where legally and safely required","Start moving immediately","Ask the passenger to hold the belt","Ignore it on short journeys"],0],
    ["Why should fuel purchases and mileage be recorded accurately?",["To support accountability, maintenance planning and cost control","To allow records to be estimated later","To conceal excessive fuel use","To avoid checking vehicle condition"],0],
    ["What should a driver do when approaching an emergency vehicle using warning signals?",["Give way safely according to traffic rules and the situation","Race ahead of it","Block its path","Stop abruptly in a dangerous position"],0],
    ["How should a driver handle an unfamiliar route?",["Plan the route before departure and use navigation without unsafe distraction","Study a phone while driving","Make sudden turns without checking","Speed to recover missed turns"],0],
    ["What should you do when a vehicle begins to aquaplane?",["Ease off the accelerator, avoid sudden manoeuvres and regain control smoothly","Brake hard and jerk the steering","Accelerate sharply","Turn the steering repeatedly"],0],
    ["Why is regular vehicle maintenance important?",["It helps identify wear and faults before they create unsafe or costly failures","It removes the need for daily checks","It guarantees no breakdown can occur","It is needed only after a collision"],0],
    ["What should you do if asked to carry more passengers than the vehicle is designed for?",["Decline the unsafe overload and report the request","Accept if the journey is short","Ask passengers to stand","Hide passengers from inspection"],0],
    ["What should a driver do at a railway crossing?",["Follow signals, stop when required and cross only when it is safe and permitted","Race the train","Stop on the tracks to check directions","Follow the vehicle ahead without observing signals"],0],
    ["What is the safest way to manage a delivery schedule?",["Plan realistic travel time and communicate delays instead of driving recklessly","Speed whenever behind schedule","Skip vehicle checks","Use the phone while driving"],0]
  ];
  const bank=[
    ["What is the purpose of a bill of quantities?",["To describe measured work items and quantities for pricing and control","To replace architectural drawings","To record employee attendance","To certify every completed activity"],0],
    ["What should be confirmed before excavation starts?",["Approved drawings, permits and underground-service information","The paint colour for the site office","The lunch schedule","The number of visitors"],0],
    ["What is a practical purpose of surveying before construction?",["To establish reliable positions, levels and site information","To choose staff uniforms","To replace structural design","To determine electricity tariffs"],0],
    ["Why is concrete curing important?",["It supports proper strength development and durability","It changes the colour of concrete","It eliminates reinforcement","It prevents every crack"],0],
    ["What should happen when site conditions differ from the drawings?",["Document the difference and seek technical review before proceeding","Change drawings without approval","Continue regardless","Delete the affected drawing"],0],
    ["What is the main purpose of a project programme?",["To plan activities, sequencing, resources and target dates","To replace the contract","To determine passwords","To eliminate inspections"],0],
    ["What should be checked before lifting a heavy load?",["Load weight, equipment capacity, rigging and the lifting plan","Only the crane colour","Only the weather","The phone battery"],0],
    ["Why inspect materials when they arrive?",["To verify identity, condition and specifications before use","To increase storage time","To avoid records","To change project scope"],0],
    ["What is the purpose of a method statement?",["To explain how a task will be performed safely and correctly","To advertise the contractor","To replace the contract","To calculate salaries"],0],
    ["What should happen to obsolete drawing revisions?",["Control or withdraw them so the current revision is used","Keep them at every workstation","Mix them with current drawings","Give them to visitors"],0],
    ["What does quality control primarily achieve?",["Work and materials conform to specified requirements","Faster work regardless of defects","No project documentation","Automatic approval of variations"],0],
    ["Why are accurate site records important?",["They provide traceable evidence of work, decisions and progress","They lengthen meetings","They replace calculations","They prevent every dispute"],0],
    ["What should happen if a safety control is ineffective?",["Review the task and strengthen the control before unsafe work continues","Ignore the finding","Remove the control permanently","Blame the worker"],0],
    ["What is the purpose of a toolbox talk?",["To discuss task-specific hazards and controls before work","To approve leave","To replace all formal training","To discuss private matters"],0],
    ["What should a project manager do when a delay is identified?",["Assess cause and impact, document it and coordinate corrective action","Hide it from the client","Stop all unrelated work automatically","Change the date without review"],0],
    ["What is a professional way to handle a client complaint?",["Listen, document the issue and respond through the project process","Argue with the client","Delete the complaint","Promise an outcome without checking facts"],0],
    ["What does a risk assessment help a team do?",["Identify hazards and establish suitable controls","Increase paperwork without changing work","Replace all supervision","Set salaries"],0],
    ["What should an employee do if asked to falsify a project record?",["Refuse and report the concern appropriately","Sign it immediately","Delete the original","Ask a colleague to sign"],0],
    ["What does geotechnical investigation help establish?",["Soil and groundwater conditions relevant to foundation decisions","Building facade colour","Payroll totals","Office seating"],0],
    ["Why should site access be controlled?",["To manage safety, security and authorised movement","To prevent all deliveries","To avoid attendance records","To remove supervision"],0],
    ["What should you do before using unfamiliar equipment?",["Receive suitable instruction and confirm authorisation","Try it at full speed","Guess how it works","Remove warning labels"],0],
    ["How should work priorities be handled when deadlines conflict?",["Clarify priorities with the responsible supervisor","Silently abandon one task","Choose randomly","Claim both are complete"],0],
    ["Why should project variations be documented?",["To record the change, its approval and its cost or time impact","To avoid client communication","To replace all drawings","To remove accountability"],0],
    ["What is the best response to a near miss?",["Report and investigate it to improve controls","Hide it because no one was hurt","Wait until the project ends","Blame the nearest worker"],0],
    ["What should be done when a worker is unsure about a procedure?",["Pause and seek clarification from a competent supervisor","Guess and continue","Copy an unrelated procedure","Ignore the uncertainty"],0]
  ];
  const selected=driverRole?driver:bank;
  const questions=selected.concat(common).map(function(q){return {question:q[0],options:q[1].slice(),answer:q[2]};});
  const seen={};
  const unique=questions.filter(function(q){const key=q.question.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();if(seen[key])return false;seen[key]=true;return true;});
  if(unique.length<50) throw new Error('The built-in aptitude question bank needs at least 50 unique questions.');
  return unique.slice(0,50).map(function(q,i){return {question:(i+1)+'. '+q.question,options:q.options,answer:q.answer};});
}

function generateAptitudeBatch_(position,first,last,key,configuredModel){
  const count=last-first+1;
  const prompt='Live generation seed: '+Utilities.getUuid()+'. Create exactly '+count+' concise multiple-choice aptitude questions, numbered '+first+' through '+last+
    ', for a Nigerian engineering and construction company applicant applying for the role: '+position+'. '+
    'Every question must directly match the applicant role. For a Driver, use driving rules, vehicle checks, road safety, passenger/cargo handling, trip records and defensive driving; do not ask quantity-surveying or engineering-calculation questions. Cover role knowledge, practical judgement, safety, problem solving, ethics and workplace scenarios. '+
    'Generate a fresh randomized question set for this applicant. Do not repeat or paraphrase any question within the 50-question exam, including across batches; each question must test a distinct skill or scenario. '+
    'Each question must have exactly 4 options and exactly one correct answer. '+
    'Do not use private company information. Keep questions and options concise. Do not include explanations.';

  const schema={type:'OBJECT',properties:{questions:{type:'ARRAY',minItems:count,maxItems:count,items:{
    type:'OBJECT',properties:{
      question:{type:'STRING'},
      options:{type:'ARRAY',minItems:4,maxItems:4,items:{type:'STRING'}},
      answer:{type:'INTEGER',minimum:0,maximum:3}
    },required:['question','options','answer']
  }}},required:['questions']};

  const payload={contents:[{parts:[{text:prompt}]}],generationConfig:{
    responseMimeType:'application/json',responseSchema:schema,maxOutputTokens:7000
  }};

  const models=[];
  [configuredModel,'gemini-3.8-flash','gemini-3.6-flash','gemini-3.1-flash-lite'].forEach(function(m){
    if(m&&models.indexOf(m)===-1) models.push(m);
  });

  let lastError='';
  for(let mi=0;mi<models.length;mi++){
    const activeModel=models[mi];
    const url='https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(activeModel)+':generateContent';

    for(let attempt=0;attempt<4;attempt++){
      let response=null;
      try{
        response=UrlFetchApp.fetch(url,{method:'post',contentType:'application/json',
          headers:{'x-goog-api-key':key},muteHttpExceptions:true,payload:JSON.stringify(payload)});
      }catch(e){lastError='Could not reach Gemini ('+activeModel+'): '+e.message;}

      if(!response){
        if(attempt<3){Utilities.sleep((3000*Math.pow(2,attempt))+Math.floor(Math.random()*1500));continue;}
        break;
      }

      const code=response.getResponseCode();
      const raw=response.getContentText();

      if(code>=200&&code<300){
        try{
          const body=JSON.parse(raw);
          const candidate=body.candidates&&body.candidates[0];
          const text=candidate&&candidate.content&&candidate.content.parts&&candidate.content.parts[0]&&candidate.content.parts[0].text;
          if(!text) throw new Error('Gemini returned no question content.');
          const parsed=JSON.parse(text);
          if(!parsed.questions||!Array.isArray(parsed.questions)||parsed.questions.length!==count)
            throw new Error('Gemini generated '+((parsed.questions&&parsed.questions.length)||0)+' questions for batch '+first+'-'+last+'.');
          return parsed.questions;
        }catch(e){
          lastError='Gemini response error ('+activeModel+'): '+e.message;
          break;
        }
      }

      let detail=raw;
      try{const apiErr=JSON.parse(raw);detail=(apiErr.error&&(apiErr.error.message||apiErr.error.status))||raw;}catch(ignore){}
      lastError='Gemini API error HTTP '+code+' ('+activeModel+'): '+String(detail).slice(0,700);

      if(code===503||code===429||code===408||code===500||code===502||code===504){
        if(attempt<3){Utilities.sleep((3000*Math.pow(2,attempt))+Math.floor(Math.random()*1500));continue;}
      }
      break;
    }
  }

  // Gemini capacity errors must never prevent an applicant from getting an exam.
  console.warn('All Gemini models unavailable for batch '+first+'-'+last+'. Using built-in aptitude bank. Last error: '+lastError);
  return fallbackAptitudeQuestions_(position).slice(first-1,last);
}

/**
 * Manual diagnostic. Run this from Apps Script once after deployment/update.
 * It generates 50 questions without creating an applicant or sending email.
 */
function recruitmentBuildInfo(){
  return 'TW&D RECRUITMENT BUILD 2026-09-28-AI-LIVE-SCORE100-09';
}

function testAptitudeAI(){
  const questions=generateAptitudeQuestions_('Site Engineer / Project Engineer');
  return recruitmentBuildInfo()+' | TEST PASSED: '+questions.length+' questions are available. Gemini is optional; the built-in fallback guarantees the exam if Gemini is unavailable.';
}

function startAptitudeTest(applicationId, position, email) {
  const appSheet=getApplicationsSheet_(getRecruitmentSpreadsheet_()), appData=appSheet.getDataRange().getValues();
  let approved=false, approvedPosition=position, approvedEmail=email;
  for(let r=1;r<appData.length;r++) if(String(appData[r][0])===String(applicationId)){
    const status=String(appData[r][13]||'').trim();
    if(!aptitudeApprovalStatus_(status)) throw new Error('Your application has not yet been approved for the aptitude test.');
    approved=true; approvedPosition=String(appData[r][5]||position); approvedEmail=String(appData[r][3]||email); break;
  }
  if(!approved) throw new Error('Approved application record not found.');

  const sheet=getAptitudeSheet_(), values=sheet.getDataRange().getValues();
  for(let r=1;r<values.length;r++) if(String(values[r][1])===String(applicationId)){
    const status=String(values[r][4]||'');
    if(status==='IN_PROGRESS'&&values[r][6]&&new Date(values[r][6]).getTime()>Date.now()){
      // Repair older active tests that were created with generic or repeated questions.
      let savedQuestions=[];
      try{savedQuestions=JSON.parse(String(values[r][10]||'[]'));}catch(ignore){}
      const seenSaved={};
      let hasDuplicate=false;
      savedQuestions.forEach(function(q){const key=String(q.question||'').replace(/^\\s*\\d+\\.\\s*/,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();if(!key||seenSaved[key])hasDuplicate=true;seenSaved[key]=true;});
      const isDriver=/driver|chauffeur|delivery|vehicle operator|transport/i.test(approvedPosition);
      const driverTerms=/\\b(vehicle|brakes|tyres?|traffic|seat belt|driving|road|pedestrian|cargo|mileage|fuel|reversing|speed limit|aquaplaning|railway crossing)\\b/i;
      const driverRelevant=savedQuestions.filter(function(q){return driverTerms.test(String(q.question||''));}).length;
      if(savedQuestions.length!==50||hasDuplicate||(isDriver&&driverRelevant<8)){
        const repaired=generateAptitudeQuestions_(approvedPosition);
        sheet.getRange(r+1,11).setValue(JSON.stringify(repaired));
        values[r][10]=JSON.stringify(repaired);
      }
      return aptitudeClientPayload_(values[r]);
    }
    if(status==='SUBMITTED_AI_MARKED_PENDING_ADMIN'||status==='APPROVED'||status==='REJECTED') return {ok:false,status:status,message:'This aptitude test has already been submitted.'};
  }

  const questions=generateAptitudeQuestions_(approvedPosition), now=new Date(), expires=new Date(now.getTime()+60*60*1000);
  const testId='APT-'+Utilities.formatDate(now,CONFIG.TIMEZONE,'yyyyMMdd-HHmmss')+'-'+Math.floor(1000+Math.random()*9000);
  sheet.appendRow([testId,applicationId,approvedPosition,approvedEmail,'IN_PROGRESS',now,expires,'','','',JSON.stringify(questions),'','PENDING','']);
  return {ok:true,testId:testId,applicationId:applicationId,position:approvedPosition,email:approvedEmail,startedAt:now.toISOString(),expiresAt:expires.toISOString(),questions:questions.map(function(q){return {question:q.question,options:q.options};})};
}

function loginAptitude(username,password){
  username=String(username||'').trim(); password=String(password||'');
  if(!username||!password) throw new Error('Enter your aptitude-test username and password.');
  const sheet=getApplicationsSheet_(getRecruitmentSpreadsheet_()), data=sheet.getDataRange().getValues();
  for(let r=1;r<data.length;r++){
    const row=data[r];
    if(String(row[28]||'').trim()!==username) continue;
    const status=String(row[13]||'').trim();
    if(!aptitudeApprovalStatus_(status)) throw new Error('This application is not approved for the aptitude test.');
    if(hashAptitudePassword_(password)!==String(row[29]||'').trim()) throw new Error('Invalid aptitude-test username or password.');
    return startAptitudeTest(row[0],row[5],row[3]);
  }
  throw new Error('Invalid aptitude-test username or password.');
}

function aptitudeClientPayload_(row) {
  const questions=JSON.parse(String(row[10]||'[]'));
  return {
    ok:true,testId:row[0],applicationId:row[1],position:row[2],
    startedAt:new Date(row[5]).toISOString(),expiresAt:new Date(row[6]).toISOString(),
    email:String(row[3]||''),
    questions:questions.map(function(q){return {question:q.question,options:q.options};})
  };
}

function submitAptitudeTest(testId, answers) {
  const sheet=getAptitudeSheet_(), data=sheet.getDataRange().getValues();
  let rowNumber=-1,row=null;
  for(let r=1;r<data.length;r++) if(String(data[r][0])===String(testId)){rowNumber=r+1;row=data[r];break;}
  if(rowNumber<0) throw new Error('Aptitude test not found.');
  if(String(row[4])!=='IN_PROGRESS') throw new Error('This aptitude test is no longer open.');
  const expired=new Date(row[6]).getTime()<Date.now();
  const questions=JSON.parse(String(row[10]||'[]'));
  if(!Array.isArray(answers)||answers.length!==50) throw new Error('The aptitude test submission is incomplete.');

  const key=questions.map(function(q){return Number(q.answer);});
  let correct=0;
  for(let i=0;i<50;i++) if(Number(answers[i])===key[i]) correct++;
  const score100=Math.round((correct/50)*100);

  let assessment='Automatic score: '+score100+'/100. AI assessment is pending administrator review.';
  try{assessment=markAptitudeWithAI_(row[2],questions,answers,score100);}catch(aiError){console.error('AI marking failed:',aiError);}
  if(expired) assessment='Automatic score: '+score100+'/100. '+assessment+' The test was submitted automatically at the end of the 1-hour window.';

  const submitted=new Date();
  sheet.getRange(rowNumber,5,1,11).setValues([[
    'SUBMITTED_AI_MARKED_PENDING_ADMIN',row[5],row[6],submitted,correct,score100,assessment,row[10],JSON.stringify(answers),'PENDING',row[13]||''
  ]]);
  updateApplicationAptitude_(row[1],score100,assessment,submitted);
  notifyAptitudeAdmin_(row,score100,assessment);
  return {ok:true,score:score100,total:100,status:'SUBMITTED_AI_MARKED_PENDING_ADMIN',message:'Your aptitude test has been submitted. The AI-marked result has been sent to TW&D management for review. The result will be released after administrator approval, within 24 hours.'};
}


function markAptitudeWithAI_(position,questions,answers,score100) {
  const key=String(PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY')||'').trim();
  if(!key) return 'Automatic score: '+score100+'/100. AI assessment is pending administrator review.';
  const model=String(PropertiesService.getScriptProperties().getProperty('GEMINI_MODEL')||'gemini-3.8-flash').trim();
  const compact=questions.map(function(q,i){return {n:i+1,q:q.question,options:q.options,correct:q.answer,applicant:answers[i]};});
  const prompt='Assess this 50-question aptitude test for the applicant position "'+position+'". The objective score is '+score100+'/100. Analyze the answer pattern and provide a concise administrator report with overall performance, strengths, technical gaps, safety/ethics concerns, and topics to verify at interview. Do not make a hiring decision and do not change the numeric score. Return plain text. DATA: '+JSON.stringify(compact);
  const url='https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent?key='+encodeURIComponent(key);
  const response=UrlFetchApp.fetch(url,{method:'post',contentType:'application/json',headers:{'x-goog-api-key':key},muteHttpExceptions:true,payload:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.2}})});
  const code=response.getResponseCode(),raw=response.getContentText();
  if(code<200||code>=300) throw new Error('AI marking failed HTTP '+code+': '+raw.slice(0,500));
  const body=JSON.parse(raw);
  const text=body.candidates&&body.candidates[0]&&body.candidates[0].content&&body.candidates[0].content.parts&&body.candidates[0].content.parts[0]&&body.candidates[0].content.parts[0].text;
  return text||('Automatic score: '+score100+'/100. AI assessment pending administrator review.');
}

function approveAptitudeResult(testId,adminNotes) {
  const sheet=getAptitudeSheet_(),data=sheet.getDataRange().getValues();
  for(let r=1;r<data.length;r++) if(String(data[r][0])===String(testId)){
    const row=data[r];
    if(String(row[4])!=='SUBMITTED_AI_MARKED_PENDING_ADMIN') throw new Error('This aptitude result is not awaiting administrator approval.');
    const score100=Number(row[9]||0),assessment=String(row[10]||''),notes=String(adminNotes||row[13]||'').trim();
    const releasedAt=new Date();
    sheet.getRange(r+1,14,1,3).setValues([['APPROVED',notes,releasedAt]]);
    sendAptitudeResultToApplicant_(row,score100,assessment,notes,releasedAt);
    return 'Aptitude result approved and released to the applicant.';
  }
  throw new Error('Aptitude test not found.');
}

function sendAptitudeResultToApplicant_(row,score100,assessment,adminNotes,releasedAt) {
  const email=String(row[3]||'').trim();
  if(!email) throw new Error('Applicant email is missing.');
  const subject='TW&D Aptitude Test Result — '+row[2];
  const html='<h2>TW&D Engineering Consult &amp; Services Ltd — Aptitude Test Result</h2>'+
    '<p>Dear Applicant,</p><p>Your aptitude test result has been reviewed and approved by TW&amp;D management.</p>'+
    '<p><b>Position:</b> '+escapeHtml_(row[2])+'</p><p><b>Score:</b> '+score100+'/100</p>'+
    '<h3>Assessment</h3><p>'+escapeHtml_(assessment).replace(/\n/g,'<br>')+'</p>'+
    (adminNotes?'<h3>Management Note</h3><p>'+escapeHtml_(adminNotes).replace(/\n/g,'<br>')+'</p>':'')+
    '<p>Your result has been released following the recruitment review process. Final recruitment communication is expected within 24 hours.</p>'+
    '<p>Regards,<br><b>'+CONFIG.COMPANY_NAME+'</b></p>';
  sendTransactionalEmail_(email,subject,html);
}


function updateApplicationAptitude_(applicationId,score,assessment,submitted) {
  const sheet=getApplicationsSheet_(getRecruitmentSpreadsheet_());
  const data=sheet.getDataRange().getValues();
  for(let r=1;r<data.length;r++) if(String(data[r][0])===String(applicationId)){
    sheet.getRange(r+1,20,1,4).setValues([['SUBMITTED_AI_MARKED_PENDING_ADMIN',score,submitted,assessment]]);
    return;
  }
}

function notifyAptitudeAdmin_(row,score,assessment) {
  const subject='TW&D aptitude test submitted: '+row[5];
  const html='<h2>Applicant aptitude test submitted</h2><p><b>Application ID:</b> '+escapeHtml_(row[0])+'</p><p><b>Applicant:</b> '+escapeHtml_(row[2])+'</p><p><b>Position:</b> '+escapeHtml_(row[5])+'</p><p><b>Score:</b> '+score+'/100</p><p><b>AI assessment:</b><br>'+escapeHtml_(assessment).replace(/\n/g,'<br>')+'</p><p>The application is awaiting administrator review and approval.</p>';
  try { sendTransactionalEmail_(CONFIG.MANAGEMENT_EMAIL,subject,html); } catch(e) { console.error(e); }
}

function sendTransactionalEmail_(to,subject,htmlBody) {
  to = String(to || '').trim();
  subject = String(subject || '').trim();
  htmlBody = String(htmlBody || '').trim();

  if (!subject) throw new Error('Refusing to send an email without a subject.');
  if (!htmlBody || htmlBody.replace(/<[^>]*>/g, '').replace(/&nbsp;/gi, ' ').trim() === '') {
    throw new Error('Refusing to send an email with an empty body.');
  }
  if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
    throw new Error('Invalid recipient email address.');
  }

  const key = String(
    PropertiesService.getScriptProperties().getProperty('RESEND_API_KEY') || ''
  ).trim();

  // Resend is attempted once only. A rate limit is never retried synchronously.
  // This prevents email-provider problems from blocking the recruitment workflow.
  const resendPausedUntil = Number(
    PropertiesService.getScriptProperties().getProperty('RESEND_PAUSED_UNTIL') || 0
  );
  const resendPaused = resendPausedUntil > Date.now();

  if (key && !resendPaused) {
    try {
      const response = UrlFetchApp.fetch(
        'https://api.resend.com/emails',
        {
          method: 'post',
          contentType: 'application/json',
          headers: { Authorization: 'Bearer ' + key },
          muteHttpExceptions: true,
          payload: JSON.stringify({
            from: 'TW&D Engineering Consult & Services Ltd <contact@twdengineeringconsult.com>',
            to: [to],
            subject: subject,
            html: htmlBody
          })
        }
      );

      const code = response.getResponseCode();
      const raw = response.getContentText();

      if (code >= 200 && code < 300) {
        PropertiesService.getScriptProperties().deleteProperty('RESEND_PAUSED_UNTIL');
        return true;
      }

      if (code === 429) {
        PropertiesService.getScriptProperties().setProperty(
          'RESEND_PAUSED_UNTIL',
          String(Date.now() + 60 * 60 * 1000)
        );
        console.warn('Resend HTTP 429. Resend paused for 60 minutes; using MailApp.');
      } else {
        console.warn('Resend unavailable HTTP ' + code + '. Falling back to MailApp immediately.');
      }
    } catch (e) {
      console.warn('Resend request failed. Falling back to MailApp: ' + (e.message || String(e)));
    }
  }

  if (MailApp.getRemainingDailyQuota() <= 0) {
    throw new Error(
      'All email transports are temporarily unavailable. The application remains queued and will retry automatically.'
    );
  }

  try {
    MailApp.sendEmail({
      to: to,
      subject: subject,
      htmlBody: htmlBody,
      body: String(htmlBody)
        .replace(/<br\s*\/?>(\r?\n)?/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .trim()
    });
    return true;
  } catch (e) {
    throw new Error(
      'MailApp delivery failed. The email remains queued for automatic retry: ' +
      (e.message || String(e))
    );
  }
}

/** Dedicated placement workflow. Approval is an explicit management-only spreadsheet status.
 * Public RPCs submit data or download an already approved, email-authenticated letter.
 * No browser RPC changes approval. Applicant-entered data is frozen at submission.
 */
const PLACEMENT_SHEET='NYSC and SIWES Placements';
const PLACEMENT_HEADERS=['Application ID','Placement Details JSON','Letter Reference','Issued At','Download Code Hash','Letter Email Status'];
function recruitmentCell_(value){return typeof value==='string'&&/^[=+\-@\t\r]/.test(value)?"'"+value:value;}
function isPlacementPosition_(v){return ['NYSC Corps Member Placement','SIWES / Industrial Training Placement'].includes(String(v||''));}
function placementText_(v,name,max=160){const t=String(v||'').trim();if(!t||t.length>max||/[\u0000-\u001f\u007f]/.test(t))throw new Error('Please enter a valid '+name+'.');return t;}
function placementDate_(v,name){const t=String(v||'');if(!/^\d{4}-\d{2}-\d{2}$/.test(t))throw new Error('Enter '+name+'.');const d=new Date(t+'T00:00:00Z');if(isNaN(d.getTime())||d.toISOString().slice(0,10)!==t)throw new Error('Invalid '+name+'.');return t;}
function validatePlacement_(p){
 const program=String(p.program||'');
 if(!['NYSC','SIWES'].includes(program))throw new Error('Choose NYSC or SIWES.');
 const start=placementDate_(p.start,'proposed start date'),end=placementDate_(p.end,'proposed end date');
 if(end<=start)throw new Error('The end date must follow the start date.');
 if((Date.parse(end)-Date.parse(start))/86400000>550)throw new Error('Placement period must not exceed 18 months.');
 return {program,institution:placementText_(p.institution,program==='NYSC'?'institution of graduation':'school'),course:placementText_(p.course,'course / discipline'),registration:placementText_(p.registration,program==='NYSC'?'NYSC state code / call-up number':'matriculation number',100),start,end,recipient:placementText_(p.recipient,'letter addressee',180),address:placementText_(p.address,'recipient address',240)};
}
function placementSheet_(ss){
 let sh=ss.getSheetByName(PLACEMENT_SHEET);
 if(!sh){sh=ss.insertSheet(PLACEMENT_SHEET);sh.appendRow(PLACEMENT_HEADERS);sh.setFrozenRows(1);}
 const head=sh.getRange(1,1,1,PLACEMENT_HEADERS.length).getValues()[0];
 if(PLACEMENT_HEADERS.some((h,i)=>head[i]!==h))throw new Error('Placement sheet headers differ; contact management.');
 return sh;
}
function placementRecord_(ss,id){
 const sh=ss.getSheetByName(PLACEMENT_SHEET);
 if(!sh||sh.getLastRow()<2)return null;
 const v=sh.getDataRange().getValues();
 for(let i=1;i<v.length;i++)if(String(v[i][0])===String(id))return {sheet:sh,row:i+1,values:v[i],details:JSON.parse(String(v[i][1]))};
 return null;
}
function submitPlacementApplication(data){
 if(!data||typeof data!=='object')throw new Error('No placement application received.');
 const p=validatePlacement_(data);
 const name=placementText_(data.name,'full legal name',150),email=placementText_(data.email,'email',180),phone=placementText_(data.phone,'phone number',40);
 const letter=String(data.letter||'').trim();if(letter.length<10||letter.length>4000)throw new Error('Provide a brief application statement (10–4000 characters).');
 if(!data.consent)throw new Error('Please confirm your details and consent to recruitment processing.');
 const fileCheck=f=>{if(!f)return null;if(typeof f.base64!=='string'||f.base64.length>7*1024*1024||!/\.(pdf|doc|docx|jpg|jpeg|png)$/i.test(String(f.name||'')))throw new Error('Supporting files must be PDF, DOC, DOCX, JPG or PNG and no larger than 5 MB.');return {name:placementText_(f.name,'file name',180),mimeType:String(f.mimeType||'application/octet-stream'),base64:f.base64};};
 return submitApplication({name,email,phone,position:p.program==='NYSC'?'NYSC Corps Member Placement':'SIWES / Industrial Training Placement',location:placementText_(data.location,'current location'),qualifications:p.institution+' | '+p.course,experience:'Proposed placement: '+p.start+' to '+p.end+' | Addressee: '+p.recipient+' | Address: '+p.address,registration:p.registration,letter,cv:fileCheck(data.cv),supporting:fileCheck(data.supporting),placement:p});
}
function placementHash_(code){return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,'TW&D-placement-v1|'+String(code),Utilities.Charset.UTF_8).map(b=>('0'+((b+256)%256).toString(16)).slice(-2)).join('');}
function issuePlacementLetterLink_(row){
 const v=row.getValues()[0],id=String(v[0]||''),status=String(v[13]||'').trim();
 if(status!=='Placement Approved'||!isPlacementPosition_(v[5]))throw new Error('Final placement approval is required.');
 const record=placementRecord_(row.getSheet().getParent(),id);
 if(!record)throw new Error('Placement information is missing.');
 if(String(record.values[5])==='SENT'&&record.values[4])return 'Placement letter access already issued.';
 const reference=String(record.values[2]||('TWD-PL-'+Utilities.getUuid().slice(0,12).toUpperCase()));
 const issued=record.values[3]||new Date();
 const code=Utilities.getUuid().replace(/-/g,'')+Utilities.getUuid().replace(/-/g,'');
 record.sheet.getRange(record.row,3,1,4).setValues([[reference,issued,placementHash_(code),'PENDING']]);
 SpreadsheetApp.flush();
 const portal='https://twdengineeringconsult.com/placement-letter.html';
 sendTransactionalEmail_(String(v[3]),'TW&D Placement Approved — Download your official letter',
 '<p>Dear '+escapeHtml_(v[2])+',</p><p>Your '+escapeHtml_(record.details.program)+' placement has received final approval from TW&amp;D management.</p><p>Download your personalised PDF placement acceptance/reference letter from <a href="'+escapeHtml_(portal)+'">the placement portal</a>.</p><p><b>Application reference:</b> '+escapeHtml_(id)+'<br><b>Private download code:</b> '+escapeHtml_(code)+'</p><p>Keep the code private. It is issued only to the email address recorded on your application.</p><p>Regards,<br>'+escapeHtml_(CONFIG.COMPANY_NAME)+'</p>');
 record.sheet.getRange(record.row,6).setValue('SENT');
 return 'Placement letter access sent to the applicant.';
}
function processPlacementQueue_(sheet,limit){
 const sh=sheet.getParent().getSheetByName(PLACEMENT_SHEET);
 if(!sh||sh.getLastRow()<2||sheet.getLastRow()<2)return 0;
 const pending=new Set(sh.getDataRange().getValues().slice(1).filter(v=>String(v[5])!=='SENT').map(v=>String(v[0])));
 let count=0,rows=sheet.getRange(2,1,sheet.getLastRow()-1,HEADERS.length).getValues();
 for(let i=0;i<rows.length&&count<limit;i++)if(pending.has(String(rows[i][0]))&&String(rows[i][13]).trim()==='Placement Approved'&&isPlacementPosition_(rows[i][5])){
  try{issuePlacementLetterLink_(sheet.getRange(i+2,1,1,HEADERS.length));}catch(e){console.warn('Placement letter email pending: '+String(e.message||e).slice(0,240));}
  count++;
 }
 return count;
}
function placementLetterHtml_(v,record,signatureData){
 const p=record.details,esc=escapeHtml_,date=Utilities.formatDate(new Date(record.values[3]),CONFIG.TIMEZONE,'dd MMMM yyyy');
 const dates=x=>Utilities.formatDate(new Date(x+'T12:00:00Z'),CONFIG.TIMEZONE,'dd MMMM yyyy');
 const title=p.program==='NYSC'?'NYSC PLACEMENT ACCEPTANCE / REFERENCE LETTER':'SIWES / INDUSTRIAL TRAINING ACCEPTANCE / REFERENCE LETTER';
 const program=p.program==='NYSC'?'National Youth Service Corps (NYSC) placement':'Students Industrial Work Experience Scheme (SIWES) / Industrial Training placement';
 const signature=signatureData?'<img alt="Authorised CEO signature" src="'+signatureData+'" style="height:48px;max-width:180px;object-fit:contain">':'<div style="font-style:italic;color:#153454">/s/ Engr. Adedayo Abiola Adegboye</div><div style="font-size:9pt;color:#536579">Electronically issued under management approval</div>';
 return '<html><head><meta charset="UTF-8"><style>@page{size:A4;margin:19mm}body{font-family:Arial,sans-serif;color:#172b41;font-size:11pt;line-height:1.55}h1{font-size:19pt;color:#092b57;margin:0}h2{font-size:12pt;line-height:1.3;margin:20px 0 12px}p{margin:10px 0}.header{border-bottom:3px solid #b78b2d;padding-bottom:11px;margin-bottom:20px}.meta{font-size:9pt;color:#47617a}.sign{margin-top:22px}.foot{font-size:9pt;border-top:1px solid #b78b2d;margin-top:22px;padding-top:7px}</style></head><body><div class="header"><img alt="TW&amp;D Engineering Consult &amp; Services Ltd" src="data:image/jpeg;base64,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" style="width:112px;height:auto;display:block;margin-bottom:5px"><h1>TW&amp;D ENGINEERING CONSULT &amp; SERVICES LTD</h1><div class="meta">RC 1730471 · Ibadan, Oyo State, Nigeria<br>+234 803 577 4420 · contacts@twdengineeringconsult.com<br>twdengineeringconsult.com</div></div><p class="meta">Reference: '+esc(record.values[2])+'<br>Date: '+esc(date)+'</p><p>'+esc(p.recipient)+'<br>'+esc(p.address)+'</p><p>Dear Sir/Madam,</p><h2>'+esc(title)+'</h2><p>We confirm that <strong>'+esc(v[2])+'</strong>, of <strong>'+esc(p.institution)+'</strong>, studying / qualified in '+esc(p.course)+', with '+(p.program==='NYSC'?'NYSC state code / call-up number':'matriculation number')+' <strong>'+esc(p.registration)+'</strong>, has been approved for '+esc(program)+' with TW&amp;D Engineering Consult &amp; Services Ltd.</p><p>The approved placement is scheduled from <strong>'+esc(dates(p.start))+'</strong> to <strong>'+esc(dates(p.end))+'</strong>, subject to applicable NYSC or institutional requirements, reporting instructions and company policies.</p><p>This letter is issued to confirm placement acceptance for the stated programme. It does not certify completion, professional registration, academic performance or employment beyond the approved placement.</p><p>Please contact our office if further verification is required.</p><p>Yours faithfully,<br>For: <strong>TW&amp;D Engineering Consult &amp; Services Ltd</strong></p><div class="sign">'+signature+'<br><strong>Engr. Adedayo Abiola Adegboye</strong><br>Chief Executive Officer</div><div class="foot">Application reference: '+esc(v[0])+' · Official placement correspondence</div></body></html>';
}
function downloadPlacementLetter(applicationId,code){
 const id=String(applicationId||'').trim(),secret=String(code||'').trim();
 if(!/^TWD-[\w-]{10,60}$/.test(id)||!/^[a-fA-F0-9]{64}$/.test(secret))throw new Error('Invalid application reference or private code.');
 const spreadsheetId=PropertiesService.getScriptProperties().getProperty('SHEET_ID');
 if(!spreadsheetId)throw new Error('Recruitment storage is not configured. Contact recruitment.');
 const ss=SpreadsheetApp.openById(spreadsheetId),sheet=ss.getSheetByName(CONFIG.SHEET_NAME),record=placementRecord_(ss,id);
 if(!sheet||!record||String(record.values[5])!=='SENT'||placementHash_(secret)!==String(record.values[4]))throw new Error('Approved letter access not found. Check your reference and private code.');
 const v=sheet.getDataRange().getValues().slice(1).find(r=>String(r[0])===id);
 if(!v||String(v[13]).trim()!=='Placement Approved'||!isPlacementPosition_(v[5]))throw new Error('This placement is not currently approved.');
 // A handwritten signature, if configured by the CEO, stays in private Drive; never in the public repository.
 let signatureData='';
 const signatureId=PropertiesService.getScriptProperties().getProperty('PLACEMENT_CEO_SIGNATURE_FILE_ID');
 if(signatureId){const blob=DriveApp.getFileById(signatureId).getBlob(),mime=blob.getContentType(),bytes=blob.getBytes();if(!/^image\/(png|jpeg)$/.test(mime)||bytes.length>300000)throw new Error('The configured CEO signature must be a PNG/JPEG under 300 KB. Contact management.');signatureData='data:'+mime+';base64,'+Utilities.base64Encode(bytes);}
 const name=String(record.values[2])+'.pdf',pdf=Utilities.newBlob(placementLetterHtml_(v,record,signatureData),'text/html','placement.html').getAs('application/pdf').setName(name),bytes=pdf.getBytes();
 if(bytes.length<100||String.fromCharCode.apply(null,bytes.slice(0,5))!=='%PDF-')throw new Error('PDF conversion did not complete. Please retry or contact recruitment.');
 return {ok:true,fileName:name,mimeType:'application/pdf',base64:Utilities.base64Encode(bytes)};
}


/** Same-origin website download form calls this narrow JSON API.
 * Credentials are accepted in the POST body only, never in a URL.
 * The existing approval and private-code checks remain authoritative.
 */
function placementLetterPost_(e){
  if(!e||!e.postData||typeof e.postData.contents!=='string'||e.postData.contents.length>2048)return null;
  let d;
  try{d=JSON.parse(e.postData.contents);}catch(err){return null;}
  if(!d||d.action!=='download_placement_letter')return null;
  let response;
  try{response=downloadPlacementLetter(d.applicationId,d.code);}
  catch(err){
    const m=String(err&&err.message||'');
    const safe=['Invalid application reference or private code.','Approved letter access not found. Check your reference and private code.','This placement is not currently approved.'];
    response={ok:false,message:safe.includes(m)?m:'The letter could not be prepared. Please contact recruitment if the problem continues.'};
  }
  return ContentService.createTextOutput(JSON.stringify(response)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  return placementLetterPost_(e) || ContentService.createTextOutput(JSON.stringify({ok:false,message:'Unknown recruitment request.'})).setMimeType(ContentService.MimeType.JSON);
}
