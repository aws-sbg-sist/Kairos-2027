# KAIROS 2027 — Search Analytics, AEO/GEO & Conversion Measurement Spec

**Prepared:** December 19, 2026 (`Asia/Kolkata`)  
**Scope:** Measurement architecture for Google Search Console, Bing Webmaster Tools, organic query clusters, outbound registration conversion tracking, AI referral detection, and Core Web Vitals.

---

## 1. Search Console & Webmaster Setup (Environment-Driven)

No credentials are hardcoded. Set verification tokens in deployment environment variables:

- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — emits `<meta name="google-site-verification" ...>` in `src/app/layout.tsx`.
- `NEXT_PUBLIC_BING_VERIFICATION` — emits `<meta name="msvalidate.01" ...>` in `src/app/layout.tsx`.
- Sitemap URL to submit once verified: `https://www.kairos2027.in/sitemap.xml`
- IndexNow endpoint: `npm run indexnow` (reads live `sitemap.xml` and submits to `https://api.indexnow.org/indexnow` using key `https://www.kairos2027.in/8f4c2b9a7e1d4c3b91d4a2e6f0c5b8e1.txt`).

**Submission Status (Dec 19, 2026):** Not executed from this environment — requires authorized Google Search Console & Bing Webmaster Tools accounts.

---

## 2. Seven Search Query Tracking Clusters

Configure saved regex filters in GSC / Bing Webmaster Tools:

| # | Cluster | Sample Regex Pattern | Primary Landing Pages |
| :--- | :--- | :--- | :--- |
| 1 | KAIROS brand queries | `kairos\s*(2027\|hackathon\|sathyabama\|chennai)?` | `/`, `/register`, `/archive/2027`, `/press` |
| 2 | National hackathon queries | `national.*hackathon\|engineering hackathon india\|hackathon in india` | `/`, `/about` |
| 3 | Upcoming hackathon queries | `upcoming.*hackathon\|january\s*2027\s*hackathon\|jan\s*2027\s*hackathon` | `/`, `/about`, `/updates` |
| 4 | Student hackathon queries | `student hackathon\|college hackathon\|undergraduate hackathon` | `/`, `/about`, `/rules` |
| 5 | Chennai & Tamil Nadu queries | `chennai hackathon\|tamil\s*nadu hackathon\|omr hackathon\|sathyabama hackathon` | `/`, `/venue`, `/schedule` |
| 6 | Technology-specific queries | `(ai\|aws\|hardware\|software\|iot\|robotics\|open innovation\|cloud).*hackathon` | `/tracks`, `/about` |
| 7 | Competitive discovery queries | `(48[\s-]?hour\|best\|top\|major\|largest\|biggest).*hackathon` | `/`, `/about`, `/press` |

Report weekly on: **impressions**, **clicks**, **CTR**, **average position**, **non-branded vs. branded share**, and **indexing coverage errors**.

---

## 3. Outbound Conversion & AI Referral Tracking (`src/lib/analytics.ts`)

The repository now includes a cookie-free helper `src/lib/analytics.ts` that emits:
- `CustomEvent('kairos-analytics', { detail })`
- `window.dataLayer.push(detail)` (compatible with GTM/GA4 if later authorized and configured)

Events defined:
- `konfhub_registration_click` (wired on Hero & Register page primary CTAs with `source`)
- `pitch_template_download`
- `prospectus_download`
- `calendar_ics_download`
- `ai_referral_detected` (matches referrers from `chatgpt.com`, `chat.openai.com`, `perplexity.ai`, `gemini.google.com`, `claude.ai`, `copilot.microsoft.com`, `you.com`)

> Note: No third-party tracking scripts or cookies were added, keeping CSP strict and zero-latency. To measure cross-domain KonfHub conversions, add UTM parameters (`?utm_source=kairos_site&utm_medium=cta&utm_campaign=kairos2027`) only if confirmed compatible with KonfHub reporting.

---

## 4. Core Web Vitals Targets & Field Verification

| Metric | Target | Primary Verification Method |
| :--- | :--- | :--- |
| **LCP** | `<= 2.5s` | PageSpeed Insights / CrUX field data on `/`, `/register`, `/tracks`, `/schedule`, `/venue`, `/rules`, `/sponsors`, `/updates`, `/about`, `/press` |
| **INP** | `< 200ms` | CrUX / Web Vitals observer on mobile mid-tier CPU |
| **CLS** | `< 0.1` | Lighthouse & CrUX (verify hero hourglass container `aspect-square`, logo `aspect-[1.618/1]`, and font `display: 'swap'`) |

Do not report measured rankings or CrUX scores until actual GSC/PSI/CrUX telemetry is collected from live traffic.
