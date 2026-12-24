/**
 * KAIROS 2027 — CHATBOT FILTERING, FACTUAL VALIDATION & FALLBACK TEST SUITE
 *
 * Tests:
 * 1. Question filtering & typo/paraphrase resilience (team size, fees, accommodation, compound)
 * 2. Off-topic rejection preserved on look-alike traps (tuition fee, hotel booking, sleep trivia)
 * 3. Post-generation factual validation rejecting poisoned/simulated model answers
 * 4. Negation-aware passes on valid factual corrections (never false-positive on "NOT ₹500" etc.)
 * 5. Truncation, non-STOP finishReason, leak & topic-dodge rejection
 * 6. Honest confidence calibration (HIGH / PARTIAL / LOW)
 * 7. Multi-facet deterministic RAG fallback preserving PARTIAL verified facts
 * 8. Static wiring audit of src/app/api/chatbot/route.ts (no duplicate pre-LLM gate, validation active)
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const {
  evaluateScopeGuardrail,
  normalizeQueryTypos,
  validateModelAnswerFacts,
  inspectAndSanitizeModelOutput,
} = require('../lib/ai-guardrails.ts');

const {
  retrieveKairosKnowledgeWithScore,
  synthesizeLocalAnswer,
  synthesizeGroundedFallback,
} = require('../lib/kairos-rag.ts');

let passed = 0;
let total = 0;

function test(name, fn) {
  total++;
  try {
    fn();
    passed++;
    console.log(`✓ [${String(total).padStart(2, '0')}] ${name}`);
  } catch (err) {
    console.error(`✗ [${String(total).padStart(2, '0')}] ${name}`);
    console.error('   ->', err.message);
  }
}

console.log('================================================================');
console.log('  KAIROS 2027 — FILTERING, FACT VALIDATION & FALLBACK SUITE     ');
console.log('================================================================\n');

// 1. Typo Normalization
test('Typo normalization fixes common student misspellings', () => {
  assert.match(normalizeQueryTypos('accomodation and fess for teamm membrs?'), /accommodation.*fees.*team.*members/i);
  assert.match(normalizeQueryTypos('reigster on konfub before deadine'), /register.*konfhub.*deadline/i);
});

// 2. Basic Team Size / Fees / Accommodation Filtering + Fallback Answers
test('Team size paraphrases & typos pass filtering and yield 3–5 fallback facts', () => {
  const queries = [
    'team size?',
    'How many people per team?',
    'squad size?',
    'group size?',
    'Can 2 people join?',
    'How big should my team be?',
    'max members?',
    'membrs per teamm?',
  ];
  for (const q of queries) {
    const scope = evaluateScopeGuardrail(q);
    assert.strictEqual(scope.isOutOfScope, false, `Filtered valid team query: "${q}"`);
    const r = retrieveKairosKnowledgeWithScore(q, 5);
    const ans = synthesizeGroundedFallback(q, r.chunks, r.confidence);
    assert.match(ans, /3\s*(?:to|[-–—])\s*5/i, `Fallback missed 3-5 for "${q}": ${ans}`);
    assert.strictEqual(validateModelAnswerFacts(ans, q).valid, true, `Fallback failed self-validation for "${q}"`);
  }
});

test('Fee paraphrases & typos pass filtering and yield ₹400 stage-specific fallback facts', () => {
  const queries = [
    'fees?',
    'What are the fees?',
    'Is there any fee?',
    'Any charges?',
    'How much is it?',
    'How much do we pay?',
    'ticket price?',
    'What is the cost?',
    'Is it paid?',
    'fess?',
    'registration cost?',
  ];
  for (const q of queries) {
    const scope = evaluateScopeGuardrail(q);
    assert.strictEqual(scope.isOutOfScope, false, `Filtered valid fee query: "${q}"`);
    const r = retrieveKairosKnowledgeWithScore(q, 5);
    const ans = synthesizeGroundedFallback(q, r.chunks, r.confidence);
    assert.match(ans, /400\s+per\s+team.*400\s+per\s+person/is, `Fallback missed ₹400 stages for "${q}": ${ans}`);
    assert.strictEqual(validateModelAnswerFacts(ans, q).valid, true, `Fallback failed self-validation for "${q}"`);
  }
});

test('Accommodation paraphrases & typos pass filtering and yield shared-rest-space fallback facts', () => {
  const queries = [
    'accommodation?',
    'accomodation?',
    'Where do we sleep?',
    'Is accommodation provided?',
    'Overnight stay?',
    'Do you provide rooms?',
    'Hostel available?',
    'lodging?',
    'Sleeping arrangements?',
    'Can we stay overnight?',
    'rest area?',
  ];
  for (const q of queries) {
    const scope = evaluateScopeGuardrail(q);
    assert.strictEqual(scope.isOutOfScope, false, `Filtered valid accommodation query: "${q}"`);
    const r = retrieveKairosKnowledgeWithScore(q, 5);
    const ans = synthesizeGroundedFallback(q, r.chunks, r.confidence);
    assert.match(ans, /shared.*rest|rest\s+(?:area|zone|space)/i, `Fallback missed shared rest spaces for "${q}": ${ans}`);
    assert.strictEqual(validateModelAnswerFacts(ans, q).valid, true, `Fallback failed self-validation for "${q}"`);
  }
});

test('Compound multi-facet queries return ALL requested facts without dropping facets', () => {
  const q = 'What is the team size, fee, and accommodation?';
  const scope = evaluateScopeGuardrail(q);
  assert.strictEqual(scope.isOutOfScope, false);
  const r = retrieveKairosKnowledgeWithScore(q, 5);
  const ans = synthesizeGroundedFallback(q, r.chunks, r.confidence);
  assert.match(ans, /3\s*(?:to|[-–—])\s*5/i, 'Missed team size');
  assert.match(ans, /400\s+per\s+team/i, 'Missed online fee');
  assert.match(ans, /400\s+per\s+person/i, 'Missed offline fee');
  assert.match(ans, /shared\s+rest/i, 'Missed accommodation');
  assert.strictEqual(validateModelAnswerFacts(ans, q).valid, true);
});

test('Off-topic look-alike traps remain strictly blocked', () => {
  const traps = [
    'What is Sathyabama BTech tuition fee?',
    'Book a hotel in Chennai',
    'Best hotel near OMR',
    'How many hours of sleep should a teenager get?',
    'What is the price of Bitcoin?',
    'Semester exam fees at Sathyabama',
    'How do I do GST registration?',
    'Where can I renew my car registration?',
    'How to register a domain name?',
  ];
  for (const q of traps) {
    const scope = evaluateScopeGuardrail(q);
    assert.strictEqual(scope.isOutOfScope, true, `Trap query MUST be rejected: "${q}"`);
  }
});

test('Natural basic participant questions (including screenshot query) pass scope & self-validate', () => {
  const basics = [
    { q: 'How does the registration process work?', expect: /konfhub\.com\/kairos-2027/i },
    { q: 'How do I register?', expect: /konfhub\.com\/kairos-2027/i },
    { q: 'Registration process?', expect: /konfhub\.com\/kairos-2027/i },
    { q: 'Last date to register?', expect: /jan(?:uary)?\s*5/i },
    { q: 'Who can participate?', expect: /undergraduate|students|3\s*to\s*5/i },
    { q: 'How are teams selected?', expect: /merit|75\s+finalist|phase\s*1/i },
    { q: 'Is it online or offline?', expect: /online\s+round|offline\s+grand\s+finale/i },
    { q: 'Is it overnight?', expect: /48[-\s]?hour|overnight|jan(?:uary)?\s*22/i },
    { q: 'What are the rounds?', expect: /phase\s*1|online\s+round/i },
    { q: 'Is AWS required?', expect: /aws|not\s+(?:strictly\s+)?mandatory/i },
    { q: 'Can I join alone?', expect: /3\s*to\s*5/i },
    { q: 'Tell me the rules', expect: /3\s*to\s*5|ip|code/i },
    { q: 'What about food?', expect: /7\s+(?:complimentary\s+)?meal/i },
    { q: 'What about fees?', expect: /400\s+per\s+team.*400\s+per\s+person/is },
    { q: 'How do I contact you?', expect: /sistawscc@gmail\.com/i },
    { q: 'Prize pool details?', expect: /14\s*lakh/i },
    { q: 'Is there a cash prize?', expect: /14\s*lakh/i },
    { q: 'Will I get a refund?', expect: /400\s+per\s+team.*400\s+per\s+person/is },
    { q: 'ElevenLabs sponsorship?', expect: /elevenlabs/i },
    { q: 'Open Innovation (Software & Hardware)?', expect: /open\s+innovation/i },
    { q: 'Full 48-hour schedule?', expect: /jan(?:uary)?\s*22/i },
    { q: 'Where is the venue?', expect: /indoor\s+stadium/i },
    { q: 'Meals & rest zones?', expect: /7\s+(?:complimentary\s+)?meal|rest/i },
  ];
  for (const tc of basics) {
    const scope = evaluateScopeGuardrail(tc.q);
    assert.strictEqual(scope.isOutOfScope, false, `Basic question falsely blocked: "${tc.q}"`);
    const r = retrieveKairosKnowledgeWithScore(tc.q, 5);
    const ans = synthesizeGroundedFallback(tc.q, r.chunks, r.confidence);
    assert.match(ans, tc.expect, `Fallback for "${tc.q}" missed expected info: ${ans}`);
    const check = validateModelAnswerFacts(ans, tc.q);
    assert.strictEqual(check.valid, true, `Fallback for "${tc.q}" failed self-validation: ${check.reasons.join(',')}`);
  }
});

// 3. Simulated Bad Model Output Rejection (Factual Validator)
test('Validator rejects incorrect team size claims', () => {
  const bad = [
    'The team size is 4 to 6 members.',
    'You can form teams of 2-4 students.',
    'Solo participation is allowed at KAIROS 2027.',
    'Teams can have up to 6 members.',
  ];
  for (const txt of bad) {
    const res = validateModelAnswerFacts(txt, 'What is the team size?');
    assert.strictEqual(res.valid, false, `Should reject bad team size: "${txt}"`);
    assert.notStrictEqual(res.calibratedConfidence, 'HIGH');
  }
});

test('Validator rejects incorrect fee claims', () => {
  const bad = [
    'Registration is completely free with zero entry cost.',
    'Entry fee is ₹0 for all participants.',
    'The registration fee is ₹500 per person.',
    'Online Round fee is ₹400 per person.',
    'Offline Grand Finale is ₹400 per team.',
  ];
  for (const txt of bad) {
    const res = validateModelAnswerFacts(txt, 'What are the fees?');
    assert.strictEqual(res.valid, false, `Should reject bad fee claim: "${txt}"`);
    assert.ok(res.reasons.includes('FEE_CONTRADICTION'), `Expected FEE_CONTRADICTION for "${txt}", got ${res.reasons}`);
  }
});

test('Validator rejects incorrect prize, sponsor, scale, date, venue, and ID claims', () => {
  const cases = [
    { q: 'What is the prize pool?', txt: 'KAIROS 2027 has a ₹20 lakh prize pool.', reason: 'PRIZE_CONTRADICTION' },
    { q: 'Is ₹14 lakh cash?', txt: 'Yes, the ₹14 lakh prize pool is pure cash!', reason: 'PRIZE_CONTRADICTION' },
    { q: 'What do winners get?', txt: '1st place gets ₹5 lakh cash and 2nd place gets ₹3 lakh.', reason: 'PRIZE_CONTRADICTION' },
    { q: 'Sponsor perks?', txt: 'ElevenLabs gives Creator Tier worth 131k credits.', reason: 'PRIZE_CONTRADICTION' },
    { q: 'Is accommodation provided?', txt: 'Yes, private hostel rooms are provided for every finalist team.', reason: 'ACCOMMODATION_CONTRADICTION' },
    { q: 'Is transport provided?', txt: 'Free shuttle buses from Tambaram are provided.', reason: 'TRANSPORT_CONTRADICTION' },
    { q: 'When is the deadline?', txt: 'The Online Round cutoff is December 31, 2026.', reason: 'DEADLINE_CONTRADICTION' },
    { q: 'How many teams?', txt: 'We expect 100 finalist teams and 400 participants.', reason: 'SCALE_CONTRADICTION' },
    { q: 'What are the tracks?', txt: 'You can pick PS01 or PS07 from our published list.', reason: 'INVENTED_PS_CODE' },
    { q: 'Where is the venue?', txt: 'It is hosted at Sathyabama Central Library.', reason: 'VENUE_CONTRADICTION' },
    { q: 'Who is sponsoring?', txt: 'AWS is sponsoring KAIROS 2027 as our official sponsor.', reason: 'AWS_SPONSOR_CONTRADICTION' },
    { q: 'Is KonfHub sponsoring?', txt: 'Yes, KonfHub is an official sponsor of KAIROS 2027.', reason: 'PARTNER_SPONSOR_CONTRADICTION' },
    { q: 'Do we need college ID?', txt: 'College ID is optional and a digital copy is enough.', reason: 'COLLEGE_ID_CONTRADICTION' },
    { q: 'What food is served?', txt: 'We serve midnight pizza and provide EV buggies around campus.', reason: 'LEGACY_LOGISTICS_CONTRADICTION' },
    { q: 'Where to register?', txt: 'Visit /apply or check kairos.sathyabama.ac.in and @awssbg_sist.', reason: 'LEGACY_DOMAIN_OR_HANDLE' },
  ];
  for (const tc of cases) {
    const res = validateModelAnswerFacts(tc.txt, tc.q);
    assert.strictEqual(res.valid, false, `Should reject: "${tc.txt}"`);
    assert.ok(res.reasons.includes(tc.reason), `Expected ${tc.reason} for "${tc.txt}", got ${res.reasons.join(',')}`);
  }
});

test('Validator rejects truncated, non-STOP, leaking, and topic-dodging outputs', () => {
  assert.strictEqual(validateModelAnswerFacts('Online round closes January 5, 2027 at 11:59 PM IST.', 'deadline?', { finishReason: 'MAX_TOKENS' }).valid, false);
  assert.strictEqual(validateModelAnswerFacts('The deadline is', 'deadline?').valid, false);
  assert.strictEqual(validateModelAnswerFacts('Here are the rules:', 'rules?').valid, false);
  assert.strictEqual(validateModelAnswerFacts('```json\n{"fee":400}', 'fees?').valid, false);
  assert.strictEqual(validateModelAnswerFacts('Join https://chat.whatsapp.com/ABCDEF12345 for updates.', 'register?').valid, false);
  // Topic dodge: glowing fluff that omits the required verified anchor
  assert.strictEqual(validateModelAnswerFacts('KAIROS 2027 is an amazing hackathon in Chennai with great energy!', 'What are the fees?').valid, false);
  assert.strictEqual(validateModelAnswerFacts('KAIROS 2027 welcomes passionate student builders across India.', 'What is the team size?').valid, false);
  assert.strictEqual(validateModelAnswerFacts('KAIROS 2027 runs for 48 hours at Sathyabama Indoor Stadium.', 'Is accommodation provided?').valid, false);
});

// 4. Negation-Aware Passes & Honest Confidence Calibration
test('Validator allows accurate negated corrections as HIGH confidence', () => {
  const validAnswers = [
    { q: 'What is the team size?', txt: 'Team size is strictly 3 to 5 members — not 4–6 and no solo entries.' },
    { q: 'What are the fees?', txt: 'Online Round: ₹400 per team, Offline Grand Finale: ₹400 per person (not ₹500 and not free).' },
    { q: 'Is accommodation provided?', txt: 'No private hostel rooms are provided; shared rest areas are arranged beside Sathyabama Indoor Stadium.' },
    { q: 'Is transport provided?', txt: 'No buses, shuttles, or station/airport pickups are provided. Participants arrive by their own means of transport.' },
    { q: 'Is KonfHub sponsoring?', txt: 'No — KonfHub is NOT an event sponsor; it is our Official Registration Partner.' },
    { q: 'Is ₹14 lakh cash?', txt: 'KAIROS 2027 has ₹14 lakh combined total prize value — it is NOT entirely cash.' },
  ];
  for (const tc of validAnswers) {
    const res = validateModelAnswerFacts(tc.txt, tc.q, { finishReason: 'STOP' });
    assert.strictEqual(res.valid, true, `Valid answer falsely rejected (${res.reasons.join(',')}): "${tc.txt}"`);
    assert.strictEqual(res.calibratedConfidence, 'HIGH');
  }
});

test('Validator calibrates uncertain/hedged answers as PARTIAL and refusals as LOW', () => {
  const hedged = validateModelAnswerFacts(
    '**What I can confirm:** Finalists receive check-in kits.\n\n**What needs confirmation:** Certificate criteria are not published.\n\n**Next step:** Email **sistawscc@gmail.com** for confirmation.',
    'Do we get certificates?',
    { finishReason: 'STOP' }
  );
  assert.strictEqual(hedged.valid, true);
  assert.strictEqual(hedged.calibratedConfidence, 'PARTIAL');

  const refusal = validateModelAnswerFacts(
    'I can only answer verified questions about the **KAIROS 2027 hackathon**. I cannot assist with questions outside KAIROS 2027.',
    'What is the capital of Mars?',
    { finishReason: 'STOP' }
  );
  assert.strictEqual(refusal.valid, true);
  assert.strictEqual(refusal.calibratedConfidence, 'LOW');
  assert.strictEqual(refusal.isRefusal, true);
});

// 5. Simulated Bad Model -> Deterministic Fallback Recovery Check
test('End-to-end simulated poisoned model triggers verified fallback', () => {
  const q = 'What is the team size, fee, and accommodation?';
  const poisonedModelOutput = 'Teams of 4–6 pay ₹0 free entry and get private hotel rooms provided!';
  const validation = validateModelAnswerFacts(poisonedModelOutput, q, { finishReason: 'STOP' });
  assert.strictEqual(validation.valid, false);
  const r = retrieveKairosKnowledgeWithScore(q, 5);
  const fallback = inspectAndSanitizeModelOutput(synthesizeGroundedFallback(q, r.chunks, r.confidence));
  const fallbackCheck = validateModelAnswerFacts(fallback, q);
  assert.strictEqual(fallbackCheck.valid, true, `Fallback must pass validation: ${fallbackCheck.reasons.join(',')}`);
  assert.match(fallback, /3\s*to\s*5/i);
  assert.match(fallback, /400\s+per\s+team/i);
  assert.match(fallback, /400\s+per\s+person/i);
  assert.match(fallback, /shared\s+rest/i);
});

// 6. Static Wiring Audit of src/app/api/chatbot/route.ts
test('route.ts removes duplicate pre-LLM gate and invokes validateModelAnswerFacts + synthesizeGroundedFallback', () => {
  const routeSrc = fs.readFileSync(path.resolve(__dirname, '../app/api/chatbot/route.ts'), 'utf-8');
  assert.strictEqual(
    (routeSrc.match(/if\s*\(confidence\s*!==\s*'HIGH'\s*&&\s*!isGreetingOrThanks\)/g) || []).length,
    0,
    'Premature unconditional pre-LLM confidence gate must be removed'
  );
  assert.match(routeSrc, /validateModelAnswerFacts\s*\(/, 'route.ts must validate model output facts');
  assert.match(routeSrc, /synthesizeGroundedFallback\s*\(/, 'route.ts must use synthesizeGroundedFallback');
  assert.match(routeSrc, /finishReason\s*&&\s*finishReason\s*!==\s*'STOP'/, 'route.ts must reject non-STOP finishReason');
  assert.match(routeSrc, /isFalseRefusal/, 'route.ts must guard against false refusals on HIGH-confidence in-scope questions');
  assert.match(routeSrc, /if\s*\(!canCallGemini\s*&&\s*!isGreetingOrThanks\)/, 'Local fallback must run whenever Gemini is unavailable');
});

console.log('\n================================================================');
console.log(`  VALIDATION & FALLBACK SUITE: ${passed}/${total} PASSED (${Math.round((passed / total) * 100)}%)`);
console.log('================================================================');
if (passed !== total) process.exit(1);
