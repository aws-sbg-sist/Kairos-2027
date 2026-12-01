/**
 * ==============================================================================
 * KAIROS 2027 | GRAND EDITION — ONLINE ROUND FORM & SUPABASE REST SYNC ENGINE
 * ==============================================================================
 * 
 * Description:
 * 1. createKairosRound0Form():
 *    Programmatically constructs the complete Google Form for KAIROS 2027 Round 0
 *    Registration & Idea Submission with branch logic, sections, and input validations.
 * 
 * 2. onFormSubmit(e):
 *    Event trigger that runs on every submission:
 *    - Makes uploaded Pitch Deck PPT & Demo Video publicly accessible on Google Drive
 *      (Anyone with link can view).
 *    - Upserts Leader into Supabase `profiles` (on conflict email).
 *    - Inserts entry into Supabase `waitlist`.
 *    - If Squad Leader: generates team_code (KAIROS-T###) & invite_code,
 *      inserts team into `teams`, and registers leader + all teammates into `team_members`.
 *    - Updates `Sync_Status` on the linked Google Sheet with HTTP status & team code.
 * 
 * ------------------------------------------------------------------------------
 * SETUP INSTRUCTIONS:
 * ------------------------------------------------------------------------------
 * 1. Open Google Apps Script: https://script.new
 * 2. Paste this entire code into `Code.gs`.
 * 3. In the Apps Script left sidebar, click Project Settings (Gear icon) -> "Script Properties".
 *    Add the following two properties (NEVER hardcode secrets in the script):
 *      - SUPABASE_URL: https://your-project-ref.supabase.co
 *      - SUPABASE_SERVICE_ROLE_KEY: eyJhbGciOi... (your secret service_role key)
 *    (Or run setSupabaseCredentials() from the function dropdown once).
 * 4. Run `createKairosRound0Form()`.
 *    - Review the generated Google Form URL printed to the Execution Log.
 * 5. Run `setupTrigger()` to register the automated onFormSubmit handler.
 * ==============================================================================
 */

// ------------------------------------------------------------------------------
// 0. CONFIGURATION & CREDENTIAL HELPERS
// ------------------------------------------------------------------------------

/**
 * Convenience helper to set script properties securely without manual UI entry.
 * Run this function once from the Apps Script editor toolbar.
 */
function setSupabaseCredentials() {
  var scriptProperties = PropertiesService.getScriptProperties();
  scriptProperties.setProperties({
    'SUPABASE_URL': 'https://your-project-ref.supabase.co',
    'SUPABASE_SERVICE_ROLE_KEY': 'your-supabase-service-role-key-here'
  });
  Logger.log('✓ Supabase credentials stored securely in ScriptProperties.');
}

function getSupabaseConfig() {
  var props = PropertiesService.getScriptProperties();
  var url = props.getProperty('SUPABASE_URL');
  var key = props.getProperty('SUPABASE_SERVICE_ROLE_KEY');

  if (!url || !key) {
    throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in ScriptProperties.');
  }

  // Normalize URL (strip trailing slash)
  url = url.replace(/\/+$/, '');
  return { url: url, key: key };
}

// ------------------------------------------------------------------------------
// 1. PROGRAMMATIC GOOGLE FORM GENERATOR
// ------------------------------------------------------------------------------

/**
 * Builds the official KAIROS 2027 Online Round Google Form with branching logic.
 */
function createKairosRound0Form() {
  var formTitle = 'KAIROS 2027 — Online Round Registration & Idea Submission';
  var form = FormApp.create(formTitle);

  form.setDescription(
    'Welcome to KAIROS 2027 — National Flagship 48-Hour Technical Hackathon.\n' +
    'Organized by AWS Student Builder Group (SIST Chapter) at Sathyabama Institute of Science and Technology, Chennai.\n\n' +
    'ONLINE ROUND: Online Idea Synopsis & Pitch Submission.\n' +
    '• Squad Format: 3 to 5 Builders (Inter-college squads permitted).\n' +
    '• Top 100 squads advance to the On-Campus 48-Hour Grand Finale on Jan 22–24, 2027.\n' +
    '• Solo applicants will be registered on the Talent Waitlist for squad matchmaking.\n\n' +
    'Please ensure all GitHub, Meetup, and Builder Center URLs are accurate.'
  );

  form.setConfirmationMessage(
    '🎉 Registration & Project Submission Received for KAIROS 2027!\n\n' +
    'Your squad details and architecture synopsis have been logged into the national evaluation engine.\n' +
    'Shortlisted semi-finalists for Round 1 Online Qualifier will receive official pass notifications via email.'
  );

  form.setAllowResponseEdits(false);
  form.setAcceptingResponses(true);
  form.setProgressBar(true);

  // ----------------------------------------------------------------------------
  // SECTION 1: Builder / Team Leader Details
  // ----------------------------------------------------------------------------
  // Q1: Full Name
  form.addTextItem()
    .setTitle('Full Name')
    .setHelpText('Enter your official legal name as printed on your College ID card.')
    .setRequired(true);

  // Q2: Email Address (Validation: Email format)
  var emailValidation = FormApp.createTextValidation()
    .setHelpText('Please enter a valid, active email address.')
    .requireTextIsEmail()
    .build();

  form.addTextItem()
    .setTitle('Email Address')
    .setHelpText('Primary email address for all hackathon communications and pass confirmations.')
    .setRequired(true)
    .setValidation(emailValidation);

  // Q3: Phone / WhatsApp Number
  form.addTextItem()
    .setTitle('Phone / WhatsApp Number')
    .setHelpText('Active 10-digit mobile number with WhatsApp for critical schedule dispatches.')
    .setRequired(true);

  // Q4: College / Institution Name
  form.addTextItem()
    .setTitle('College / Institution Name')
    .setHelpText('Full official name of your University or College.')
    .setRequired(true);

  // Q5: College Register Number
  form.addTextItem()
    .setTitle('College Register Number / Roll No')
    .setHelpText('Your official University / Department register number.')
    .setRequired(true);

  // Q6: Department & Year of Study
  var deptItem = form.addListItem()
    .setTitle('Year of Study')
    .setHelpText('Your current academic year of study.')
    .setRequired(true);

  deptItem.setChoiceValues([
    '1st Year Undergraduate (B.E. / B.Tech / B.Sc / BCA)',
    '2nd Year Undergraduate (B.E. / B.Tech / B.Sc / BCA)',
    '3rd Year Undergraduate (B.E. / B.Tech / B.Sc / BCA)',
    '4th Year Undergraduate (B.E. / B.Tech)',
    'Postgraduate (M.E. / M.Tech / MCA / M.Sc)',
    'Recent Graduate / Other'
  ]);

  form.addTextItem()
    .setTitle('Department / Specialization')
    .setHelpText('e.g., Computer Science & Engineering, AI & DS, Information Technology, ECE')
    .setRequired(true);

  // Q7: GitHub Profile URL
  var urlValidation = FormApp.createTextValidation()
    .setHelpText('Please enter a valid URL starting with http:// or https://')
    .requireTextIsUrl()
    .build();

  form.addTextItem()
    .setTitle('GitHub Profile URL')
    .setHelpText('Link to your personal GitHub account showcasing public repositories.')
    .setRequired(true)
    .setValidation(urlValidation);

  // Q8: LinkedIn Profile URL (Optional)
  form.addTextItem()
    .setTitle('LinkedIn Profile URL')
    .setHelpText('Optional link to your professional LinkedIn profile.')
    .setRequired(false)
    .setValidation(urlValidation);

  // Q9: AWS SBG SIST Meetup Profile URL
  form.addTextItem()
    .setTitle('AWS SBG SIST Meetup Profile URL')
    .setHelpText('Your profile URL on meetup.com/aws-student-builder-group-sathyabama (Required for verified badge).')
    .setRequired(true)
    .setValidation(urlValidation);

  // Q10: AWS Builder Center Profile URL
  form.addTextItem()
    .setTitle('AWS Builder Center Profile URL')
    .setHelpText('Your profile on community.aws or AWS Builder ID portal.')
    .setRequired(true)
    .setValidation(urlValidation);

  // ----------------------------------------------------------------------------
  // SECTION 2 & 3 PAGE BREAKS FOR CONDITIONAL BRANCHING
  // ----------------------------------------------------------------------------
  var pageBreakSquad = form.addPageBreakItem()
    .setTitle('Section 2: Squad Details (3–5 Builders)')
    .setHelpText('Define your squad name, primary challenge track, and co-builder roster.');

  var pageBreakProject = form.addPageBreakItem()
    .setTitle('Section 3: Online Round Project Submission')
    .setHelpText('Submit your pitch deck, architectural abstract, and prototype demo.');

  // Q11: Registration Mode (Conditional Branching)
  var regModeItem = form.addMultipleChoiceItem()
    .setTitle('Registration Mode')
    .setHelpText(
      'Choose whether you are registering as a Squad Leader (with 3 to 5 builders) ' +
      'or as a Solo Builder seeking a squad.'
    )
    .setRequired(true);

  // Branching: Squad goes to Section 2, Solo jumps straight to SUBMIT
  var squadChoice = regModeItem.createChoice(
    'Creating / Leading a Squad (3–5 members)',
    pageBreakSquad
  );
  var soloChoice = regModeItem.createChoice(
    'Solo / Seeking a Squad',
    FormApp.PageNavigationType.SUBMIT
  );
  regModeItem.setChoices([squadChoice, soloChoice]);

  // ----------------------------------------------------------------------------
  // SECTION 2: Squad Details
  // ----------------------------------------------------------------------------
  // Q12: Team Name
  form.addTextItem()
    .setTitle('Team Name')
    .setHelpText('Unique name for your squad (alphanumeric, spaces allowed, max 50 chars).')
    .setRequired(true);

  // Q13: Primary Track (Exact mapping to Supabase track_id)
  var trackItem = form.addListItem()
    .setTitle('Primary Track')
    .setHelpText('Select the technological track your project targets.')
    .setRequired(true);

  trackItem.setChoiceValues([
    'Agentic AI & Autonomous Systems (agentic-ai)',
    'Cloud-Native & Serverless Architecture (cloud-native)',
    'Edge Computing & IoT (edge-iot)',
    'FinTech, Security & Digital Trust (fintech-trust)',
    'Open Enterprise & Sustainability (open-enterprise)'
  ]);

  // Q14: Team Member 2 (Required)
  form.addParagraphTextItem()
    .setTitle('Team Member 2 Details')
    .setHelpText('Required. Format:\nFull Name:\nEmail:\nPhone / WhatsApp:\nCollege Register No:\nDepartment & Year:')
    .setRequired(true);

  // Q15: Team Member 3 (Required)
  form.addParagraphTextItem()
    .setTitle('Team Member 3 Details')
    .setHelpText('Required. Format:\nFull Name:\nEmail:\nPhone / WhatsApp:\nCollege Register No:\nDepartment & Year:')
    .setRequired(true);

  // Q16: Team Member 4 (Optional)
  form.addParagraphTextItem()
    .setTitle('Team Member 4 Details (Optional)')
    .setHelpText('Optional. Format:\nFull Name:\nEmail:\nPhone:\nCollege Register No:')
    .setRequired(false);

  // Q17: Team Member 5 (Optional)
  form.addParagraphTextItem()
    .setTitle('Team Member 5 Details (Optional)')
    .setHelpText('Optional. Format:\nFull Name:\nEmail:\nPhone:\nCollege Register No:')
    .setRequired(false);

  // Q18: Team Member 6 (Optional)
  form.addParagraphTextItem()
    .setTitle('Team Member 6 Details (Optional)')
    .setHelpText('Optional. Format:\nFull Name:\nEmail:\nPhone:\nCollege Register No:')
    .setRequired(false);

  // ----------------------------------------------------------------------------
  // SECTION 3: Online Round Project Submission
  // ----------------------------------------------------------------------------
  // Q19: Project / Problem Title (Max 150 chars)
  var titleLimit = FormApp.createTextValidation()
    .setHelpText('Title must be 150 characters or less.')
    .requireTextLengthLessThanOrEqualTo(150)
    .build();

  form.addTextItem()
    .setTitle('Project / Problem Title')
    .setHelpText('High-impact title of your proposed system or software architecture (max 150 chars).')
    .setRequired(true)
    .setValidation(titleLimit);

  // Q20: Short Project Synopsis (50–250 words)
  form.addParagraphTextItem()
    .setTitle('Short Project Synopsis')
    .setHelpText(
      '50 to 250 words outlining:\n' +
      '1. Target real-world problem.\n' +
      '2. AWS / Cloud services utilized (e.g. Lambda, Bedrock, DynamoDB, SageMaker).\n' +
      '3. Expected measurable impact or benchmark.'
    )
    .setRequired(true);

  // Q21: Pitch Deck PPT / PDF
  // Attempt native FileUploadItem (if Google Workspace domain permits)
  // With graceful fallback to Google Drive URL item if running in standard Gmail account.
  try {
    var pptUpload = form.addFileUploadItem();
    pptUpload.setTitle('Pitch Deck PPT / PDF');
    pptUpload.setHelpText('Upload your deck in .pdf, .ppt, or .pptx format (Max 15 MB, 1 file).');
    pptUpload.setRequired(true);
    pptUpload.setMaxFiles(1);
    pptUpload.setMaxFileSizeInBytes(15 * 1024 * 1024);
  } catch (err) {
    Logger.log('Note: FileUploadItem requires Google Workspace. Using Drive URL item for Pitch Deck: ' + err.message);
    form.addTextItem()
      .setTitle('Pitch Deck PPT / PDF Link (Google Drive / DocSend)')
      .setHelpText('Paste a publicly viewable Google Drive link or DocSend URL to your Pitch Deck (.pdf or .pptx). Ensure permissions are set to "Anyone with link can view".')
      .setRequired(true)
      .setValidation(urlValidation);
  }

  // Q22: Working Product Demo Video
  try {
    var videoUpload = form.addFileUploadItem();
    videoUpload.setTitle('Working Product Demo Video (File Upload)');
    videoUpload.setHelpText('Optional upload of short screen recording (.mp4, .mov, max 100 MB). Alternatively use the URL field below.');
    videoUpload.setRequired(false);
    videoUpload.setMaxFiles(1);
    videoUpload.setMaxFileSizeInBytes(100 * 1024 * 1024);
  } catch (err) {
    // In consumer Gmail, file upload item is skipped
  }

  form.addTextItem()
    .setTitle('Working Product Demo Video URL')
    .setHelpText('Unlisted YouTube link, Loom recording, or public Google Drive video URL demonstrating your prototype.')
    .setRequired(true)
    .setValidation(urlValidation);

  // Q23: GitHub Repository URL (Optional in Online Round)
  form.addTextItem()
    .setTitle('Project GitHub Repository URL (Optional)')
    .setHelpText('If code has commenced, provide public repository URL.')
    .setRequired(false)
    .setValidation(urlValidation);

  // Q24: Terms & Originality Confirmation
  var termsItem = form.addCheckboxItem()
    .setTitle('Terms & Originality Declaration')
    .setHelpText('Read and verify compliance with KAIROS 2027 event regulations.')
    .setRequired(true);

  termsItem.setChoiceValues([
    'I certify that this project submission represents original work authored by this squad.',
    'I agree to uphold the AWS SBG Code of Conduct, 24/7 campus security safety guidelines, and intellectual property terms.'
  ]);

  var formUrl = form.getEditUrl();
  var publishedUrl = form.getPublishedUrl();

  Logger.log('================================================================');
  Logger.log('✓ KAIROS 2027 Online Round Form Created Successfully!');
  Logger.log('Edit URL:      ' + formUrl);
  Logger.log('Published URL: ' + publishedUrl);
  Logger.log('================================================================');

  // Automatically save form ID into ScriptProperties for onFormSubmit reference
  PropertiesService.getScriptProperties().setProperty('KAIROS_FORM_ID', form.getId());

  return form;
}

/**
 * Automates installation of the onFormSubmit trigger for the created Form.
 */
function setupTrigger() {
  var formId = PropertiesService.getScriptProperties().getProperty('KAIROS_FORM_ID');
  var form;

  if (formId) {
    form = FormApp.openById(formId);
  } else {
    form = FormApp.getActiveForm();
  }

  if (!form) {
    throw new Error('Could not locate KAIROS Form. Run createKairosRound0Form() first.');
  }

  // Remove existing triggers to avoid duplicate runs
  var existingTriggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < existingTriggers.length; i++) {
    if (existingTriggers[i].getHandlerFunction() === 'onFormSubmit') {
      ScriptApp.deleteTrigger(existingTriggers[i]);
    }
  }

  // Register onFormSubmit trigger for the form
  ScriptApp.newTrigger('onFormSubmit')
    .forForm(form)
    .onFormSubmit()
    .create();

  Logger.log('✓ Successfully registered onFormSubmit trigger for Form: ' + form.getTitle());
}

// ------------------------------------------------------------------------------
// 2. ON-FORM-SUBMIT EVENT HANDLER & SUPABASE REST SYNC
// ------------------------------------------------------------------------------

/**
 * Triggered automatically upon applicant submission.
 * Extracts responses, resolves Google Drive file URLs, upserts profiles,
 * logs waitlist, creates teams, registers squad members, and updates sync status.
 */
function onFormSubmit(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(15000); // Concurrency guard for concurrent submissions

  var syncLog = {
    timestamp: new Date().toISOString(),
    leaderEmail: '',
    teamCode: null,
    status: 'PENDING',
    details: ''
  };

  try {
    var config = getSupabaseConfig();
    var itemResponses = e.response.getItemResponses();
    var formData = {};

    // Map responses by question title
    for (var i = 0; i < itemResponses.length; i++) {
      var item = itemResponses[i].getItem();
      var title = item.getTitle().trim();
      var answer = itemResponses[i].getResponse();
      formData[title] = answer;
    }

    // 1. Parse Builder / Leader Details
    var fullName = (formData['Full Name'] || '').trim();
    var email = (formData['Email Address'] || '').trim().toLowerCase();
    var phone = (formData['Phone / WhatsApp Number'] || '').trim();
    var institution = (formData['College / Institution Name'] || 'Sathyabama Institute of Science and Technology').trim();
    var collegeRegNo = (formData['College Register Number / Roll No'] || '').trim();
    var yearOfStudy = (formData['Year of Study'] || '').trim();
    var department = (formData['Department / Specialization'] || '').trim();
    var githubUrl = (formData['GitHub Profile URL'] || '').trim();
    var linkedinUrl = (formData['LinkedIn Profile URL'] || '').trim();
    var meetupUrl = (formData['AWS SBG SIST Meetup Profile URL'] || '').trim();
    var awsBuilderCenterUrl = (formData['AWS Builder Center Profile URL'] || '').trim();
    var regMode = (formData['Registration Mode'] || '').trim();

    syncLog.leaderEmail = email;

    if (!email || !fullName) {
      throw new Error('Mandatory leader email or full name missing from submission.');
    }

    // 2. Resolve Drive File Uploads / URLs
    var pitchDeckUrl = resolveDriveFile(
      formData['Pitch Deck PPT / PDF'] || formData['Pitch Deck PPT / PDF Link (Google Drive / DocSend)']
    );
    var demoVideoUrl = resolveDriveFile(
      formData['Working Product Demo Video URL'] || formData['Working Product Demo Video (File Upload)']
    );

    // 3. Determine Registration Mode & Track
    var isLeadingSquad = regMode.indexOf('Leading a Squad') !== -1;
    var rawTrack = formData['Primary Track'] || '';
    var trackId = mapTrackToId(rawTrack);

    // --------------------------------------------------------------------------
    // A. UPSERT LEADER INTO `profiles`
    // --------------------------------------------------------------------------
    var profilePayload = {
      email: email,
      full_name: fullName,
      phone: phone,
      institution: institution,
      college_reg_no: collegeRegNo,
      department: department,
      year_of_study: yearOfStudy,
      github_url: githubUrl,
      linkedin_url: linkedinUrl || null,
      meetup_profile_url: meetupUrl,
      aws_builder_center_url: awsBuilderCenterUrl,
      meetup_rsvp_verified: true,
      updated_at: new Date().toISOString()
    };

    var profileRes = supabaseRequest(
      config.url,
      config.key,
      '/rest/v1/profiles?on_conflict=email',
      'POST',
      profilePayload,
      { 'Prefer': 'resolution=merge-duplicates,return=representation' }
    );

    var leaderProfileId = (profileRes && profileRes[0]) ? profileRes[0].id : null;

    // --------------------------------------------------------------------------
    // B. LOG ENTRY INTO `waitlist`
    // --------------------------------------------------------------------------
    var waitlistPayload = {
      profile_id: leaderProfileId,
      full_name: fullName,
      email: email,
      phone: phone,
      institution: institution,
      department: department,
      year_of_study: yearOfStudy,
      preferred_track: trackId,
      team_status: isLeadingSquad ? 'leading_squad' : 'seeking_team',
      status: 'pending',
      created_at: new Date().toISOString()
    };

    supabaseRequest(
      config.url,
      config.key,
      '/rest/v1/waitlist',
      'POST',
      waitlistPayload,
      { 'Prefer': 'return=minimal' }
    );

    // --------------------------------------------------------------------------
    // C. IF SQUAD LEADER: CREATE TEAM & TEAM MEMBERS
    // --------------------------------------------------------------------------
    if (isLeadingSquad) {
      var teamName = (formData['Team Name'] || (fullName + ' Squad')).trim();
      var problemTitle = (formData['Project / Problem Title'] || 'KAIROS 2027 Solution').trim();
      var problemSynopsis = (formData['Short Project Synopsis'] || '').trim();
      var projectRepoUrl = (formData['Project GitHub Repository URL (Optional)'] || '').trim();

      // Generate unique team_code and invite_code
      var teamCode = generateTeamCode(config.url, config.key);
      var inviteCode = 'KAIROS-' + Math.floor(1000 + Math.random() * 9000);
      syncLog.teamCode = teamCode;

      var teamPayload = {
        team_code: teamCode,
        team_name: teamName,
        invite_code: inviteCode,
        track_id: trackId,
        institution_name: institution,
        leader_profile_id: leaderProfileId,
        leader_email: email,
        selection_stage: 'ROUND_0_APPLICANT',
        status: 'pending',
        problem_title: problemTitle,
        problem_abstract: problemSynopsis,
        project_title: problemTitle,
        project_abstract: problemSynopsis,
        architecture_pdf_url: pitchDeckUrl,
        loom_video_url: demoVideoUrl,
        github_url: projectRepoUrl || null,
        created_at: new Date().toISOString()
      };

      var teamRes = supabaseRequest(
        config.url,
        config.key,
        '/rest/v1/teams',
        'POST',
        teamPayload,
        { 'Prefer': 'return=representation' }
      );

      var teamId = (teamRes && teamRes[0]) ? teamRes[0].id : null;
      if (!teamId) {
        throw new Error('Failed to retrieve newly created team_id from Supabase.');
      }

      // Roster builders
      var membersList = [];

      // 1. Squad Leader
      membersList.push({
        team_id: teamId,
        profile_id: leaderProfileId,
        name: fullName,
        email: email,
        phone: phone,
        college_reg_no: collegeRegNo,
        role: 'Leader',
        college: institution,
        meetup_profile_url: meetupUrl,
        aws_builder_center_url: awsBuilderCenterUrl,
        confirmed: true
      });

      // 2. Parse Member 2 through Member 6
      var memberKeys = [
        { key: 'Team Member 2 Details', role: 'Frontend' },
        { key: 'Team Member 3 Details', role: 'Backend' },
        { key: 'Team Member 4 Details (Optional)', role: 'AI / Cloud' },
        { key: 'Team Member 5 Details (Optional)', role: 'UI/UX' },
        { key: 'Team Member 6 Details (Optional)', role: 'AI / Cloud' }
      ];

      for (var m = 0; m < memberKeys.length; m++) {
        var rawText = formData[memberKeys[m].key];
        if (rawText && rawText.trim().length > 5) {
          var parsed = parseMemberText(rawText.trim(), institution);
          if (parsed && parsed.email) {
            membersList.push({
              team_id: teamId,
              name: parsed.name,
              email: parsed.email.toLowerCase(),
              phone: parsed.phone,
              college_reg_no: parsed.regNo,
              role: memberKeys[m].role,
              college: parsed.college || institution,
              confirmed: true
            });
          }
        }
      }

      // Bulk insert team members
      if (membersList.length > 0) {
        supabaseRequest(
          config.url,
          config.key,
          '/rest/v1/team_members',
          'POST',
          membersList,
          { 'Prefer': 'return=minimal' }
        );
      }

      syncLog.status = 'OK';
      syncLog.details = 'Synced Squad (' + membersList.length + ' builders) with Team Code: ' + teamCode;
    } else {
      syncLog.status = 'OK';
      syncLog.details = 'Synced Solo Builder into Waitlist';
    }

    // 4. Update Sync Status on Linked Sheet (if form is linked to a Google Sheet)
    updateSheetSyncStatus(e, syncLog.status + ': ' + syncLog.details);

  } catch (error) {
    syncLog.status = 'ERROR';
    syncLog.details = error.toString();
    Logger.log('[Sync Error]: ' + error.toString());
    updateSheetSyncStatus(e, 'ERROR: ' + error.toString());
  } finally {
    lock.releaseLock();
  }

  return syncLog;
}

// ------------------------------------------------------------------------------
// 3. UTILITIES & REUSABLE PARSERS
// ------------------------------------------------------------------------------

/**
 * Resolves a form response item (Drive File ID, Array of File IDs, or String URL).
 * If a Google Drive File ID is detected, ensures file is shared publicly as:
 * Anyone with link can view, and returns clean https://drive.google.com/file/d/<ID>/view link.
 */
function resolveDriveFile(val) {
  if (!val) return null;

  var fileId = null;

  // Case 1: Google Forms native FileUpload response (Array of File IDs)
  if (Array.isArray(val) && val.length > 0) {
    fileId = val[0];
  } else if (typeof val === 'string') {
    val = val.trim();
    // Check if it's already a Drive URL
    var match = val.match(/[-\w]{25,}/);
    if (val.indexOf('drive.google.com') !== -1 && match) {
      fileId = match[0];
    } else {
      // It's a standard web URL (e.g. YouTube, Loom, DocSend)
      return val;
    }
  }

  // If Drive file ID identified, ensure public link-sharing
  if (fileId) {
    try {
      var file = DriveApp.getFileById(fileId);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      return 'https://drive.google.com/file/d/' + fileId + '/view';
    } catch (e) {
      Logger.log('Warning setting Drive permission for ' + fileId + ': ' + e.message);
      return 'https://drive.google.com/file/d/' + fileId + '/view';
    }
  }

  return typeof val === 'string' ? val : null;
}

/**
 * Maps the human-readable form track choice to the exact Supabase track_id.
 */
function mapTrackToId(rawTrack) {
  if (!rawTrack) return 'agentic-ai';
  var clean = rawTrack.toLowerCase();

  if (clean.indexOf('agentic') !== -1 || clean.indexOf('autonomous') !== -1) return 'agentic-ai';
  if (clean.indexOf('serverless') !== -1 || clean.indexOf('cloud') !== -1) return 'cloud-native';
  if (clean.indexOf('edge') !== -1 || clean.indexOf('iot') !== -1) return 'edge-iot';
  if (clean.indexOf('fintech') !== -1 || clean.indexOf('security') !== -1 || clean.indexOf('trust') !== -1) return 'fintech-trust';
  if (clean.indexOf('open') !== -1 || clean.indexOf('sustainability') !== -1) return 'open-enterprise';

  return 'agentic-ai';
}

/**
 * Intelligently extracts member attributes from multi-line paragraph text.
 */
function parseMemberText(text, defaultCollege) {
  var lines = text.split('\n');
  var member = {
    name: '',
    email: '',
    phone: '',
    regNo: '',
    college: defaultCollege
  };

  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;

    var emailMatch = line.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/i);
    var phoneMatch = line.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}|\d{10}/);

    if (emailMatch && !member.email) {
      member.email = emailMatch[1].trim();
    } else if (phoneMatch && !member.phone) {
      member.phone = phoneMatch[0].trim();
    } else if (/name/i.test(line) && line.indexOf(':') !== -1) {
      member.name = line.split(':')[1].trim();
    } else if (/reg|roll/i.test(line) && line.indexOf(':') !== -1) {
      member.regNo = line.split(':')[1].trim();
    } else if (/college|institution/i.test(line) && line.indexOf(':') !== -1) {
      member.college = line.split(':')[1].trim();
    } else if (!member.name && line.indexOf('@') === -1 && !phoneMatch) {
      member.name = line.replace(/^[0-9.\-\s]+/, '').trim();
    }
  }

  // Fallback defaults
  if (!member.name && member.email) {
    member.name = member.email.split('@')[0];
  }

  return member;
}

/**
 * Generates the next sequential KAIROS-T### team code.
 */
function generateTeamCode(supabaseUrl, serviceKey) {
  try {
    // Query count of existing teams
    var res = supabaseRequest(
      supabaseUrl,
      serviceKey,
      '/rest/v1/teams?select=team_code&order=created_at.desc&limit=1',
      'GET',
      null,
      {}
    );

    var count = 1;
    if (res && res.length > 0 && res[0].team_code) {
      var match = res[0].team_code.match(/\d+/);
      if (match) {
        count = parseInt(match[0], 10) + 1;
      }
    }
    return 'KAIROS-T' + ('000' + count).slice(-3);
  } catch (e) {
    var randomNum = Math.floor(100 + Math.random() * 900);
    return 'KAIROS-T' + randomNum;
  }
}

/**
 * Executes an authenticated HTTPS request against the Supabase REST API (PostgREST).
 */
function supabaseRequest(supabaseUrl, serviceKey, endpoint, method, payload, extraHeaders) {
  var url = supabaseUrl + endpoint;
  var headers = {
    'apikey': serviceKey,
    'Authorization': 'Bearer ' + serviceKey,
    'Content-Type': 'application/json'
  };

  if (extraHeaders) {
    for (var h in extraHeaders) {
      headers[h] = extraHeaders[h];
    }
  }

  var options = {
    method: method || 'GET',
    headers: headers,
    muteHttpExceptions: true
  };

  if (payload && (method === 'POST' || method === 'PATCH' || method === 'PUT')) {
    options.payload = JSON.stringify(payload);
  }

  var response = UrlFetchApp.fetch(url, options);
  var code = response.getResponseCode();
  var text = response.getContentText();

  if (code >= 400) {
    throw new Error('Supabase ' + method + ' ' + endpoint + ' failed (' + code + '): ' + text);
  }

  if (text && text.trim().length > 0) {
    try {
      return JSON.parse(text);
    } catch (e) {
      return text;
    }
  }

  return null;
}

/**
 * Writes the synchronization status into a dedicated 'Sync_Status' column
 * on the linked Google Sheet (if the Form has a linked destination spreadsheet).
 */
function updateSheetSyncStatus(e, statusText) {
  try {
    // Check if form is bound to or linked to a Google Sheet
    var formId = PropertiesService.getScriptProperties().getProperty('KAIROS_FORM_ID');
    var form = formId ? FormApp.openById(formId) : FormApp.getActiveForm();
    if (!form) return;

    var destId = form.getDestinationId();
    if (!destId) return;

    var ss = SpreadsheetApp.openById(destId);
    var sheet = ss.getActiveSheet();
    var lastRow = sheet.getLastRow();
    var lastCol = sheet.getLastColumn();

    // Ensure header 'Sync_Status' exists
    var header = sheet.getRange(1, lastCol).getValue();
    var targetCol = lastCol;

    if (header !== 'Sync_Status') {
      targetCol = lastCol + 1;
      sheet.getRange(1, targetCol).setValue('Sync_Status')
        .setBackground('#18181b')
        .setFontColor('#10b981')
        .setFontWeight('bold');
    }

    if (lastRow > 1) {
      sheet.getRange(lastRow, targetCol).setValue(statusText);
    }
  } catch (err) {
    Logger.log('Notice: Could not write to linked sheet Sync_Status: ' + err.message);
  }
}
