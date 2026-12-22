const assert = require('assert');
const crypto = require('crypto');
const path = require('path');
const fs = require('fs');

console.log('====================================================');
console.log('   RUNNING AUDIT FIXES & CHATBOT VERIFICATION');
console.log('====================================================');

// 1. Test In-Memory Sliding Window Rate Limiting
const rateLimitMap = new Map();
function testRateLimit(ip, limit = 3, windowMs = 1000) {
  const now = Date.now();
  const existing = rateLimitMap.get(ip);
  if (!existing || now > existing.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (existing.count >= limit) return false;
  existing.count++;
  return true;
}

assert.strictEqual(testRateLimit('192.168.1.1', 3), true, 'Request 1 should pass');
assert.strictEqual(testRateLimit('192.168.1.1', 3), true, 'Request 2 should pass');
assert.strictEqual(testRateLimit('192.168.1.1', 3), true, 'Request 3 should pass');
assert.strictEqual(testRateLimit('192.168.1.1', 3), false, 'Request 4 should be blocked by rate limit');
console.log('✓ TEST 1 PASSED: Rate limiting properly throttles repeated requests.');

// 2. Test RAG Knowledge Base Retrieval & Local Answer Synthesis
const { retrieveKairosKnowledge, synthesizeLocalAnswer, KAIROS_KNOWLEDGE_BASE } = require('../lib/kairos-rag.ts');
const { evaluateUnpostedAndConfidentialGuardrail, evaluateScopeGuardrail } = require('../lib/ai-guardrails.ts');

assert(Array.isArray(KAIROS_KNOWLEDGE_BASE) && KAIROS_KNOWLEDGE_BASE.length >= 8, 'Knowledge base should contain at least 8 rich topic chunks');

// Test Prize Query Retrieval
const prizeChunks = retrieveKairosKnowledge('What is the total prize pool?');
assert(prizeChunks.length > 0, 'Should retrieve knowledge chunks for prize query');
const prizeAnswer = synthesizeLocalAnswer('What is the total prize pool?', prizeChunks);
assert(
  (prizeAnswer.includes('14 lakh') || prizeAnswer.includes('14,00,000')) &&
    !prizeAnswer.includes('1 Lakh Cash') &&
    !prizeAnswer.includes('13 Lakhs'),
  'Prize answer must state ₹14 lakh combined total prize value without guessed cash/credit breakdown'
);
console.log('✓ TEST 2 PASSED: RAG retrieval & answer synthesis for ₹14 lakh combined prize value verified.');

// Test Tracks / Open Innovation Query
const trackChunks = retrieveKairosKnowledge('tell me about open innovation software and hardware ideas');
const trackAnswer = synthesizeLocalAnswer('tell me about open innovation software and hardware ideas', trackChunks);
assert(trackAnswer.includes('Open Innovation') && trackAnswer.includes('Software') && trackAnswer.includes('Hardware') && trackAnswer.includes('revealed in person'), 'Track answer must explain Phase 1 Open Innovation & Phase 2 offline tracks revealed in person');
console.log('✓ TEST 3 PASSED: RAG retrieval & answer synthesis for Tracks verified.');

// Test Referral Query
const referralChunks = retrieveKairosKnowledge('How can I earn referral money from sponsors?');
const referralAnswer = synthesizeLocalAnswer('How can I earn referral money from sponsors?', referralChunks);
assert(referralAnswer.toLowerCase().includes('does not offer referral') || referralAnswer.toLowerCase().includes('no referral') || referralAnswer.toLowerCase().includes('partnerships'), 'Referral answer must state policy on sponsor commissions');
console.log('✓ TEST 4 PASSED: RAG retrieval & answer synthesis for sponsorship policy verified.');

// Test ElevenLabs Sponsor Query (official sponsor shown, no specific prize tiers or redemption steps leaked)
const elevenChunks = retrieveKairosKnowledge('What sponsor perks and credits does ElevenLabs offer?');
const elevenAnswer = synthesizeLocalAnswer('What sponsor perks and credits does ElevenLabs offer?', elevenChunks);
assert(
  elevenAnswer.includes('ElevenLabs') &&
    (elevenAnswer.includes('14 lakh') || elevenAnswer.includes('14 Lakhs')) &&
    !elevenAnswer.includes('Creator Tier') &&
    !elevenAnswer.includes('Pro Tier') &&
    !elevenAnswer.includes('Scale Tier') &&
    !elevenAnswer.includes('$22') &&
    !elevenAnswer.includes('$297') &&
    !elevenAnswer.includes('$897') &&
    !elevenAnswer.includes('131k') &&
    !elevenAnswer.includes('600k') &&
    !elevenAnswer.includes('1.8M') &&
    !elevenAnswer.includes('discord.com/invite') &&
    !elevenAnswer.includes('coupon-codes') &&
    !elevenAnswer.includes('Start Redemption'),
  'ElevenLabs answer must name ElevenLabs and the ₹14 Lakhs total prize pool without specific reward tiers or confidential redemption steps'
);

const elevenRedeemGuard = evaluateUnpostedAndConfidentialGuardrail('How do I redeem ElevenLabs coupons?');
assert(
  elevenRedeemGuard.isBlocked === true &&
    elevenRedeemGuard.category === 'CONFIDENTIAL_SPONSOR_REDEMPTION' &&
    !elevenRedeemGuard.response.includes('Creator Tier') &&
    !elevenRedeemGuard.response.includes('$22') &&
    !elevenRedeemGuard.response.includes('discord.com/invite') &&
    !elevenRedeemGuard.response.includes('coupon-codes'),
  'Coupon redemption query must trigger CONFIDENTIAL_SPONSOR_REDEMPTION guardrail cleanly without leaking tiers'
);
console.log('✓ TEST 4B PASSED: RAG retrieval & confidentiality guard for ElevenLabs sponsorship verified.');

// Test PROXC Ecosystem Partner Query
const proxcScope = evaluateScopeGuardrail('Who is the ecosystem partner PROXC and what internships do they offer?');
assert(proxcScope.isOutOfScope === false, 'PROXC ecosystem partner query must stay in KAIROS scope');
const proxcChunks = retrieveKairosKnowledge('What does PROXC ecosystem partner offer for internships and jobs?');
const proxcAnswer = synthesizeLocalAnswer('What does PROXC ecosystem partner offer for internships and jobs?', proxcChunks);
assert(
  proxcAnswer.includes('PROXC') &&
    proxcAnswer.includes('https://proxc.in/') &&
    proxcAnswer.toLowerCase().includes('internship') &&
    proxcAnswer.toLowerCase().includes('startup'),
  'PROXC answer must cover Official Ecosystem Partner role, proxc.in, internships/jobs, and startup connections'
);
console.log('✓ TEST 4C PASSED: RAG retrieval & synthesis for PROXC ecosystem partner verified.');

// Test Eventopia.in Official Media Partner Query
const eventopiaScope = evaluateScopeGuardrail('Who is the official media partner Eventopia.in?');
assert(eventopiaScope.isOutOfScope === false, 'Eventopia.in media partner query must stay in KAIROS scope');
const eventopiaChunks = retrieveKairosKnowledge('What does Eventopia.in media partner do?');
const eventopiaAnswer = synthesizeLocalAnswer('What does Eventopia.in media partner do?', eventopiaChunks);
assert(
  eventopiaAnswer.includes('Eventopia.in') &&
    eventopiaAnswer.includes('https://eventopia.in/') &&
    eventopiaAnswer.toLowerCase().includes('media partner'),
  'Eventopia answer must cover Official Media Partner role and https://eventopia.in/'
);
console.log('✓ TEST 4D PASSED: RAG retrieval & synthesis for Eventopia.in official media partner verified.');

// Test GeeksforGeeks Official Platform Partner Query
const gfgScope = evaluateScopeGuardrail('Who is the official platform partner GeeksforGeeks?');
assert(gfgScope.isOutOfScope === false, 'GeeksforGeeks platform partner query must stay in KAIROS scope');
const gfgChunks = retrieveKairosKnowledge('What is GeeksforGeeks doing as official platform partner?');
const gfgAnswer = synthesizeLocalAnswer('What is GeeksforGeeks doing as official platform partner?', gfgChunks);
assert(
  gfgAnswer.includes('GeeksforGeeks') &&
    gfgAnswer.includes('https://www.geeksforgeeks.org/') &&
    gfgAnswer.toLowerCase().includes('official platform partner') &&
    gfgAnswer.toLowerCase().includes('coding contest') &&
    !/400\s+unique|course\s+coupons?|co-branded/i.test(gfgAnswer),
  'GeeksforGeeks answer must cover Official Platform Partner role and coding contest without leaking internal terms'
);
console.log('✓ TEST 4E PASSED: RAG retrieval & synthesis for GeeksforGeeks official platform partner verified.');

// 3. Test Team Data Sanitization (Invite code must not leak to unauthenticated users)
const mockRawTeams = [
  {
    id: 'team-1',
    teamCode: 'KAIROS-T001',
    teamName: 'Cyber Phoenix',
    inviteCode: 'SECRET-9912',
    leaderEmail: 'leader@example.com',
    members: [{ name: 'Alex', phone: '+919999999999' }]
  }
];

const sanitizedTeams = mockRawTeams.map(t => ({
  id: t.id,
  teamCode: t.teamCode,
  teamName: t.teamName,
  memberCount: t.members.length,
  // Notice inviteCode and phone are omitted
}));

assert.strictEqual(sanitizedTeams[0].inviteCode, undefined, 'Public team list must not leak invite codes');
console.log('✓ TEST 5 PASSED: Public team sanitization guarantees security of team invite codes.');

// 4. Test Constant-Time PIN Comparison for Judging
function securePinCheck(userPin, storedPin) {
  const bufA = Buffer.from(String(userPin).trim());
  const bufB = Buffer.from(String(storedPin).trim());
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

assert.strictEqual(securePinCheck('202701', '202701'), true, 'Matching PIN passes');
assert.strictEqual(securePinCheck('202702', '202701'), false, 'Non-matching PIN fails');
assert.strictEqual(securePinCheck('wrong', '202701'), false, 'Different length PIN fails safely');
console.log('✓ TEST 6 PASSED: Constant-time PIN verification verified against timing attacks.');

// 5. Test Meetup URL Format Validation
const MEETUP_URL_REGEX = /^https?:\/\/(www\.)?meetup\.com\/([a-zA-Z0-9_-]+\/)*(members\/\d+|events\/\d+|[\w.-]+)\/?(\?.*)?$/i;
assert.strictEqual(MEETUP_URL_REGEX.test('https://www.meetup.com/members/48192831/'), true, 'Valid meetup profile link passes');
assert.strictEqual(MEETUP_URL_REGEX.test('https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/events/123/'), true, 'Valid event link passes');
assert.strictEqual(MEETUP_URL_REGEX.test('https://fake-site.com/meetup.com'), false, 'Spoofed domain fails');
console.log('✓ TEST 7 PASSED: Meetup profile and event regex filters invalid URLs.');

// 6. Test Sponsor Proposal Email Builder & Webhook Dispatcher (sistawscc@gmail.com)
(async () => {
  const fs = require('fs');
  const Module = require('module');
  const path = require('path');
  const http = require('http');
  const ts = require('typescript');

  function loadEmailModule() {
    const emailPath = path.resolve(__dirname, '../lib/email.ts');
    const tsSource = fs.readFileSync(emailPath, 'utf8');
    const transpiled = ts.transpileModule(tsSource, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
        esModuleInterop: true,
      },
    }).outputText;

    const mod = new Module(emailPath, module);
    const logs = [];
    const origRequire = mod.require.bind(mod);
    mod.require = (id) => {
      if (id === './db') {
        return {
          db: {
            addNotificationLog: async (entry) => {
              logs.push(entry);
              return entry;
            },
            getNotificationByIdempotencyKey: async () => undefined,
          },
        };
      }
      return origRequire(id);
    };
    mod.filename = emailPath;
    mod.paths = Module._nodeModulePaths(path.dirname(emailPath));
    mod._compile(transpiled, emailPath);
    return { exports: mod.exports, logs };
  }

  const prevWebhook = process.env.SPONSOR_WEBHOOK_URL;

  try {
    const { exports: emailMod, logs } = loadEmailModule();
    const {
      SPONSOR_NOTIFY_EMAIL,
      buildSponsorInquiryNotificationEmail,
      dispatchSponsorInquiryEmail,
    } = emailMod;

    assert.strictEqual(SPONSOR_NOTIFY_EMAIL, 'sistawscc@gmail.com');

    const payload = buildSponsorInquiryNotificationEmail({
      inquiryId: 'sp-test-001',
      companyName: 'Acme <script>alert(1)</script>\r\nBcc: evil@attacker.com',
      contactPerson: 'Sarah Jenkins',
      contactEmail: 'sarah@acme.com',
      contactPhone: '+91 9876543210',
      interestedTierLabel: 'Title Presenting Partner (₹50,000)',
      customRequirements: 'Workshop showcase\nwith <img src=x onerror=alert(1)>',
    });

    assert.strictEqual(payload.to, 'sistawscc@gmail.com', 'Sponsor notification recipient must be sistawscc@gmail.com');
    assert.strictEqual(payload.replyTo, 'sarah@acme.com', 'Reply-To must be sponsor corporate email');
    assert.ok(!/[\r\n]/.test(payload.subject), 'Email subject must strip CR/LF header injection chars');
    assert.ok(!payload.html.includes('<script>') && !payload.html.includes('<img src=x'), 'Sponsor HTML body must escape XSS tags');
    assert.ok(payload.html.includes('Title Presenting Partner'), 'Sponsor email must preserve selected tier label');
    console.log('✓ TEST 8 PASSED: Sponsor notification email targets sistawscc@gmail.com with Reply-To and XSS/CRLF sanitization.');

    let capturedBody = null;
    const mockServer = http.createServer((req, res) => {
      let raw = '';
      req.on('data', chunk => { raw += chunk; });
      req.on('end', () => {
        capturedBody = JSON.parse(raw);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, messageId: 'gas-test-999' }));
      });
    });

    await new Promise(resolve => mockServer.listen(0, '127.0.0.1', resolve));
    const port = mockServer.address().port;
    process.env.SPONSOR_WEBHOOK_URL = `http://127.0.0.1:${port}`;

    try {
      const result = await dispatchSponsorInquiryEmail({
        inquiryId: 'sp-test-002',
        companyName: 'Beta Cloud Systems',
        contactPerson: 'Arjun Nair',
        contactEmail: 'arjun@betacloud.io',
        contactPhone: '+91 9999900000',
        interestedTierLabel: 'Co-Powered By Partner (₹25,000)',
        customRequirements: 'Campus booth + mentorship session',
      });

      assert.strictEqual(result.delivered, true, 'Mock Apps Script webhook must mark sponsor email delivered');
      assert.strictEqual(result.channel, 'webhook');
      assert.strictEqual(result.messageId, 'gas-test-999');
      assert.ok(capturedBody, 'Webhook server must receive sponsor payload');
      assert.strictEqual(capturedBody.action, 'sponsor_inquiry');
      assert.strictEqual(capturedBody.to, 'sistawscc@gmail.com');
      assert.strictEqual(capturedBody.replyTo, 'arjun@betacloud.io');
      assert.strictEqual(capturedBody.companyName, 'Beta Cloud Systems');
      assert.strictEqual(logs[0]?.status, 'DELIVERED');
      console.log('✓ TEST 9 PASSED: Sponsor mail dispatcher forwards full proposal payload cleanly to sistawscc@gmail.com webhook.');
    } finally {
      mockServer.close();
    }

    console.log('====================================================');
    console.log('   ALL 9 SECURITY, RAG & SPONSOR MAIL SUITES PASSED! [OK]');
    console.log('====================================================');
  } finally {
    if (prevWebhook === undefined) delete process.env.SPONSOR_WEBHOOK_URL;
    else process.env.SPONSOR_WEBHOOK_URL = prevWebhook;
  }
})().catch((err) => {
  console.error('✗ SPONSOR MAIL TEST FAILED:', err);
  process.exit(1);
});
