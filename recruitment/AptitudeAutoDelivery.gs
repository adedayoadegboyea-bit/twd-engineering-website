/**
 * TW&D — aptitude invitation recovery for the EXISTING recruitment Apps Script.
 * Add as a separate .gs file. Save, then run installTwdAptitudeAutoDelivery_()
 * from the Apps Script editor as its owner. Do not create another web app.
 * Private helpers are not callable from the public google.script.run interface.
 * Does not approve applicants, create tests, delete records or change the public URL.
 */
function installTwdAptitudeAutoDelivery_() {
  const props = PropertiesService.getScriptProperties();
  const spreadsheetId = props.getProperty('SHEET_ID');
  if (!spreadsheetId) throw new Error('The existing recruitment SHEET_ID is not configured.');
  const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName('Applications');
  if (!sheet) throw new Error('Existing Applications sheet not found.');
  twdAptitudeColumns_(sheet);
  const integrated = typeof processAptitudeInvitationQueue_ === 'function' &&
    typeof deliverAptitudeInvitation_ === 'function';
  const handler = integrated ? 'processRecruitmentEmailQueue' : 'twdAptitudeAutoDeliveryWorker_';
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    let found = false;
    ScriptApp.getProjectTriggers().forEach(t => {
      const name = t.getHandlerFunction();
      if (name === 'twdAptitudeAutoDeliveryWorker_' && integrated) ScriptApp.deleteTrigger(t);
      else if (name === handler) {
        if (found) ScriptApp.deleteTrigger(t);
        else found = true;
      }
    });
    if (!found) ScriptApp.newTrigger(handler).timeBased().everyMinutes(1).create();
    // Reuse the existing email service. Do not send until the scheduled job runs.
    return 'Automatic invitation recovery enabled. Existing approvals and login records retained.';
  } finally { lock.releaseLock(); }
}

function twdAptitudeColumns_(sheet) {
  const head = sheet.getRange(1,1,1,sheet.getLastColumn()).getValues()[0];
  const names = ['Application ID','Applicant Name','Email','Position','Status','Aptitude Test Status',
    'Aptitude Username','Aptitude Password Hash','Aptitude Test Link','Approval Email Status','Email Error'];
  const columns = {};
  names.forEach(name => {
    const n = head.indexOf(name);
    if (n < 0 || head.lastIndexOf(name) !== n) throw new Error('Missing or duplicate recruitment column: '+name);
    columns[name] = n+1;
  });
  return columns;
}

function twdAptitudeAutoDeliveryWorker_() {
  // Prefer the integrated queue if the complete upgrade has since been installed.
  if (typeof processAptitudeInvitationQueue_ === 'function' &&
      typeof deliverAptitudeInvitation_ === 'function') return;
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  try {
    const props = PropertiesService.getScriptProperties();
    const id = props.getProperty('SHEET_ID');
    if (!id) throw new Error('Recruitment SHEET_ID missing.');
    const sheet = SpreadsheetApp.openById(id).getSheetByName('Applications');
    if (!sheet || sheet.getLastRow()<2) return;
    const c = twdAptitudeColumns_(sheet);
    const rows = sheet.getRange(2,1,sheet.getLastRow()-1,sheet.getLastColumn()).getValues();
    let attempted = 0;
    for (let i=0;i<rows.length && attempted<3;i++) {
      const row = rows[i], get = name => String(row[c[name]-1]||'').trim();
      const appId=get('Application ID'), email=get('Email');
      if (!appId || !get('Applicant Name') || !get('Position') || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) continue;
      if (!['approved','successful','aptitude approved'].includes(get('Status').toLowerCase())) continue;
      if (get('Approval Email Status').toUpperCase()==='SENT') continue;
      if (/IN.PROGRESS|SUBMITTED|COMPLETED|APPROVED|REJECTED/i.test(get('Aptitude Test Status'))) continue;
      const key='TWD_RECOVERY_'+appId, now=Date.now();
      let state;
      try { state=JSON.parse(props.getProperty(key)||'null'); } catch(e) { state=null; }
      // Allow the existing immediate approval trigger to finish before recovering a failure.
      if (!state) { props.setProperty(key,JSON.stringify({attempts:0,next:now+7*60000})); continue; }
      if (Number(state.next)>now) continue;
      // Re-read before sending: an administrator may have withdrawn approval.
      const r=i+2, current=sheet.getRange(r,1,1,sheet.getLastColumn()).getValues()[0];
      if (String(current[c['Application ID']-1])!==appId ||
          !['approved','successful','aptitude approved'].includes(String(current[c.Status-1]||'').trim().toLowerCase()) ||
          String(current[c['Email']-1]||'').trim()!==email ||
          String(current[c['Approval Email Status']-1]||'').trim().toUpperCase()==='SENT' ||
          /IN.PROGRESS|SUBMITTED|COMPLETED|APPROVED|REJECTED/i.test(String(current[c['Aptitude Test Status']-1]||''))) continue;
      attempted++;
      try {
        let secret=props.getProperty('TWD_RECOVERY_SECRET_V1');
        if(!secret){secret=Utilities.getUuid()+Utilities.getUuid()+Utilities.getUuid();props.setProperty('TWD_RECOVERY_SECRET_V1',secret);}
        const password=Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(appId,secret)).replace(/=+$/,'').slice(0,20);
        const username=String(current[c['Aptitude Username']-1]||'').trim()||generateAptitudeUsername_(appId);
        const link='https://script.google.com/macros/s/AKfycby3IUokJR9f7lufO9vXF845KReC2IMdavtdnnrjXDT21lw5pb6y1n641kiAdUO9u8Jqlg/exec?page=aptitude';
        sheet.getRange(r,c['Aptitude Username']).setValue(username);
        sheet.getRange(r,c['Aptitude Password Hash']).setValue(hashAptitudePassword_(password));
        sheet.getRange(r,c['Aptitude Test Link']).setValue(link);
        sheet.getRange(r,c['Approval Email Status']).setValue('PENDING');
        SpreadsheetApp.flush();
        const html='<h2>TW&amp;D Aptitude Test Invitation</h2><p>Dear '+escapeHtml_(get('Applicant Name'))+',</p><p>Your application for '+escapeHtml_(get('Position'))+' has been approved for the aptitude test.</p><p>Reference: '+escapeHtml_(appId)+'<br>Username: '+escapeHtml_(username)+'<br>Temporary password: '+escapeHtml_(password)+'</p><p><a href="'+link+'">Open your aptitude test</a></p><p>Keep your credentials private. 50 questions; one hour; one submission.</p><p>TW&amp;D Recruitment</p>';
        sendTransactionalEmail_(email,'TW&D Aptitude Test — Approved Invitation',html);
        sheet.getRange(r,c['Approval Email Status']).setValue('SENT');
        if (/^Aptitude (approval|invitation) email failed:/i.test(get('Email Error')))sheet.getRange(r,c['Email Error']).clearContent();
        props.deleteProperty(key);
      } catch(err) {
        const n=(Number(state.attempts)||0)+1;
        props.setProperty(key,JSON.stringify({attempts:n,next:now+Math.min(60,Math.pow(2,Math.min(n,6)))*60000}));
        sheet.getRange(r,c['Approval Email Status']).setValue('PENDING');
        sheet.getRange(r,c['Email Error']).setValue(('Aptitude invitation email failed: '+String(err.message||err)).slice(0,900));
      }
    }
  } finally {lock.releaseLock();}
}
