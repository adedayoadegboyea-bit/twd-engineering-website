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
 return '<html><head><meta charset="UTF-8"><style>@page{size:A4;margin:19mm}body{font-family:Arial,sans-serif;color:#172b41;font-size:11pt;line-height:1.55}h1{font-size:19pt;color:#092b57;margin:0}h2{font-size:12pt;line-height:1.3;margin:20px 0 12px}p{margin:10px 0}.header{border-bottom:3px solid #b78b2d;padding-bottom:11px;margin-bottom:20px}.meta{font-size:9pt;color:#47617a}.sign{margin-top:22px}.foot{font-size:9pt;border-top:1px solid #b78b2d;margin-top:22px;padding-top:7px}</style></head><body><div class="header"><h1>TW&amp;D ENGINEERING CONSULT &amp; SERVICES LTD</h1><div class="meta">RC 1730471 · Ibadan, Oyo State, Nigeria<br>+234 803 577 4420 · contacts@twdengineeringconsult.com<br>twdengineeringconsult.com</div></div><p class="meta">Reference: '+esc(record.values[2])+'<br>Date: '+esc(date)+'</p><p>'+esc(p.recipient)+'<br>'+esc(p.address)+'</p><p>Dear Sir/Madam,</p><h2>'+esc(title)+'</h2><p>We confirm that <strong>'+esc(v[2])+'</strong>, of <strong>'+esc(p.institution)+'</strong>, studying / qualified in '+esc(p.course)+', with '+(p.program==='NYSC'?'NYSC state code / call-up number':'matriculation number')+' <strong>'+esc(p.registration)+'</strong>, has been approved for '+esc(program)+' with TW&amp;D Engineering Consult &amp; Services Ltd.</p><p>The approved placement is scheduled from <strong>'+esc(dates(p.start))+'</strong> to <strong>'+esc(dates(p.end))+'</strong>, subject to applicable NYSC or institutional requirements, reporting instructions and company policies.</p><p>This letter is issued to confirm placement acceptance for the stated programme. It does not certify completion, professional registration, academic performance or employment beyond the approved placement.</p><p>Please contact our office if further verification is required.</p><p>Yours faithfully,<br>For: <strong>TW&amp;D Engineering Consult &amp; Services Ltd</strong></p><div class="sign">'+signature+'<br><strong>Engr. Adedayo Abiola Adegboye</strong><br>Chief Executive Officer</div><div class="foot">Application reference: '+esc(v[0])+' · Official placement correspondence</div></body></html>';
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
