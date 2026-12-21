# KAIROS 2027 — Grand Edition

> **National Student Technical Hackathon** · Organized by **AWS Student Builder Group (AWS SBG), Sathyabama Institute of Science and Technology Chapter**  
> **Official Website:** [https://www.kairos2027.in/](https://www.kairos2027.in/) · **Registration (KonfHub):** [https://konfhub.com/kairos-2027](https://konfhub.com/kairos-2027)  
> **Venue:** Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Jeppiaar Nagar, Rajiv Gandhi Salai (OMR), Chennai, Tamil Nadu 600119, India

---

## 1. Authoritative Event Facts

| Field | Official Specification |
| :--- | :--- |
| **Official Name** | KAIROS 2027 — Grand Edition |
| **Category** | National student technical hackathon |
| **Organizing Body** | AWS Student Builder Group (AWS SBG), Sathyabama Institute of Science and Technology Chapter |
| **Academic Unit** | Department of Computer Science and Engineering, School of Computing |
| **Host Institution** | Sathyabama Institute of Science and Technology, Chennai, Tamil Nadu, India |
| **Venue** | Sathyabama Indoor Stadium, Jeppiaar Nagar, Rajiv Gandhi Salai (OMR), Chennai, Tamil Nadu 600119, India (`12.8711842, 80.2206614`) |
| **Registration Opened** | December 5, 2026 (`Asia/Kolkata`) |
| **Online Round Cutoff** | January 5, 2027 at 11:59 PM IST |
| **Offline Venue Check-In** | January 22, 2027 at 9:30 AM IST |
| **48-Hour Competition Clock** | January 22, 2027 (12:15 PM IST) – January 24, 2027 (12:15 PM IST) |
| **Concluding Ceremony** | Valedictory & concluding activities occur after the 48-hour competition clock finishes (tentative through 5:00 PM IST) |
| **Competition Stages** | **Phase 1 (Online Round):** Open Innovation (software, hardware & hybrid ideas)<br/>**Phase 2 (Offline Grand Finale):** Multiple tracks and problem statements revealed in person when the event starts |
| **Team Size** | 3–5 members |
| **Eligibility** | Undergraduate and postgraduate engineering and technology students across India, subject to official event eligibility rules |
| **Finalist Capacity** | 75 finalist teams (225–375 expected finalist builders) |
| **Registration Fees** | **Online Round:** ₹400 per team · **Offline Grand Finale:** ₹400 per person |
| **Total Prize Value** | ₹14,00,000 (₹14 lakh) combined value of cash prizes, technology credits, and sponsor rewards. Exact cash component is confidential and announced during the event. |
| **Confirmed Official Sponsor** | [ElevenLabs](https://elevenlabs.io) (AI Voice & Audio Platform) |
| **Official Registration Partner** | [KonfHub](https://konfhub.com/kairos-2027) (registration partner, not an event sponsor) |
| **AWS Policy** | AWS integration is strongly encouraged, but **NOT** mandatory |
| **Intellectual Property** | Participants retain 100% ownership of their code, blueprints, and IP |

> **Source of Truth:** All public metadata, JSON-LD, FAQs, schedules, and AI assistant knowledge derive from [`src/lib/config.ts`](./src/lib/config.ts).

---

## 2. Official Public Links & Resources

- **Website:** [https://www.kairos2027.in/](https://www.kairos2027.in/)
- **About & Two-Stage Guide:** [https://www.kairos2027.in/about](https://www.kairos2027.in/about)
- **Registration (KonfHub):** [https://konfhub.com/kairos-2027](https://konfhub.com/kairos-2027)
- **Tracks & Competition Format:** [https://www.kairos2027.in/tracks](https://www.kairos2027.in/tracks)
- **Schedule & `.ics` Calendar:** [https://www.kairos2027.in/schedule](https://www.kairos2027.in/schedule)
- **Venue & Travel Guide:** [https://www.kairos2027.in/venue](https://www.kairos2027.in/venue)
- **Rules, Fees, IP & 24-Question FAQ:** [https://www.kairos2027.in/rules](https://www.kairos2027.in/rules)
- **Sponsors & Partnerships:** [https://www.kairos2027.in/sponsors](https://www.kairos2027.in/sponsors)
- **Updates & Announcements:** [https://www.kairos2027.in/updates](https://www.kairos2027.in/updates)
- **Press Kit & Fact Sheet:** [https://www.kairos2027.in/press](https://www.kairos2027.in/press)
- **Permanent Edition Archive:** [https://www.kairos2027.in/archive/2027](https://www.kairos2027.in/archive/2027)
- **Machine-Readable Summary (`llms.txt`):** [https://www.kairos2027.in/llms.txt](https://www.kairos2027.in/llms.txt)
- **Social Channels:** [Instagram (@aws_sbg_sist)](https://www.instagram.com/aws_sbg_sist) · [LinkedIn](https://www.linkedin.com/company/107990279) · [Meetup](https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/)

---

## 3. Technology Architecture

- **Framework:** Next.js 15 App Router, React 18, TypeScript 5
- **Styling & Visual System:** Tailwind CSS with custom dark/violet/cyan design tokens and Framer Motion
- **Hero Emblem:** Interactive 2.5D hourglass animation (`Logo25DAnimation`) with canvas sand physics (`HourglassLiveSand`) and reduced-motion fallbacks
- **Data Persistence:** Supabase PostgreSQL / Amazon DynamoDB with guarded local JSON fallback for development
- **Email & Notifications:** AWS SES integration (with webhook/Resend options and local dev simulation)
- **AI Assistant:** Grounded RAG knowledge base (`src/lib/kairos-rag.ts`) with strict closed-domain guardrails (`src/lib/ai-guardrails.ts`)
- **Downloads & Feeds:** Dynamic RFC 5545 `.ics` calendar (`/api/calendar`), Sponsorship Prospectus PDF (`/api/prospectus`), dynamic `sitemap.xml`, `robots.txt`, and IndexNow utility

---

## 4. Local Development & Verification

### Prerequisites
- Node.js `>=20.0.0 <25`
- npm

### Commands

```bash
# Install dependencies
npm install

# Copy environment template and fill values locally (never commit real secrets)
cp .env.example .env.local

# Run development server
npm run dev

# Lint and production build
npm run lint
npm run build

# Validation suites
npm run test:cto
npm run test:seo
node src/tests/validate_rag_system.js
node src/tests/validate_fixes_and_chatbot.js
node src/tests/test_rag_master_suite.js
node src/tests/test_live_site_smoke.js
```

> **Security Notice:** Never commit real credentials, API keys, or admin secrets in documentation or source control. Configure `ADMIN_MASTER_SECRET`, `SESSION_SECRET`, and other runtime variables strictly via `.env.local` or your deployment secret manager (see `.env.example`).

---

## 5. Key Documentation

- [Digital PR & External Listings Kit](./docs/DIGITAL_PR_AND_EXTERNAL_KIT.md)
- [Search Analytics & Measurement Spec](./docs/SEARCH_ANALYTICS_SPEC.md)
- [India Hackathon Directory Proposal](./docs/INDIA_HACKATHON_DIRECTORY_PROPOSAL.md)
- [Arena Network Topology](./docs/ARENA_NETWORK_TOPOLOGY.md)
- [GitHub Telemetry Runbook](./docs/GITHUB_TELEMETRY_RUNBOOK.md)

---

## 6. Official AWS Independence Disclaimer

> KAIROS 2027 is an independent student-organized event run by the AWS Student Builder Group at Sathyabama Institute of Science and Technology, associated with the AWS Student Builder Groups program. Amazon Web Services, Inc. is **not** a corporate sponsor, financial underwriter, owner, or prize guarantor of this event. Amazon Web Services, AWS, and the AWS logo are trademarks of Amazon.com, Inc. or its affiliates.
