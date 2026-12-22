/**
 * KAIROS 2027 — SEO, AEO, GEO & AUTHORITATIVE EVENT FACTS VALIDATION SUITE
 *
 * Validates:
 * 1. Single source of truth (`src/lib/config.ts`) facts & Asia/Kolkata dates
 * 2. Zero obsolete/contradictory claims across public source, llms.txt & README.md
 * 3. Live SSR metadata (unique title, unique description, canonical, OG, Twitter, no meta keywords)
 * 4. Structured data JSON-LD validity (WebSite, Organization, Event, Place, BreadcrumbList, FAQPage, AboutPage, Article)
 * 5. robots.txt, sitemap.xml (distinct genuine lastmod dates, no private routes), llms.txt
 * 6. Redirects (/tracks/ps01 -> /tracks), 404 handling, broken internal links & accessibility basics
 *
 * Usage:
 *   node src/tests/validate_seo_and_facts.js          (static + live SSR against built .next server)
 *   node src/tests/validate_seo_and_facts.js --static (static source checks only)
 */

const assert = require('assert');
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');
const ts = require('typescript');
const Module = require('module');

const ROOT = process.cwd();
const STATIC_ONLY = process.argv.includes('--static');
const PORT = 3297;
const BASE_URL = `http://127.0.0.1:${PORT}`;

function loadTsModule(relPath) {
  const fullPath = path.join(ROOT, relPath);
  const src = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  }).outputText;

  const mod = new Module(fullPath, module);
  const origRequire = mod.require.bind(mod);
  mod.require = (id) => {
    if (id.startsWith('@/')) {
      const target = path.join(ROOT, 'src', id.slice(2));
      const tsFile = target.endsWith('.ts') ? target : `${target}.ts`;
      if (fs.existsSync(tsFile)) return loadTsModule(path.relative(ROOT, tsFile));
    }
    if (id.startsWith('./') || id.startsWith('../')) {
      const resolved = path.resolve(path.dirname(fullPath), id);
      const tsFile = resolved.endsWith('.ts') ? resolved : `${resolved}.ts`;
      if (fs.existsSync(tsFile)) return loadTsModule(path.relative(ROOT, tsFile));
    }
    return origRequire(id);
  };
  mod.filename = fullPath;
  mod.paths = Module._nodeModulePaths(path.dirname(fullPath));
  mod._compile(transpiled, fullPath);
  return mod.exports;
}

function collectFiles(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full, exts));
    } else if (exts.includes(path.extname(entry.name))) {
      results.push(full);
    }
  }
  return results;
}

function runStaticChecks() {
  console.log('--- [1/2] Static Single-Source-of-Truth & Content Consistency Checks ---');
  const config = loadTsModule('src/lib/config.ts');
  const indexnow = loadTsModule('src/lib/indexnow.ts');
  const {
    EVENT_CONFIG,
    ELEVENLABS_SPONSOR,
    KONFHUB_PARTNER,
    FAQS,
    AUTHORITATIVE_PRIZE_DESCRIPTION,
  } = config;

  // Authoritative dates (Asia/Kolkata +05:30)
  assert.strictEqual(EVENT_CONFIG.dates.timezone, 'Asia/Kolkata');
  assert.ok(EVENT_CONFIG.dates.qualifierStartDate.startsWith('2026-12-05') && EVENT_CONFIG.dates.qualifierStartDate.endsWith('+05:30'));
  assert.strictEqual(EVENT_CONFIG.dates.onlineRoundDeadline, '2027-01-05T23:59:00+05:30');
  assert.strictEqual(EVENT_CONFIG.dates.checkInDate, '2027-01-22T09:30:00+05:30');
  assert.strictEqual(EVENT_CONFIG.dates.startDate, '2027-01-22T12:15:00+05:30');
  assert.strictEqual(EVENT_CONFIG.dates.codeFreezeDate, '2027-01-24T12:15:00+05:30');
  const buildHours =
    (new Date(EVENT_CONFIG.dates.codeFreezeDate).getTime() -
      new Date(EVENT_CONFIG.dates.startDate).getTime()) /
    (1000 * 60 * 60);
  assert.strictEqual(buildHours, 48, `48-hour competition clock must be exactly 48 hours, got ${buildHours}`);
  assert.ok(
    new Date(EVENT_CONFIG.dates.endDate).getTime() > new Date(EVENT_CONFIG.dates.codeFreezeDate).getTime(),
    'Valedictory/end date must occur after 48-hour competition clock ends'
  );

  // Capacity, team size, fees, prize, sponsor, partner, coordinates
  assert.strictEqual(EVENT_CONFIG.scale.maxTeams, 75);
  assert.strictEqual(EVENT_CONFIG.scale.teamSizeMin, 3);
  assert.strictEqual(EVENT_CONFIG.scale.teamSizeMax, 5);
  assert.strictEqual(EVENT_CONFIG.scale.finalistBuildersMin, 225);
  assert.strictEqual(EVENT_CONFIG.scale.finalistBuildersMax, 375);
  assert.strictEqual(EVENT_CONFIG.scale.onlineSemiFinalists, undefined, 'No 250-team semi-finalist category permitted');
  assert.strictEqual(EVENT_CONFIG.fees.onlineRound.amountInr, 400);
  assert.strictEqual(EVENT_CONFIG.fees.onlineRound.unit, 'per team');
  assert.strictEqual(EVENT_CONFIG.fees.offlineRound.amountInr, 400);
  assert.strictEqual(EVENT_CONFIG.fees.offlineRound.unit, 'per person');
  assert.strictEqual(EVENT_CONFIG.scale.totalPrizeValueInr, 1400000);
  assert.ok(AUTHORITATIVE_PRIZE_DESCRIPTION.includes('₹14 lakh'));
  assert.ok(AUTHORITATIVE_PRIZE_DESCRIPTION.includes('cash prizes') && AUTHORITATIVE_PRIZE_DESCRIPTION.includes('technology credits') && AUTHORITATIVE_PRIZE_DESCRIPTION.includes('sponsor rewards'));
  assert.strictEqual(ELEVENLABS_SPONSOR.name, 'ElevenLabs');
  assert.strictEqual(KONFHUB_PARTNER.name, 'KonfHub');
  assert.strictEqual(EVENT_CONFIG.competition.stageCount, 2);
  assert.strictEqual(EVENT_CONFIG.competition.offlineRound.tracksDisclosed, false);
  assert.strictEqual(EVENT_CONFIG.venue.latitude, 12.8711842);
  assert.strictEqual(EVENT_CONFIG.venue.longitude, 80.2206614);
  assert.ok(/not a corporate sponsor/i.test(EVENT_CONFIG.disclaimer.aws));
  assert.ok(FAQS.length >= 24, `Expected at least 24 AEO FAQs, got ${FAQS.length}`);
  console.log(`[PASS] EVENT_CONFIG & ${FAQS.length} AEO FAQs match all authoritative specifications`);

  // Verify sitemap routes have distinct genuine lastModified dates (no dynamic build timestamp)
  const routes = indexnow.getPublicSeoRoutes();
  const routePaths = routes.map((r) => r.path);
  for (const required of ['/', '/about', '/register', '/tracks', '/schedule', '/venue', '/updates', '/rules', '/sponsors', '/press', '/archive', '/archive/2027']) {
    assert.ok(routePaths.includes(required), `Missing required route in sitemap SSOT: ${required}`);
  }
  const uniqueDates = new Set(routes.map((r) => r.lastModified));
  assert.ok(uniqueDates.size >= 2, 'Sitemap routes should have genuine per-route lastModified dates, not one shared dynamic timestamp');
  for (const r of routes) {
    assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(r.lastModified), `Invalid lastModified date for ${r.path}: ${r.lastModified}`);
    assert.ok(!/^\/(admin|portal|api)(\/|$)/.test(r.path), `Private route leaked into sitemap SSOT: ${r.path}`);
  }
  console.log(`[PASS] Sitemap SSOT (${routes.length} public routes) uses genuine ISO modification dates and excludes private paths`);

  // Scan public-facing UI/page/config/doc files for obsolete/contradictory claims
  // (exclude API route system prompts that intentionally list forbidden terms as negative guardrails)
  const scanFiles = [
    ...collectFiles(path.join(ROOT, 'src', 'app'), ['.ts', '.tsx']).filter(
      (f) => !f.includes(`${path.sep}api${path.sep}`)
    ),
    ...collectFiles(path.join(ROOT, 'src', 'components'), ['.ts', '.tsx']),
    path.join(ROOT, 'src', 'lib', 'config.ts'),
    path.join(ROOT, 'src', 'lib', 'problem-statements.ts'),
    path.join(ROOT, 'src', 'lib', 'ics.ts'),
    path.join(ROOT, 'public', 'llms.txt'),
    path.join(ROOT, 'README.md'),
  ];

  const forbiddenPatterns = [
    { name: '100 finalist teams', re: /\b100\s+(?:finalist\s+)?teams\b/i },
    { name: 'Top 250 / 250 semi-finalist claims', re: /Top\s+250|250\s+Semi-Finalist/i },
    { name: '300-500 finalists', re: /300\s*[-–]\s*500\s+(?:on-campus\s+)?finalist/i },
    { name: '₹1.75 lakh proposed cash pool', re: /1,75,000|1\.75\s*lakh/i },
    { name: 'old 11:30 AM start time', re: /11:30\s*AM\s*IST\s*Fri/i },
    { name: 'five technical tracks', re: /five\s+technical\s+tracks/i },
    { name: '₹14 lakh IN CASH claim', re: /₹\s*14\s*(?:lakh|lakhs)\s+in\s+cash|14,00,000\s+in\s+cash/i },
    { name: '2,000+ expected applicants', re: /2,?000\+\s*expected/i },
    { name: 'old campus-wide coordinates (12.8731 / 80.2209)', re: /12\.8731|80\.2209/ },
    { name: 'unsupported India\'s Flagship superlative', re: /India['’]s\s+Flagship/i },
    { name: 'single unified problem statement phrasing', re: /Single Unified Problem Statement|one unified problem statement/i },
    { name: 'exposed admin secret assignment', re: /ADMIN_MASTER_SECRET\s*=\s*(?!\[REDACTED\]|your-)/i },
    { name: 'legacy Track Champions claim', re: /Track Champions/i },
  ];

  for (const filePath of scanFiles) {
    const content = fs.readFileSync(filePath, 'utf8');
    const rel = path.relative(ROOT, filePath);
    for (const rule of forbiddenPatterns) {
      assert.ok(!rule.re.test(content), `Forbidden obsolete claim [${rule.name}] found in ${rel}`);
    }
  }
  console.log(`[PASS] Scanned ${scanFiles.length} public source/doc files — zero obsolete or contradictory event claims`);

  // Check llms.txt & README.md explicitly contain core authoritative facts
  const llmsTxt = fs.readFileSync(path.join(ROOT, 'public', 'llms.txt'), 'utf8');
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  for (const [label, doc] of [['public/llms.txt', llmsTxt], ['README.md', readme]]) {
    const plain = doc.replace(/\*/g, '').toLowerCase();
    for (const token of [
      'KAIROS 2027',
      'Sathyabama Indoor Stadium',
      'January 5, 2027',
      '11:59 PM IST',
      '9:30 AM IST',
      '12:15 PM IST',
      '₹400 per team',
      '₹400 per person',
      '₹14',
      'ElevenLabs',
      'KonfHub',
      'https://konfhub.com/kairos-2027',
      'not a corporate',
    ]) {
      assert.ok(plain.includes(token.toLowerCase()), `${label} missing required fact: "${token}"`);
    }
  }
  console.log('[PASS] public/llms.txt and README.md contain all required authoritative facts & disclaimer');
}

function httpReq(url) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(url);
    const req = http.request(
      { hostname: parsed.hostname, port: parsed.port, path: parsed.pathname + parsed.search, method: 'GET', timeout: 10000 },
      (res) => {
        let body = '';
        res.on('data', (c) => (body += c));
        res.on('end', () => resolve({ statusCode: res.statusCode, headers: res.headers, body }));
      }
    );
    req.on('error', reject);
    req.on('timeout', () => req.destroy(new Error(`Timeout: ${url}`)));
    req.end();
  });
}

async function waitForReady(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await httpReq(`${url}/api/health`);
      if (res.statusCode === 200) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 350));
  }
  throw new Error(`Next server did not become ready at ${url}`);
}

function extractTag(html, regex) {
  const m = html.match(regex);
  return m ? m[1].trim() : '';
}

function extractJsonLdBlocks(html) {
  const blocks = [];
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    blocks.push(JSON.parse(m[1]));
  }
  return blocks;
}

async function runLiveChecks() {
  console.log('\n--- [2/2] Live SSR SEO, Structured Data, Routes, Links & Accessibility Checks ---');
  const tmpDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'kairos-seo-test-'));
  const storeSrc = path.join(ROOT, 'data', 'kairos_store.json');
  if (fs.existsSync(storeSrc)) fs.copyFileSync(storeSrc, path.join(tmpDataDir, 'kairos_store.json'));

  const nextCli = require.resolve('next/dist/bin/next');
  const server = spawn(process.execPath, [nextCli, 'start', '-p', String(PORT), '-H', '127.0.0.1'], {
    cwd: ROOT,
    env: {
      ...process.env,
      NODE_ENV: 'production',
      KAIROS_DB_DRIVER: 'json',
      KAIROS_ALLOW_JSON_IN_PROD: 'true',
      KAIROS_DATA_DIR: tmpDataDir,
      ADMIN_MASTER_SECRET: 'kairos-seo-suite-master-secret-2027',
      SESSION_SECRET: 'kairos-seo-suite-session-secret-2027',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
    shell: false,
  });

  try {
    await waitForReady(BASE_URL);

    const routes = [
      '/',
      '/about',
      '/register',
      '/tracks',
      '/schedule',
      '/venue',
      '/updates',
      '/rules',
      '/sponsors',
      '/press',
      '/archive',
      '/archive/2027',
    ];

    const titles = new Map();
    const descriptions = new Map();
    const discoveredInternalLinks = new Set();

    for (const route of routes) {
      const res = await httpReq(`${BASE_URL}${route}`);
      assert.strictEqual(res.statusCode, 200, `${route} expected 200, got ${res.statusCode}`);
      const html = res.body;

      // HTML lang & zero meta keywords
      assert.ok(/<html[^>]+lang="en"/i.test(html), `${route} missing <html lang="en">`);
      assert.ok(!/<meta[^>]+name=["']keywords["']/i.test(html), `${route} must not emit legacy <meta name="keywords">`);

      // Unique title, description, canonical, OG & Twitter tags
      const title = extractTag(html, /<title>([^<]+)<\/title>/i);
      const desc = extractTag(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
      const canonical = extractTag(html, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
      assert.ok(title.length > 10, `${route} missing meaningful <title>`);
      assert.ok(desc.length > 40, `${route} missing meaningful meta description`);
      assert.ok(canonical.startsWith('https://www.kairos2027.in'), `${route} invalid canonical: ${canonical}`);
      assert.ok(!titles.has(title), `Duplicate <title> on ${route} and ${titles.get(title)}: "${title}"`);
      assert.ok(!descriptions.has(desc), `Duplicate meta description on ${route} and ${descriptions.get(desc)}`);
      titles.set(title, route);
      descriptions.set(desc, route);

      assert.ok(/property=["']og:title["']/i.test(html), `${route} missing og:title`);
      assert.ok(/property=["']og:description["']/i.test(html), `${route} missing og:description`);
      assert.ok(/property=["']og:image["']/i.test(html), `${route} missing og:image`);
      assert.ok(/name=["']twitter:card["']/i.test(html), `${route} missing twitter:card`);

      // Accessibility: exactly 1 H1, all <img> have alt attribute
      const h1Matches = html.match(/<h1\b[^>]*>/gi) || [];
      assert.strictEqual(h1Matches.length, 1, `${route} expected exactly 1 <h1>, found ${h1Matches.length}`);
      const imgTags = html.match(/<img\b[^>]*>/gi) || [];
      for (const img of imgTags) {
        assert.ok(/\balt=/i.test(img), `${route} has <img> missing alt attribute: ${img.slice(0, 80)}`);
      }

      // JSON-LD parsing & schema integrity
      const jsonLd = extractJsonLdBlocks(html);
      assert.ok(jsonLd.length >= 2, `${route} expected at least 2 JSON-LD blocks, found ${jsonLd.length}`);

      if (route === '/') {
        const eventNode = jsonLd.find((n) => n['@type'] === 'Event');
        assert.ok(eventNode, 'Homepage missing Event JSON-LD');
        assert.strictEqual(eventNode.organizer['@id'], 'https://www.kairos2027.in/#organization');
        assert.ok(eventNode.sponsor.some((s) => s.name === 'ElevenLabs'), 'Event.sponsor must include ElevenLabs');
        assert.ok(!eventNode.sponsor.some((s) => /konfhub|proxc|eventopia|geeksforgeeks|gfg/i.test(s.name)), 'Event.sponsor must NOT include non-sponsor partners');
        assert.ok(Array.isArray(eventNode.offers) && eventNode.offers.length === 2, 'Event.offers must list both stage-specific fee offers');
        assert.ok(eventNode.location[0].geo.latitude === 12.8711842 && eventNode.location[0].geo.longitude === 80.2206614, 'Event coordinates mismatch');
        assert.ok(html.includes('KAIROS 2027 — National 48-Hour Student Hackathon in India'), 'Homepage H1 missing required crawlable text');
        // Verify FAQ answers are rendered in initial SSR HTML (not hidden behind unmounted client state)
        assert.ok(html.includes('₹400 per team') && html.includes('₹400 per person'), 'Homepage SSR HTML must include stage-specific fees');
      }

      if (route === '/updates') {
        const listNode = jsonLd.find((n) => n['@type'] === 'ItemList');
        assert.ok(listNode, '/updates missing ItemList JSON-LD');
        const todayMs = new Date('2026-12-22T23:59:59+05:30').getTime();
        for (const el of listNode.itemListElement) {
          assert.ok(!/kairos2027\.inhttps:/i.test(el.item.url), `Malformed concatenated URL in /updates schema: ${el.item.url}`);
          if (el.item['@type'] === 'Article') {
            assert.ok(new Date(el.item.datePublished).getTime() <= todayMs, `Future milestone must not use Article schema: ${el.item.headline}`);
          }
        }
      }

      // Collect internal links for broken-link check
      const linkRe = /href=["'](\/(?!\/|_next|api\/|assets\/)[^"'#?]*)/gi;
      let lm;
      while ((lm = linkRe.exec(html)) !== null) {
        const href = lm[1] || '/';
        discoveredInternalLinks.add(href === '' ? '/' : href);
      }
    }
    console.log(`[PASS] All ${routes.length} public routes pass metadata uniqueness, JSON-LD, H1, alt, and SSR checks`);

    // Verify all discovered internal links resolve with 200
    for (const href of discoveredInternalLinks) {
      const res = await httpReq(`${BASE_URL}${href}`);
      assert.strictEqual(res.statusCode, 200, `Broken internal link detected: ${href} -> HTTP ${res.statusCode}`);
    }
    console.log(`[PASS] All ${discoveredInternalLinks.size} unique internal links resolve with HTTP 200`);

    // Verify robots.txt
    const robotsRes = await httpReq(`${BASE_URL}/robots.txt`);
    assert.strictEqual(robotsRes.statusCode, 200);
    for (const bot of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot']) {
      assert.ok(robotsRes.body.includes(bot), `robots.txt missing rule for ${bot}`);
    }
    assert.ok(robotsRes.body.includes('/api/') && robotsRes.body.includes('/admin/') && robotsRes.body.includes('/portal/'), 'robots.txt must disallow /api/, /admin/, /portal/');
    assert.ok(robotsRes.body.includes('sitemap.xml'), 'robots.txt must reference sitemap.xml');
    console.log('[PASS] /robots.txt allows search & AI retrieval crawlers and disallows private paths');

    // Verify sitemap.xml
    const sitemapRes = await httpReq(`${BASE_URL}/sitemap.xml`);
    assert.strictEqual(sitemapRes.statusCode, 200);
    const locs = [...sitemapRes.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const lastmods = [...sitemapRes.body.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
    assert.strictEqual(locs.length, routes.length, `sitemap.xml expected ${routes.length} URLs, got ${locs.length}`);
    assert.ok(new Set(lastmods).size >= 2, 'sitemap.xml must emit distinct genuine lastmod dates');
    console.log(`[PASS] /sitemap.xml lists all ${locs.length} public URLs with genuine lastmod dates`);

    // Verify redirects & genuine 404
    const legacyTrack = await httpReq(`${BASE_URL}/tracks/ps01`);
    assert.strictEqual(legacyTrack.statusCode, 308, `Expected 308 permanent redirect on /tracks/ps01, got ${legacyTrack.statusCode}`);
    const unknown = await httpReq(`${BASE_URL}/nonexistent-seo-check-page`);
    assert.strictEqual(unknown.statusCode, 404, `Unknown URL must return 404, got ${unknown.statusCode}`);
    console.log('[PASS] Permanent legacy redirect (308) and genuine unknown-route 404 verified');
  } finally {
    if (!server.killed) server.kill('SIGTERM');
    try { fs.rmSync(tmpDataDir, { recursive: true, force: true }); } catch {}
  }
}

async function main() {
  console.log('================================================================');
  console.log('   KAIROS 2027 — SEO, AEO, GEO & EVENT FACTS VALIDATION SUITE   ');
  console.log('================================================================\n');
  runStaticChecks();
  if (!STATIC_ONLY) {
    await runLiveChecks();
  }
  console.log('\n================================================================');
  console.log('   ALL SEO, AEO, GEO & EVENT FACT CHECKS PASSED! [OK]           ');
  console.log('================================================================');
}

main().catch((err) => {
  console.error('\n✗ SEO & FACTS VALIDATION FAILED:', err);
  process.exit(1);
});
