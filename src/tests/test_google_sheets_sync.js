const assert = require('assert');
const { syncRegistrationToGoogleSheets } = require('../lib/google_sheets.ts');

async function runTests() {
  console.log('====================================================');
  console.log('   RUNNING GOOGLE SHEETS & DRIVE SYNC VALIDATION');
  console.log('====================================================');

  // Test 1: Graceful skip when no webhook URL configured
  delete process.env.GOOGLE_SHEET_WEBHOOK_URL;
  delete process.env.GOOGLE_DRIVE_WEBHOOK_URL;

  const resultSkipped = await syncRegistrationToGoogleSheets({
    fullName: 'Test Builder',
    email: 'builder@example.com',
    preferredTrack: 'Agentic AI & Next-Gen Cloud'
  });

  assert.strictEqual(resultSkipped.success, true);
  assert.strictEqual(resultSkipped.skipped, true);
  console.log('✓ TEST 1 PASSED: Graceful skip when webhook URL is not configured.');

  // Test 2: Handles non-http URLs safely
  process.env.GOOGLE_SHEET_WEBHOOK_URL = 'invalid-url';
  const resultInvalid = await syncRegistrationToGoogleSheets({
    fullName: 'Invalid URL Tester',
    email: 'tester@example.com'
  });
  assert.strictEqual(resultInvalid.success, true);
  assert.strictEqual(resultInvalid.skipped, true);
  console.log('✓ TEST 2 PASSED: Safely skips non-HTTP webhook URLs.');

  console.log('====================================================');
  console.log('   ALL GOOGLE SHEETS SYNC TESTS PASSED! [OK]');
  console.log('====================================================');
}

runTests().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
