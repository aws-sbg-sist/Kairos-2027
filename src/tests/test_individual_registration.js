/**
 * KAIROS 2027 — 3-STEP INDIVIDUAL REGISTRATION, MIDNIGHT GATE & GOOGLE DRIVE SYNC TEST SUITE
 */

const assert = require('assert');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const {
  EVENT_CONFIG,
  isIndividualRegistrationOpen,
  getIndividualRegistrationStatus,
} = require('../lib/config.ts');

const {
  createRegistrationSessionToken,
  verifyRegistrationSessionToken,
} = require('../lib/registration_session.ts');

const STORE_PATH = path.join(process.cwd(), 'data', 'kairos_store.json');

function httpRequest(urlStr, options = {}) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(urlStr);
    const req = http.request(
      {
        hostname: parsed.hostname,
        port: parsed.port,
        path: parsed.pathname + parsed.search,
        method: options.method || 'GET',
        headers: options.headers || {},
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          let json = null;
          try {
            json = JSON.parse(data);
          } catch {}
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: data,
            data: json,
          });
        });
      }
    );
    req.on('error', reject);
    if (options.body) req.write(options.body);
    req.end();
  });
}

function extractCookie(headers, name) {
  const setCookie = headers['set-cookie'] || [];
  for (const c of setCookie) {
    if (c.startsWith(`${name}=`)) {
      return c.split(';')[0];
    }
  }
  return null;
}

async function waitForServer(baseUrl, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await httpRequest(`${baseUrl}/api/v1/flags`);
      if (res.statusCode === 200) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Server at ${baseUrl} did not respond within ${timeoutMs}ms`);
}

function startNextServer(port, extraEnv = {}) {
  const nextCli = require.resolve('next/dist/bin/next');
  const child = spawn(process.execPath, [nextCli, 'start', '-p', String(port), '-H', '127.0.0.1'], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      NODE_ENV: 'production',
      KAIROS_DB_DRIVER: 'json',
      KAIROS_ALLOW_JSON_IN_PROD: 'true',
      ADMIN_MASTER_SECRET: 'kairos-test-secret-for-automated-suite',
      KAIROS_WHATSAPP_GROUP_URL: 'https://chat.whatsapp.com/TestInviteCode2027',
      ...extraEnv,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
    shell: false,
  });
  child.stderr.on('data', (chunk) => {
    const text = chunk.toString();
    if (text.trim()) console.error(`[Next stderr:${port}]`, text.trim());
  });
  return child;
}

async function run() {
  console.log('================================================================');
  console.log('  KAIROS 2027 — INDIVIDUAL REGISTRATION & DRIVE SYNC VERIFICATION');
  console.log('================================================================\n');

  let passed = 0;
  let total = 0;
  const check = (name, fn) => {
    total++;
    try {
      fn();
      console.log(`[PASS ${String(total).padStart(2, '0')}] ${name}`);
      passed++;
    } catch (err) {
      console.error(`[FAIL ${String(total).padStart(2, '0')}] ${name}: ${err.message}`);
    }
  };

  // ------------------------------------------------------------------
  // 1. UNIT CHECKS: MIDNIGHT GATE, TEAM LOCK, WHATSAPP NON-EXPOSURE
  // ------------------------------------------------------------------
  check('Midnight unlock logic rejects 11:59:59 PM IST Dec 4 and opens at 12:00:00 AM IST Dec 5', () => {
    const beforeMidnight = new Date('2026-12-04T23:59:59+05:30').getTime();
    const atMidnight = new Date('2026-12-05T00:00:00+05:30').getTime();
    assert.strictEqual(isIndividualRegistrationOpen(beforeMidnight), false);
    assert.strictEqual(isIndividualRegistrationOpen(atMidnight), true);
    const statusBefore = getIndividualRegistrationStatus(beforeMidnight);
    assert.strictEqual(statusBefore.isOpen, false);
    assert.ok(statusBefore.remainingMs > 0);
  });

  check('Team registrations remain locked while individual registration gate exists', () => {
    assert.strictEqual(EVENT_CONFIG.registrationsOpen, false);
  });

  check('WhatsApp invite link is NOT exposed in client bundles (page.tsx / config.ts)', () => {
    const pageSrc = fs.readFileSync(path.join(process.cwd(), 'src/app/register/page.tsx'), 'utf8');
    const cfgSrc = fs.readFileSync(path.join(process.cwd(), 'src/lib/config.ts'), 'utf8');
    assert.ok(!pageSrc.includes('chat.whatsapp.com'), 'register/page.tsx must not hardcode WhatsApp URL');
    assert.ok(!cfgSrc.includes('chat.whatsapp.com'), 'config.ts must not expose WhatsApp URL');
  });

  check('HMAC registration session cookie signs and rejects tampering', () => {
    const token = createRegistrationSessionToken({
      registrationId: 'w-test-123',
      email: 'Test@Sist.Edu',
      fullName: 'Aarav',
      step2Completed: false,
    });
    const decoded = verifyRegistrationSessionToken(token);
    assert.strictEqual(decoded.registrationId, 'w-test-123');
    assert.strictEqual(decoded.email, 'test@sist.edu');
    assert.strictEqual(verifyRegistrationSessionToken(token + 'tamper'), null);
  });

  // Snapshot kairos_store.json before live HTTP tests
  const originalStoreBackup = fs.existsSync(STORE_PATH)
    ? fs.readFileSync(STORE_PATH, 'utf8')
    : null;

  // Start mock Google Apps Script Webhook Server
  const driveRequests = [];
  const mockDriveServer = http.createServer((req, res) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      let parsed = {};
      try {
        parsed = JSON.parse(body);
      } catch {}
      driveRequests.push(parsed);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          success: true,
          folderId: `gdrive-folder-${parsed.registrationId || 'mock'}`,
          folderUrl: `https://drive.google.com/drive/folders/gdrive-folder-${parsed.registrationId || 'mock'}`,
        })
      );
    });
  });

  await new Promise((r) => mockDriveServer.listen(0, '127.0.0.1', r));
  const mockDrivePort = mockDriveServer.address().port;
  const mockWebhookUrl = `http://127.0.0.1:${mockDrivePort}/exec`;

  let lockedServer = null;
  let openServer = null;

  try {
    // ------------------------------------------------------------------
    // 2. TEST PRE-MIDNIGHT LOCK ON LIVE SERVER
    // ------------------------------------------------------------------
    const lockedPort = 3291;
    const futureOpensAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    lockedServer = startNextServer(lockedPort, {
      KAIROS_REGISTRATION_OPENS_AT: futureOpensAt,
      NEXT_PUBLIC_REGISTRATION_OPENS_AT: futureOpensAt,
    });
    await waitForServer(`http://127.0.0.1:${lockedPort}`);

    const lockedRes = await httpRequest(`http://127.0.0.1:${lockedPort}/api/v1/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Pre Midnight Student',
        yearOfStudy: '3rd Year',
        institution: 'Sathyabama IST',
        departmentAndCourse: 'B.E. CSE',
        previousHackathonExperience: 'Yes',
        email: 'premidnight@example.edu',
        phone: '+91 9876543210',
      }),
    });

    total++;
    try {
      assert.strictEqual(lockedRes.statusCode, 403);
      assert.strictEqual(lockedRes.data?.code, 'REGISTRATIONS_LOCKED');
      console.log(`[PASS ${String(total).padStart(2, '0')}] Pre-midnight server enforces 403 REGISTRATIONS_LOCKED`);
      passed++;
    } catch (e) {
      console.error(`[FAIL ${String(total).padStart(2, '0')}] Pre-midnight enforcement:`, lockedRes.data, e.message);
    }

    lockedServer.kill('SIGTERM');
    lockedServer = null;

    // ------------------------------------------------------------------
    // 3. TEST POST-MIDNIGHT OPEN FLOW (STEP 1 -> DRIVE -> STEP 2 -> WHATSAPP)
    // ------------------------------------------------------------------
    const openPort = 3292;
    openServer = startNextServer(openPort, {
      KAIROS_FORCE_INDIVIDUAL_REG_OPEN: 'true',
      NEXT_PUBLIC_FORCE_INDIVIDUAL_REG_OPEN: 'true',
      GOOGLE_SHEET_WEBHOOK_URL: mockWebhookUrl,
    });
    const baseUrl = `http://127.0.0.1:${openPort}`;
    await waitForServer(baseUrl);

    const uniqueEmail = `ind.tester.${Date.now()}@sathyabama.ac.in`;

    // A) Step 2 without Step 1 cookie must return 401
    const unauthStep2 = await httpRequest(`${baseUrl}/api/v1/register/complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        meetupClicked: true,
        awsBuilderClicked: true,
        meetupProfile: 'https://www.meetup.com/members/123456/',
        awsBuilderId: uniqueEmail,
        confirmedMeetup: true,
        confirmedAwsBuilder: true,
      }),
    });

    total++;
    try {
      assert.strictEqual(unauthStep2.statusCode, 401);
      assert.ok(!unauthStep2.body.includes('chat.whatsapp.com'));
      console.log(`[PASS ${String(total).padStart(2, '0')}] Step 2 endpoint blocks bypassing Step 1 (401 STEP1_SESSION_REQUIRED)`);
      passed++;
    } catch (e) {
      console.error(`[FAIL ${String(total).padStart(2, '0')}] Step 2 bypass guard:`, unauthStep2.statusCode, e.message);
    }

    // B) Invalid Step 1 submission (missing experience/phone) -> 400
    const badStep1 = await httpRequest(`${baseUrl}/api/v1/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Incomplete Builder',
        yearOfStudy: '2nd Year',
        institution: 'SIST',
        departmentAndCourse: 'B.Tech AI',
        email: uniqueEmail,
        phone: '123',
      }),
    });

    total++;
    try {
      assert.strictEqual(badStep1.statusCode, 400);
      console.log(`[PASS ${String(total).padStart(2, '0')}] Step 1 rejects incomplete/invalid fields with HTTP 400`);
      passed++;
    } catch (e) {
      console.error(`[FAIL ${String(total).padStart(2, '0')}] Step 1 validation:`, badStep1.statusCode, e.message);
    }

    // C) Valid Step 1 submission -> 201 Created + Drive folder sync + NO WhatsApp leak
    const step1Res = await httpRequest(`${baseUrl}/api/v1/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Ananya Sundaram',
        yearOfStudy: '3rd Year',
        institution: 'Sathyabama Institute of Science and Technology',
        departmentAndCourse: 'B.E. Computer Science & Engineering',
        previousHackathonExperience: 'Yes',
        email: uniqueEmail,
        phone: '+91 98400 11223',
      }),
    });

    const regCookie = extractCookie(step1Res.headers, 'kairos_reg_session');

    total++;
    try {
      assert.strictEqual(step1Res.statusCode, 201);
      assert.strictEqual(step1Res.data?.nextStep, 2);
      assert.ok(regCookie, 'Sets kairos_reg_session HTTP-only cookie');
      assert.ok(!step1Res.body.includes('chat.whatsapp.com'), 'Step 1 never leaks WhatsApp link');
      assert.strictEqual(driveRequests.length, 1);
      assert.strictEqual(driveRequests[0].action, 'step1_create_folder');
      assert.strictEqual(driveRequests[0].previousHackathonExperience, 'Yes');
      assert.strictEqual(driveRequests[0].departmentAndCourse, 'B.E. Computer Science & Engineering');
      console.log(`[PASS ${String(total).padStart(2, '0')}] Step 1 persists all 7 fields, triggers Google Drive folder webhook, and issues cookie`);
      passed++;
    } catch (e) {
      console.error(`[FAIL ${String(total).padStart(2, '0')}] Step 1 flow:`, step1Res.data, driveRequests, e.message);
    }

    // D0) Unauthenticated resume of existing incomplete Step 1 without cookie must return 409
    const unauthResumeRes = await httpRequest(`${baseUrl}/api/v1/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Unauthorized Spoofer',
        yearOfStudy: '3rd Year',
        institution: 'Spoofed College',
        departmentAndCourse: 'Spoofed Dept',
        previousHackathonExperience: 'No',
        email: uniqueEmail,
        phone: '+91 90000 00000',
      }),
    });

    total++;
    try {
      assert.strictEqual(unauthResumeRes.statusCode, 409);
      assert.strictEqual(unauthResumeRes.data?.code, 'EMAIL_ALREADY_REGISTERED');
      console.log(`[PASS ${String(total).padStart(2, '0')}] Unauthenticated POST against existing email is rejected with 409`);
      passed++;
    } catch (e) {
      console.error(`[FAIL ${String(total).padStart(2, '0')}] Unauth resume guard:`, unauthResumeRes.statusCode, unauthResumeRes.data, e.message);
    }

    // D) Authorized resume (with signed kairos_reg_session cookie) returns nextStep: 2
    const resumeRes = await httpRequest(`${baseUrl}/api/v1/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: regCookie,
      },
      body: JSON.stringify({
        fullName: 'Ananya Sundaram',
        yearOfStudy: '3rd Year',
        institution: 'Sathyabama Institute of Science and Technology',
        departmentAndCourse: 'B.E. Computer Science & Engineering',
        previousHackathonExperience: 'Yes',
        email: uniqueEmail,
        phone: '+91 98400 11223',
      }),
    });

    total++;
    try {
      assert.strictEqual(resumeRes.statusCode, 200);
      assert.strictEqual(resumeRes.data?.resumed, true);
      assert.strictEqual(resumeRes.data?.nextStep, 2);
      console.log(`[PASS ${String(total).padStart(2, '0')}] Incomplete Step 1 registrant cleanly resumes into Step 2`);
      passed++;
    } catch (e) {
      console.error(`[FAIL ${String(total).padStart(2, '0')}] Step 1 resume:`, resumeRes.data, e.message);
    }

    // E) Step 2 rejects missing link click or spoofed Meetup URL
    const badStep2 = await httpRequest(`${baseUrl}/api/v1/register/complete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: regCookie,
      },
      body: JSON.stringify({
        meetupClicked: true,
        awsBuilderClicked: true,
        meetupProfile: 'https://evil-phishing.com/meetup',
        awsBuilderId: uniqueEmail,
        confirmedMeetup: true,
        confirmedAwsBuilder: true,
      }),
    });

    total++;
    try {
      assert.strictEqual(badStep2.statusCode, 400);
      assert.ok(!badStep2.body.includes('chat.whatsapp.com'));
      console.log(`[PASS ${String(total).padStart(2, '0')}] Step 2 rejects spoofed external Meetup domain with HTTP 400`);
      passed++;
    } catch (e) {
      console.error(`[FAIL ${String(total).padStart(2, '0')}] Step 2 Meetup validation:`, badStep2.data, e.message);
    }

    // F) Valid Step 2 updates SAME Drive folder & unlocks Step 3 WhatsApp link
    const step2Res = await httpRequest(`${baseUrl}/api/v1/register/complete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: regCookie,
      },
      body: JSON.stringify({
        meetupClicked: true,
        awsBuilderClicked: true,
        meetupProfile: 'https://www.meetup.com/members/98765432/',
        awsBuilderId: uniqueEmail,
        confirmedMeetup: true,
        confirmedAwsBuilder: true,
      }),
    });

    const upgradedCookie = extractCookie(step2Res.headers, 'kairos_reg_session');

    total++;
    try {
      assert.strictEqual(step2Res.statusCode, 200);
      assert.strictEqual(step2Res.data?.nextStep, 3);
      assert.strictEqual(
        step2Res.data?.whatsappUrl,
        'https://chat.whatsapp.com/TestInviteCode2027'
      );
      const lastDrive = driveRequests[driveRequests.length - 1];
      assert.strictEqual(lastDrive.action, 'step2_complete_folder');
      assert.ok(lastDrive.driveFolderId, 'Passes Step 1 Drive Folder ID to update the exact same folder');
      assert.strictEqual(lastDrive.awsBuilderId, uniqueEmail);
      console.log(`[PASS ${String(total).padStart(2, '0')}] Step 2 updates existing Drive folder & reveals WhatsApp group link cleanly`);
      passed++;
    } catch (e) {
      console.error(`[FAIL ${String(total).padStart(2, '0')}] Step 2 completion:`, step2Res.data, e.message);
    }

    // G) Authenticated GET /api/v1/register after Step 2 preserves Step 3 state (both upgraded & Step 1 cookies)
    const getStep3 = await httpRequest(`${baseUrl}/api/v1/register`, {
      method: 'GET',
      headers: { Cookie: upgradedCookie },
    });

    const getStep3LegacyCookie = await httpRequest(`${baseUrl}/api/v1/register`, {
      method: 'GET',
      headers: { Cookie: regCookie },
    });

    total++;
    try {
      assert.strictEqual(getStep3.statusCode, 200);
      assert.strictEqual(getStep3.data?.step, 3);
      assert.ok(getStep3.data?.whatsappUrl?.includes('chat.whatsapp.com'));
      assert.strictEqual(getStep3LegacyCookie.statusCode, 200);
      assert.strictEqual(getStep3LegacyCookie.data?.step, 3);
      assert.ok(getStep3LegacyCookie.data?.whatsappUrl?.includes('chat.whatsapp.com'));
      console.log(`[PASS ${String(total).padStart(2, '0')}] Refreshing on Step 3 preserves verified status and WhatsApp CTA`);
      passed++;
    } catch (e) {
      console.error(`[FAIL ${String(total).padStart(2, '0')}] Step 3 refresh persistence:`, getStep3.data, e.message);
    }

    // G2) Step 2 accepts Meetup display names with spaces and server default WhatsApp fallback when env unset
    const defaultPort = 3293;
    let defaultServer = null;
    try {
      defaultServer = startNextServer(defaultPort, {
        KAIROS_FORCE_INDIVIDUAL_REG_OPEN: 'true',
        NEXT_PUBLIC_FORCE_INDIVIDUAL_REG_OPEN: 'true',
        KAIROS_WHATSAPP_GROUP_URL: '',
        GOOGLE_SHEET_WEBHOOK_URL: mockWebhookUrl,
      });
      const defaultBase = `http://127.0.0.1:${defaultPort}`;
      await waitForServer(defaultBase);

      const spaceEmail = `ind.space.${Date.now()}@sathyabama.ac.in`;
      const s1 = await httpRequest(`${defaultBase}/api/v1/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: 'Lasya Chetana',
          yearOfStudy: '2nd Year',
          institution: 'Sathyabama Institute of Science and Technology',
          departmentAndCourse: 'B.E. CSE',
          previousHackathonExperience: 'No',
          email: spaceEmail,
          phone: '+91 98400 99887',
        }),
      });
      const s1Cookie = extractCookie(s1.headers, 'kairos_reg_session');
      const s2 = await httpRequest(`${defaultBase}/api/v1/register/complete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: s1Cookie },
        body: JSON.stringify({
          meetupClicked: true,
          awsBuilderClicked: true,
          meetupProfile: 'Lasya Chetana',
          awsBuilderId: spaceEmail,
          confirmedMeetup: true,
          confirmedAwsBuilder: true,
        }),
      });
      total++;
      assert.strictEqual(s2.statusCode, 200);
      assert.strictEqual(s2.data?.nextStep, 3);
      assert.ok(
        s2.data?.whatsappUrl?.startsWith('https://chat.whatsapp.com/'),
        'Step 3 must still return valid WhatsApp URL even when KAIROS_WHATSAPP_GROUP_URL env var is unset'
      );
      console.log(`[PASS ${String(total).padStart(2, '0')}] Default WhatsApp invite & Meetup display names work even without KAIROS_WHATSAPP_GROUP_URL env`);
      passed++;
    } finally {
      if (defaultServer && !defaultServer.killed) defaultServer.kill('SIGTERM');
    }

    // H) Duplicate Step 1 attempt with completed email returns 409 & NO WhatsApp link
    const dupCompletedRes = await httpRequest(`${baseUrl}/api/v1/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Another Name',
        yearOfStudy: '3rd Year',
        institution: 'SIST',
        departmentAndCourse: 'B.E. CSE',
        previousHackathonExperience: 'No',
        email: uniqueEmail,
        phone: '+91 98400 11223',
      }),
    });

    total++;
    try {
      assert.strictEqual(dupCompletedRes.statusCode, 409);
      assert.strictEqual(dupCompletedRes.data?.code, 'EMAIL_ALREADY_REGISTERED');
      assert.ok(!dupCompletedRes.body.includes('chat.whatsapp.com'));
      console.log(`[PASS ${String(total).padStart(2, '0')}] Duplicate completed email returns 409 without leaking WhatsApp URL`);
      passed++;
    } catch (e) {
      console.error(`[FAIL ${String(total).padStart(2, '0')}] Duplicate check:`, dupCompletedRes.data, e.message);
    }
  } finally {
    if (lockedServer) lockedServer.kill('SIGTERM');
    if (openServer) openServer.kill('SIGTERM');
    mockDriveServer.close();
    if (originalStoreBackup !== null) {
      fs.writeFileSync(STORE_PATH, originalStoreBackup, 'utf8');
    }
  }

  console.log('\n================================================================');
  console.log(`  INDIVIDUAL REGISTRATION SUITE: ${passed}/${total} TESTS PASSED`);
  console.log('================================================================');
  if (passed !== total) process.exit(1);
}

run().catch((err) => {
  console.error('Fatal test failure:', err);
  process.exit(1);
});
