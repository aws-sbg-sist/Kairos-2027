/**
 * KAIROS 2027 — Production RAG Knowledge Base & Retrieval Engine
 * Authoritative source of truth for the AWS Student Builder Group SIST flagship hackathon.
 */

import { OPEN_INNOVATION_BRIEF, OPEN_INNOVATION_MODES, OPEN_INNOVATION_PHASES } from './problem-statements.ts';
import { evaluateScopeGuardrail, normalizeQueryTypos } from './ai-guardrails.ts';
import {
  EVENT_CONFIG,
  ELEVENLABS_SPONSOR,
  KONFHUB_PARTNER,
  PROXC_PARTNER,
  EVENTOPIA_PARTNER,
  GEEKSFORGEEKS_PARTNER,
  KONFHUB_REGISTRATION_URL,
  AUTHORITATIVE_PRIZE_DESCRIPTION,
} from './config.ts';

export interface KnowledgeChunk {
  id: string;
  category: string;
  title: string;
  keywords: string[];
  content: string;
}

export interface RetrievalResult {
  chunks: KnowledgeChunk[];
  confidence: 'HIGH' | 'PARTIAL' | 'LOW';
  score: number;
  matchedTopics: string[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export const KAIROS_KNOWLEDGE_BASE: KnowledgeChunk[] = [
  {
    id: 'overview',
    category: 'Overview',
    title: 'KAIROS 2027 Overview',
    keywords: ['kairos', 'kairos 2027', 'overview', 'about kairos', 'what is kairos', 'about hackathon', 'sist', 'aws', 'sbgl', 'hackathon', 'mission', 'vision', 'scale', 'edition', 'venue', 'stadium', 'auditorium'],
    content: `${EVENT_CONFIG.officialName} is a national student technical hackathon organized independently by the ${EVENT_CONFIG.organizer.chapter}, hosted at ${EVENT_CONFIG.venue.campus}, Chennai, Tamil Nadu, India.
AWS Disclaimer: ${EVENT_CONFIG.disclaimer.aws}
Competition Format (Two Stages): Phase 1 Online Round (Open Innovation — software, hardware, and hybrid ideas) → Phase 2 Offline Grand Finale (multiple tracks and problem statements revealed in person when the event starts).
Scale: 75 finalist teams (225–375 expected finalist builders), selected from eligible undergraduate and postgraduate engineering and technology students across India.
Registration Fees: Online Round: ₹400 per team · Offline Grand Finale: ₹400 per person.
Prize Value: ${AUTHORITATIVE_PRIZE_DESCRIPTION} Exact cash component is confidential and will be revealed during the event.
Confirmed Official Sponsor: ElevenLabs (AI Voice & Audio Platform — the only confirmed official event sponsor).
Official Partners (NOT event sponsors): KonfHub (Registration Partner; register exclusively at ${KONFHUB_REGISTRATION_URL}), PROXC (Ecosystem Partner; ${PROXC_PARTNER.websiteUrl} — internship & job opportunities based on performance and startup connections), GeeksforGeeks (Platform Partner; ${GEEKSFORGEEKS_PARTNER.websiteUrl} — conducting a coding contest alongside the event), and Eventopia.in (Media Partner; ${EVENTOPIA_PARTNER.websiteUrl} — student event discovery platform).
Dates (Asia/Kolkata): Registration opened December 5, 2026; Online Round cutoff January 5, 2027 at 11:59 PM IST; Offline check-in January 22, 2027 at 9:30 AM IST; 48-hour competition clock January 22 (12:15 PM IST) – January 24 (12:15 PM IST); valedictory and concluding activities follow after the clock finishes.
Venue: ${EVENT_CONFIG.venue.name}, ${EVENT_CONFIG.venue.address}.`
  },
  {
    id: 'dates-and-deadlines',
    category: 'Timeline',
    title: 'Key Dates, Deadlines and Event Schedule',
    keywords: ['dates', 'deadline', 'when', 'schedule', 'timeline', 'registration close', 'freeze', 'january', 'hours', 'starts', 'ends', 'timetable'],
    content: `Key Timelines for KAIROS 2027 (Asia/Kolkata):
- Registration Opened: December 5, 2026.
- Online Round Submission Closes: January 5, 2027 at 11:59 PM IST (Open Innovation — Software, Hardware & Hybrid ideas; ₹400 per team).
- Finalist Announcement (75 Finalist Teams): January 8–10, 2027 (tentative).
- Grand Finale Check-In: Friday, January 22, 2027 at 9:30 AM IST (kit distribution, NFC badge, onboarding; ₹400 per person for selected finalists).
- Inauguration & Plenary: Jan 22, 2027 at 10:45 AM – 12:00 PM IST (Offline tracks and problem statements revealed in person when the event starts).
- 48-HOUR COMPETITION CLOCK STARTS: Friday, January 22, 2027 at 12:15 PM IST.
- Checkpoint 1 (Architecture & Feasibility): Friday, Jan 22 at 04:00 PM – 06:30 PM.
- Overnight Security Protocol: Jan 22 & Jan 23 (Campus perimeter secured).
- Checkpoint 2 (Code Velocity & APIs): Saturday, Jan 23 at 02:00 PM – 05:30 PM.
- Midnight Snacks & Coffee: Saturday night / Sunday 01:30 AM.
- 48-HOUR COMPETITION CLOCK ENDS (HARD CODE FREEZE): Sunday, January 24, 2027 at 12:15 PM IST.
- Checkpoint 3 (Post-Clock Live Demos): Sunday, Jan 24 at 01:15 PM – 03:30 PM (4-min demo + 3-min jury Q&A, tentative).
- Valedictory & Awards Ceremony: Sunday, Jan 24 at 04:00 PM – 05:00 PM IST (tentative, after the competition clock finishes).
- Event Concludes & Dispersal: Sunday, Jan 24 at 05:00 PM IST (tentative; participants depart by their own means of transport).
Venue: Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Chennai.`
  },
  {
    id: 'awards-and-honors',
    category: 'Awards',
    title: '₹14 Lakh Combined Total Prize Value',
    keywords: ['prize', 'lakh', 'lakhs', '14', '1400000', 'cash', 'money', 'award', 'bounty', 'pool', 'credits', 'champion', 'winner', 'runner up', 'first place', 'stipend', 'reward', 'trophy', 'honors', 'accolades', 'certificate', 'certificates', 'swag', 'swags', 'kit', 'kits', 'nfc badge', 'badges'],
    content: `Prize Value Policy:
${AUTHORITATIVE_PRIZE_DESCRIPTION}
No — ₹14 lakh is NOT entirely in cash. The exact cash component is confidential and will be revealed during the event. No per-place podium splitup or guessed cash allocation is published.
Confirmed Official Sponsor: ElevenLabs (AI Voice & Audio Platform; see /sponsors#elevenlabs). Amazon Web Services, Inc. is NOT a corporate sponsor or guarantor of event prizes.`
  },
  {
    id: 'technical-tracks',
    category: 'Tracks',
    title: 'Two-Stage Competition Format: Online Open Innovation & Offline Multiple Tracks',
    keywords: ['track', 'tracks', 'theme', 'themes', 'problem', 'problem statement', 'problem statements', 'open innovation', 'challenge', 'software', 'hardware', 'hybrid', 'agentic ai', 'cloud native', 'iot', 'robotics', 'embedded', 'fintech', 'ai', 'stacks', 'technologies', 'bedrock', 'ecs', 'idea', 'ideas', 'original', 'unique', 'aws'],
    content: `KAIROS 2027 has TWO distinct competition stages:
- Phase 1 — Online Round (Open Innovation): Open to original Software, Hardware, and Hybrid (Hardware + Software) ideas solving real-world problems. Teams propose solutions and submit for qualification (cutoff Jan 5, 2027 at 11:59 PM IST; ₹400 per team).
- Phase 2 — Offline Grand Finale (Multiple Tracks Revealed In Person): The 75 selected finalist teams meet physically at Sathyabama Indoor Stadium, Chennai (₹400 per person). The Offline Round has MULTIPLE tracks and problem statements that are revealed in person when the event starts — they are undisclosed prior to kickoff.
- AWS Cloud Policy: AWS integration (Amazon Bedrock, AWS Lambda, ECS, DynamoDB, S3, or AWS IoT Core) is strongly encouraged, though NOT mandatory.
- Full Format & Phase Guide: /tracks and /about`
  },
  {
    id: 'qualification-pipeline',
    category: 'Process',
    title: 'Dual-Phase Merit Qualification Pipeline & KonfHub Registration',
    keywords: ['qualifier', 'online round', 'grand finale', 'selection', 'how to join', 'steps', 'pipeline', 'github', 'submission', 'submit', 'upload', 'after paying', 'paid', 'payment', 'ppt', 'pptx', 'pitch deck', 'prototype', 'poc', 'video', 'apply', 'procedure', 'defense', 'register', 'registration', 'konfhub', 'whatsapp'],
    content: `The KAIROS 2027 registration, payment & Phase 1 submission pipeline:
- Official Registration Partner — KonfHub (${KONFHUB_REGISTRATION_URL}): KonfHub is the Official Registration Partner (not an event sponsor) and exclusive portal for KAIROS 2027 registration and fee payment.
- Stage-Specific Fees: Online Round is ₹400 per team (3–5 members) · Offline Grand Finale is ₹400 per person (for selected finalists).
- Phase 1 (Online Round, Dec 5, 2026 – Jan 5, 2027 at 11:59 PM IST): Teams of 3–5 enter the Open Innovation challenge (software, hardware, or hybrid ideas) and submit proposals for qualification.
- Phase 1 Deliverables (PPT vs. Prototype): Teams prepare clear problem framing, target users, system architecture blueprint (or hardware BOM + software flow), the official 10-slide pitch deck template (KAIROS_2027_Pitch_Template.pptx on /rules), AND early prototype evidence (GitHub repository with commit history, working PoC, or schematic/video walkthrough). A PPT alone without prototype/PoC evidence is weaker during merit evaluation; submit the strongest working evidence you have.
- Where to Submit After Paying on KonfHub: No separate public project-upload portal URL is listed on the website. Exact Phase 1 submission upload instructions after completing payment on KonfHub are shared directly with registered teams via KonfHub/official organizer email announcements. If you have paid and haven't received submission instructions, email sistawscc@gmail.com with your KonfHub registration details.
- Selection & Results: Merit-based evaluation selects 75 finalist teams (225–375 expected builders). Finalist announcement window: January 8–10, 2027 (tentative).
- Phase 2 (Offline Grand Finale, Jan 22–24, 2027): The 75 selected finalist teams meet at Sathyabama Indoor Stadium, Chennai. Offline tracks and problem statements are revealed in person at event start. Check-in Jan 22 at 9:30 AM IST; 48-hour competition clock Jan 22 (12:15 PM) – Jan 24 (12:15 PM IST); valedictory follows.`
  },
  {
    id: 'rules-and-eligibility',
    category: 'Rules',
    title: 'Rules, Eligibility, Team Size, Code Authenticity & Intellectual Property',
    keywords: ['rules', 'eligibility', 'team size', 'squad size', 'group size', 'people', 'builders', 'fee', 'fees', 'cost', 'price', 'charges', 'ticket', 'who can apply', 'college', 'students', 'guidelines', 'members', 'solo', 'individual', 'code', 'github', 'repo', 'ip', 'intellectual property', 'pre-existing', 'pre-built', 'existing', 'originality', 'code authenticity', 'disqualified', 'authored during', 'teammate', 'teammates', 'find teammates', 'participate', 'participation', 'registration', 'selection', 'cost', 'pay', 'admission', 'age limit', 'first year', '1st year', 'fresher', 'freshers', 'refund', 'refunds', 'cancel', 'cancellation', 'branch', 'branches', 'department', 'departments', 'ece', 'eee', 'mechanical', 'open source', 'libraries', 'ai tools', 'chatgpt', 'copilot', 'pre-trained'],
    content: `Rules, Eligibility, Fees, Refund Policy & Stage Requirements for KAIROS 2027:
- Eligibility, Branches & Year of Study: ${EVENT_CONFIG.eligibility} Open to all engineering and technology branches (including CSE, IT, ECE, EEE, Mechanical, etc.). No separate year-of-study restriction or numeric age cap is published — first-year and final-year UG/PG engineering and technology students can email sistawscc@gmail.com to confirm any special enrollment case.
- Team Size: Strictly 3 to 5 members per team. Inter-college and cross-department teams are permitted.
- Registration Fees: Online Round: ₹400 per team · Offline Grand Finale: ₹400 per person (for members of the 75 selected finalist teams). Register exclusively via KonfHub (${KONFHUB_REGISTRATION_URL}).
- Refund & Cancellation Policy: Specific refund or cancellation terms (including if a team is not selected for the finale) are NOT published on the KAIROS 2027 website. Please review your KonfHub ticket terms at ${KONFHUB_REGISTRATION_URL} or email sistawscc@gmail.com for official confirmation.
- College ID & Entry Documents: Every team member MUST present a valid physical college ID card issued by their accredited institution during check-in on Friday, January 22, 2027, and should also carry a government photo ID for smooth campus gate entry.
- Solo / Duo Builders: Individual builders or 2-person squads must form a 3 to 5 member team before registering on KonfHub, or email sistawscc@gmail.com to connect with other builders ahead of the Jan 5, 2027 cutoff.
- Selection Policy: Merit-based review of Phase 1 Open Innovation proposals, architecture blueprints, and working prototype evidence.
- AI Tools & Code Authenticity: All Offline Grand Finale project code must be authored during the 48-hour competition clock (Jan 22, 12:15 PM – Jan 24, 12:15 PM IST). Pre-existing complete apps are strictly disqualified. Open-source libraries, foundation models, and public APIs are permitted.
- AWS Policy & Disclaimer: ${EVENT_CONFIG.awsPolicy} ${EVENT_CONFIG.disclaimer.aws}
- Intellectual Property (IP): Participants retain 100% ownership of their source code, models, and blueprints. Zero equity or IP claims are made by the organizers, university, or sponsors.`
  },
  {
    id: 'hospitality-and-logistics',
    category: 'Logistics',
    title: 'Complimentary Meals, Shared Rest Areas, Own-Transport Arrival & Campus Safety',
    keywords: ['food', 'meals', 'stay', 'accommodation', 'lodging', 'hostel', 'rooms', 'beds', 'sleep', 'sleeping', 'overnight', 'rest', 'rest zone', 'rest area', 'rest space', 'travel', 'bus', 'buses', 'wifi', 'wi-fi', 'safety', 'security', 'female', 'women', 'girls', 'first aid', 'hospital', 'transit', 'transport', 'shuttle', 'shuttles', 'power', 'sockets', 'socket', 'power strip', 'amenities', 'reimbursement', 'flight', 'train', 'railway', 'station', 'pickup', 'airport', 'central', 'tambaram', 'koyambedu', 'cmbt', 'egmore', 'reach', 'directions', 'venue', 'auditorium', 'campus', 'college'],
    content: `Logistics & Builder Welfare at KAIROS 2027:
- Venue: Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Chennai.
- Arrival & Transport Policy: NO transport, buses, or station/airport pickup shuttles are provided. All participants must reach Sathyabama Institute of Science and Technology by their own means of transport. Long-distance travel tickets and local commute expenses are self-arranged and not reimbursed.
- Food & Sustenance: 7 complimentary meal services across the 48 hours (Friday Lunch & Dinner, Saturday Breakfast, Lunch & Dinner, Sunday Breakfast & Closing Lunch), filter coffee and tea counters, and midnight energy snack drops (01:30 AM).
- Rest Arrangements: Resting spaces are arranged conveniently beside the competition arena for builders to relax between sprint cycles (these are shared adjoining rest spaces, not dedicated private rooms).
- Overnight Security: Campus perimeter access is actively monitored and secured overnight in coordination with institutional security to safeguard participants and hardware.
- Health & First Aid: First aid kits and basic care supplies are maintained on site with organizing coordinators; emergency coordination to nearby medical facilities is available if advanced attention is required (standing hospital facilities on campus are not guaranteed).
- Power & Connectivity: Arena Wi-Fi connectivity and multi-socket power strips are provided for team bays (specific network speeds such as 1Gbps are not guaranteed).`
  },
  {
    id: 'judging-rubric',
    category: 'Judging',
    title: 'Evaluation Rubrics, Z-Score Normalization & Live Demos',
    keywords: ['judging', 'criteria', 'rubric', 'points', 'evaluation', 'score', 'z-score', 'weight', 'presentation', 'pitch', 'jury', 'demo', 'demo duration', 'how long', 'minutes', 'q&a', 'presentation time'],
    content: `KAIROS 2027 uses a multilateral judging rubric with Z-score mathematical normalization across juries to eliminate individual bias.
The overall evaluation is scored out of 200 points:
- 100 Points (Published Demonstration Rubric): Problem Understanding (15 pts), Solution / Impact (20 pts), Working Prototype (25 pts), Innovation (15 pts), Technical Implementation (15 pts), and Presentation & Demo (10 pts).
- 100 Points (Confidential Fairness & Anti-Collusion System): A hidden scoring check measuring commit cadence, code originality, and table-side defense consistency. These parameters remain unrevealed to keep judging fair and prevent rubric gaming.
All 200 points are normalized via Gaussian Z-Scores across judging panels.
Checkpoints on Campus:
- Checkpoint 1 (Friday): Architecture & Cloud Review
- Checkpoint 2 (Saturday): Progress & API Check
- Checkpoint 3 (Sunday): Grand Finale Live Demos on Sunday, Jan 24 (01:15 PM – 03:30 PM IST) — each finalist team presents a 4-minute live demo followed by a 3-minute jury Q&A at Sathyabama Indoor Stadium.`
  },
  {
    id: 'leadership-and-contacts',
    category: 'Contact',
    title: 'Official Club Helpdesk & Social Channels',
    keywords: ['organizers', 'organizer', 'organizing', 'organizing team', 'who organizes', 'who runs', 'who is heading', 'who heads', 'heading', 'leadership', 'contact', 'email', 'phone', 'helpdesk', 'support', 'queries', 'location', 'address', 'reach out', 'social', 'linkedin', 'instagram', 'meetup', 'club'],
    content: `Official AWS Student Builder Group (SIST Chapter) Helpdesk & Social Links:
For all official queries, permissions, team updates, and event questions, please contact the club through our official communication channels:
- Official Support Email: sistawscc@gmail.com
- Club LinkedIn: https://www.linkedin.com/company/107990279
- Club Instagram: https://www.instagram.com/aws_sbg_sist (@aws_sbg_sist)
- Official Meetup Chapter: https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/
- Physical Venue: Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Jeppiaar Nagar, Rajiv Gandhi Salai (OMR), Chennai, Tamil Nadu - 600119.`
  },
  {
    id: 'faqs-and-special-policies',
    category: 'FAQ',
    title: 'Frequently Asked Questions, Team Modifications & Edge Case Policies',
    keywords: ['faq', 'faqs', 'frequently asked', 'team change', 'replace member', 'inter college', 'different college', 'alone', 'hardware', 'what to bring', 'bring your own laptop', 'items to bring', 'documents', 'document', 'charger', 'chargers', 'extension', 'extension board', 'surge board', 'sweater', 'jacket', 'id card', 'college id', 'student id', 'government id', 'govt id', 'aadhaar', 'aadhar', 'id proof', 'entry', 'od letter', 'on-duty', 'certificate', 'certificates', 'swag', 'goodies', 'attendance', 'venue', 'parking', 'veg', 'non-veg', 'dress code'],
    content: `Frequently Asked Questions & Special Policies:
- Where is the venue? Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Chennai.
- What are the dates and venue for the Offline Grand Finale? Check-in opens Friday, January 22, 2027 at 9:30 AM IST; the 48-hour competition clock runs Jan 22 (12:15 PM IST) – Jan 24 (12:15 PM IST); valedictory and concluding activities follow after the clock ends at Sathyabama Indoor Stadium, Chennai.
- How do I register and participate? Register exclusively on KonfHub, our Official Registration Partner, at ${KONFHUB_REGISTRATION_URL}. All multi-step on-site registration steps were replaced by KonfHub as the sole registration portal.
- What deliverables are required in the Online Round? Teams submit problem framing, system architecture blueprints, official pitch deck (KAIROS_2027_Pitch_Template.pptx on /rules), and early prototype evidence (working GitHub repository with clear commit history, PoC, or schematic/video walkthrough).
- Where do we submit our project after paying on KonfHub? No separate public upload portal URL is published on the site — exact post-payment submission instructions are sent directly to registered teams via KonfHub/official email announcements. If you have paid and haven't received instructions, email sistawscc@gmail.com with your KonfHub registration details.
- Is college ID mandatory / what documents should we bring? YES — every team member MUST present a valid physical college ID card issued by their accredited institution during check-in on January 22, 2027, and should also carry a government photo ID for smooth campus gate entry, plus a printed On-Duty (OD) letter if required.
- What else should we bring? Every participant must bring their own laptop, charger, extension surge board, valid physical college ID card, government photo ID, printed On-Duty letter if required, and warm outerwear (jacket/sweater) for air-conditioned halls (travel pillows or light blankets optional for shared rest spaces).
- Do participants get certificates or swags? Finalists receive check-in kits and NFC badges during Friday check-in, and KAIROS 2027 features a confirmed ₹14 lakh combined total prize value (cash prizes, technology credits & sponsor rewards). Specific participation-certificate criteria (e.g., online-only vs finalists) and swag-kit contents are not separately published on the website — email sistawscc@gmail.com for official confirmation.
- Are dietary preferences (veg/non-veg), parking, or dress code published? No specific veg/non-veg menu breakdown, parking allocation, or dress code policy is published on the website (7 complimentary meals and midnight snacks are confirmed). Email sistawscc@gmail.com for confirmation.
- Can members be from different colleges? YES. Cross-college and cross-department teams are fully welcome!
- Can I participate alone / solo? The competition requires teams of 3 to 5 builders. Register exclusively on KonfHub (${KONFHUB_REGISTRATION_URL}) with a 3–5 builder squad, or contact sistawscc@gmail.com to connect with other builders ahead of the Online Round cutoff.
- Can team members be changed later? Any modifications to team rosters must be officially requested via email to sistawscc@gmail.com before the Online Round submission cutoff (Jan 05, 2027), subject to organizer approval.
- Are On-Duty (OD) attendance letters provided? YES. Email sistawscc@gmail.com with your interest details and college/department info for OD verification letters.
- Is the official pitch template downloadable? YES. Download KAIROS_2027_Pitch_Template.pptx directly from /rules or the homepage Mission section.
- Who owns the intellectual property (IP)? You own 100% of your code, blueprints, and intellectual property. Zero equity or IP claims are made by the organizers, university, or sponsors.
- Venue Google Maps Link: ${EVENT_CONFIG.venue.mapsUrl}`
  },
  {
    id: 'portal-tools-and-navigation',
    category: 'Portal',
    title: 'Site Navigation, Onboarding & Event Updates',
    keywords: ['portal', 'register', 'updates', 'schedule', 'venue', 'tracks', 'rules', 'sponsors'],
    content: `KAIROS 2027 Official Web Routes:
- Official Registration via KonfHub (${KONFHUB_REGISTRATION_URL} & /register): Official Registration Partner (not a sponsor); Online Round ₹400/team, Offline Finale ₹400/person.
- About & National Guide (/about): Two-stage competition guide, verified scale metrics registry, and AWS independence disclaimer.
- Tracks & Two-Stage Format (/tracks): Phase 1 Online Open Innovation (Software, Hardware & Hybrid) and Phase 2 Offline multiple tracks revealed in person.
- Schedule & 48-Hour Clock (/schedule): Check-in (Jan 22, 9:30 AM IST), 48-hour clock (12:15 PM–12:15 PM IST), post-clock valedictory, and .ics export.
- Rules & 24-Question FAQ (/rules, /rules#evaluation, /rules#faq): Eligibility, fees, 100% IP charter, 200-pt rubric, and full FAQ.
- Venue Guide (/venue): Sathyabama Indoor Stadium address, verified coordinates, own-transport policy, 7 meals, and facilities.
- Updates & Milestones (/updates): Published announcements and upcoming schedule milestones.
- Press Kit & Fact Sheet (/press): Approved event fact sheet, boilerplate copy, brand assets, and media contact.
- Permanent Archive (/archive, /archive/2027): Multi-edition historical record architecture.
- Sponsors & Partnerships (/sponsors): Confirmed official sponsor ElevenLabs (/sponsors#elevenlabs), registration partner KonfHub (/sponsors#konfhub), tiers, prospectus PDF, and inquiry form.`
  },
  {
    id: 'aws-resources-and-kits',
    category: 'Resources',
    title: 'Starter Guides & Prep Hub',
    keywords: ['resources', 'starter kit', 'cloud quest', 'kiro', 'bedrock', 'amazon bedrock', 'claude', 'sonnet', 'aws skill builder', 'prepare', 'prep', 'how to prepare'],
    content: `Preparing for KAIROS 2027 (/tracks and /rules):
- Open Innovation Architecture Blueprints (/tracks): Explore interactive Software & Hardware reference pipelines using Amazon Bedrock, AWS Lambda, Amazon ECS, AWS IoT Core, and DynamoDB (AWS strongly encouraged, non-AWS stacks welcome).
- Official Pitch Deck Template (/rules & Footer): Download KAIROS_2027_Pitch_Template.pptx for your 10-slide presentation structure.
- Self-Paced AWS Prep: Use AWS Cloud Quest and AWS Skill Builder to level up your architecture skills alongside registering on KonfHub.`
  },
  {
    id: 'sponsorships-and-partnerships',
    category: 'Sponsors',
    title: 'Official Registration Partner, Confirmed Sponsors & Enterprise Partnerships',
    keywords: ['sponsor', 'sponsors', 'sponsorship', 'partner', 'partnership', 'corporate', 'prospectus', 'tier', 'title partner', 'gold partner', 'bounty', 'in-kind', 'elevenlabs', 'konfhub', 'proxc', 'geeksforgeeks', 'gfg', 'eventopia', 'eventopia.in', 'registration partner', 'ecosystem partner', 'platform partner', 'media partner', 'coding contest', 'internship', 'internships', 'jobs', 'startups'],
    content: `Official Partners & Sponsors (/sponsors):
- Official Registration Partner — KonfHub (${KONFHUB_REGISTRATION_URL}): KonfHub powers KAIROS 2027 event registration exclusively at ${KONFHUB_PARTNER.registrationUrl} (/sponsors#konfhub). KonfHub is a registration partner, NOT an event sponsor.
- Official Ecosystem Partner — PROXC (${PROXC_PARTNER.websiteUrl}): PROXC provides internship and job opportunities for all participants based on their performance and connects builders directly with startups (/sponsors#proxc). PROXC is an ecosystem partner, NOT an event sponsor.
- Official Platform Partner — GeeksforGeeks (${GEEKSFORGEEKS_PARTNER.websiteUrl}): GeeksforGeeks is conducting a coding contest alongside the event (/sponsors#geeksforgeeks). GeeksforGeeks is a platform partner, NOT an event sponsor.
- Official Media Partner — Eventopia.in (${EVENTOPIA_PARTNER.websiteUrl}): Eventopia.in is a student event discovery platform connecting college students across India with hackathons, fests, tech events, and workshops (/sponsors#eventopia). Eventopia.in is a media partner, NOT an event sponsor.
- Confirmed Official Sponsor — ElevenLabs: AI Voice & Audio Platform sponsor supporting KAIROS 2027. ${AUTHORITATIVE_PRIZE_DESCRIPTION} (/sponsors#elevenlabs).
- AWS Independence Note: Amazon Web Services, Inc. is NOT a corporate sponsor, financial underwriter, owner, or prize guarantor of KAIROS 2027.
- Corporate Reach: Connect directly with 75 selected finalist teams (225–375 expected builders) from eligible undergraduate and postgraduate engineering and technology students across India.
- Partnership Tiers: Title Presenting Partner, Co-Powered By Partner, Associate / Gold Partner, Innovation Category Partner, and In-Kind F&B / Swag Partner.
- Referral Policy: KAIROS 2027 does NOT offer any sponsor referral commissions or finder bonuses.
- Contact: Submit a corporate partnership inquiry at /sponsors or email sistawscc@gmail.com.`
  },
  {
    id: 'konfhub-registration-partner',
    category: 'Portal',
    title: 'KonfHub — Official Registration Partner',
    keywords: ['konfhub', 'registration partner', 'register', 'registration', 'sign up', 'signup', 'apply', 'how to register', 'where to register'],
    content: `KonfHub is the Official Registration Partner for KAIROS 2027:
- Exclusive Registration Link: ${KONFHUB_REGISTRATION_URL}
- How Registration Works: Visit https://konfhub.com/kairos-2027 (also linked cleanly on /register and /sponsors#konfhub). Registering through KonfHub is the sole registration option for teams of 3 to 5 builders.`
  },
  {
    id: 'proxc-ecosystem-partner',
    category: 'Sponsors',
    title: 'PROXC — Official Ecosystem Partner',
    keywords: ['proxc', 'ecosystem partner', 'internship', 'internships', 'job', 'jobs', 'hiring', 'career', 'careers', 'startup', 'startups', 'placement', 'opportunities'],
    content: `PROXC is the Official Ecosystem Partner for KAIROS 2027 (not an event sponsor):
- Website: ${PROXC_PARTNER.websiteUrl}
- Opportunities: Internship and job opportunities for all KAIROS 2027 participants according to their performance.
- Startup Network: Connects participants directly with startups across the PROXC ecosystem based on real proof of work.
- Partner Details: /sponsors#proxc`
  },
  {
    id: 'eventopia-media-partner',
    category: 'Sponsors',
    title: 'Eventopia.in — Official Media Partner',
    keywords: ['eventopia', 'eventopia.in', 'media partner', 'press partner', 'event discovery', 'campus events', 'branding'],
    content: `Eventopia.in is the Official Media Partner for KAIROS 2027 (not an event sponsor):
- Website: ${EVENTOPIA_PARTNER.websiteUrl}
- Role: Student event discovery platform connecting college students across India with hackathons, college fests, tech events, and workshops.
- Reach: 75K+ students reached across 170+ campuses, 600+ events listed, and 18+ states & UTs (always free for students and student organizers).
- Brand Guidelines: ${EVENTOPIA_PARTNER.brandGuidelinesUrl}
- Partner Details: /sponsors#eventopia`
  },
  {
    id: 'geeksforgeeks-platform-partner',
    category: 'Sponsors',
    title: 'GeeksforGeeks — Official Platform Partner',
    keywords: ['geeksforgeeks', 'gfg', 'platform partner', 'coding contest', 'contest'],
    content: `GeeksforGeeks is the Official Platform Partner for KAIROS 2027 (not an event sponsor):
- Website: ${GEEKSFORGEEKS_PARTNER.websiteUrl}
- Role: Conducting a coding contest alongside the event.
- Partner Details: /sponsors#geeksforgeeks`
  },
  {
    id: 'elevenlabs-sponsorship-perks',
    category: 'Sponsors',
    title: 'ElevenLabs Official Sponsorship',
    keywords: ['elevenlabs', 'eleven labs', 'elevenagents', 'elevenapi', 'elevencreative', 'elevenmusic', 'creator tier', 'pro tier', 'scale tier', 'credits', '131k', '600k', '1.8m', 'best project built with elevenlabs', 'sponsor perks', 'voice ai', 'sponsor', 'sponsors'],
    content: `ElevenLabs Official Sponsorship for KAIROS 2027:
- Official Sponsor: ElevenLabs (AI Voice & Audio Platform).
- Prize Value Policy: ${AUTHORITATIVE_PRIZE_DESCRIPTION} Specific tier or participant benefit breakdowns are not published separately.
- Distribution Policy: Any participant sponsor access details are coordinated directly with verified participants by the KAIROS 2027 organizing team. Public coupon redemption steps are not published.
- Brand Guidelines: ${ELEVENLABS_SPONSOR.brandGuidelinesUrl} | Full page: /sponsors#elevenlabs`
  },
  {
    id: 'open-innovation-policy-and-phases',
    category: 'Tracks',
    title: 'Open Innovation Idea Freedom, Phase Deliverables & Problem Statement Policy',
    keywords: ['open innovation', 'problem statement', 'problem statements', 'challenges', 'list', 'ps01', 'ps07', 'ps14', 'ps15', 'hardware', 'hybrid', 'software', 'robotics', 'embedded', 'dec 31', 'december 31', 'what can we build'],
    content: `${OPEN_INNOVATION_BRIEF.coreMandate}
${OPEN_INNOVATION_BRIEF.awsPolicy}
Notice: Phase 1 (Online Round) is Open Innovation (Software, Hardware & Hybrid). Phase 2 (Offline Grand Finale) has MULTIPLE tracks and problem statements that are revealed in person when the event starts — they are undisclosed prior to kickoff (there is no published PS01–PS15 list).
Phase 1 (${OPEN_INNOVATION_PHASES[0].window}): Register on KonfHub (₹400 per team), submit clear problem framing, system architecture, and prototype evidence.
Phase 2 (${OPEN_INNOVATION_PHASES[1].window}): Offline check-in Jan 22 at 9:30 AM IST (₹400 per person), tracks revealed in person, 48-hour competition clock, Checkpoints 1–3, and post-clock valedictory.`
  },
  {
    id: 'open-innovation-modes-detail',
    category: 'Tracks',
    title: 'Open Innovation Software vs Hardware & Hybrid Specifications',
    keywords: ['software', 'hardware', 'hybrid', 'esp32', 'raspberry pi', 'arduino', 'stm32', 'iot', 'robotics', 'sensor', 'sensors', 'microgrid', 'ai', 'agentic', 'cloud'],
    content: OPEN_INNOVATION_MODES.map(mode => `${mode.title} (${mode.badge}): ${mode.tagline}
Directions: ${mode.ideaDirections.map(d => `${d.area} (${d.examples})`).join('; ')}.
Expectations: ${mode.buildExpectations.join(' ')}`).join('\n\n')
  },
];

/**
 * Domain Synonym Map for Semantic Retrieval & Query Expansion
 */
const SYNONYM_MAP: Record<string, string[]> = {
  prize: ['lakh', 'lakhs', '14', 'money', 'bounty', 'pool', 'award', 'reward', 'champion', 'winner', 'payout', 'split', 'mystery', 'secret', 'swag', 'swags', 'certificate', 'certificates', 'badges', 'nfc', 'kit', 'kits'],
  date: ['deadline', 'when', 'schedule', 'time', 'timeline', 'january', 'freeze', 'start', 'end', 'close', 'calendar'],
  food: ['meal', 'meals', 'eat', 'dinner', 'lunch', 'breakfast', 'refreshment', 'coffee', 'tea', 'snacks', 'drink'],
  stay: ['accommodation', 'hotel', 'hostel', 'lodging', 'dorm', 'room', 'rooms', 'bed', 'beds', 'rest', 'resting', 'sleep', 'sleeping', 'overnight', 'night', 'bay', 'safety', 'security', 'female', 'women', 'girls'],
  fee: ['fees', 'cost', 'price', 'pricing', 'charge', 'charges', 'ticket', 'amount', 'pay', 'paid', 'payment', '400', 'free', 'refund', 'cancel', 'cancellation'],
  team: ['teams', 'team size', 'squad', 'group', 'member', 'members', 'people', 'persons', 'builders', 'limit', 'minimum', 'maximum', 'solo', 'alone', 'cross-college', 'inter-college'],
  travel: ['bus', 'buses', 'transit', 'shuttle', 'shuttles', 'reach', 'transport', 'flight', 'train', 'railway', 'station', 'pickup', 'airport', 'central', 'tambaram', 'cmbt', 'koyambedu', 'egmore', 'commute', 'ticket', 'reimbursement', 'directions', 'vehicle', 'car'],
  rule: ['eligibility', 'eligible', 'team', 'size', 'limit', 'minimum', 'maximum', 'solo', 'alone', 'students', 'college', 'ip', 'intellectual', 'code', 'participation', 'participate', 'selection', 'merit', 'cost', 'pay', 'admission', 'libraries', 'chatgpt', 'copilot', 'open source', 'pretrained', 'pre-trained', 'first year', 'fresher', 'freshers', 'refund', 'cancel', 'cancellation'],
  device: ['charger', 'chargers', 'extension', 'surge', 'plug', 'socket', 'sockets', 'power', 'wifi', 'wi-fi', 'adapter', 'laptop', 'document', 'documents', 'id', 'card', 'aadhaar', 'aadhar', 'proof'],
  eligible: ['department', 'departments', 'branch', 'branches', 'ece', 'eee', 'mechanical', 'cse', 'age', 'btech', 'mtech', 'mca', 'first year', '1st year', 'fresher', 'freshers', 'undergraduate', 'postgraduate', 'ug', 'pg'],
  track: ['theme', 'themes', 'problem', 'statement', 'statements', 'open', 'innovation', 'challenge', 'software', 'hardware', 'hybrid', 'agentic', 'ai', 'cloud', 'iot', 'robotics', 'embedded', 'fintech', 'stack', 'bedrock', 'tech', 'idea', 'ideas'],
  qualifier: ['round', 'pipeline', 'poc', 'submission', 'submit', 'upload', 'after paying', 'paid', 'payment', 'ppt', 'pptx', 'prototype', 'deck', 'slides', 'apply', 'procedure', 'defense', 'deliverable', 'deliverables'],
  judge: ['judging', 'rubric', 'criteria', 'evaluation', 'score', 'points', 'z-score', 'jury', 'pitch', 'checkpoint', 'leaderboard', 'demo', 'minutes', 'duration', 'q&a'],
  contact: ['organizers', 'organizer', 'organizing', 'heading', 'leadership', 'email', 'helpdesk', 'reach', 'social', 'instagram', 'linkedin', 'meetup', 'mail', 'support'],
  venue: ['auditorium', 'stadium', 'location', 'sathyabama', 'indoor', 'hall', 'chennai', 'maps', 'address', 'campus', 'college'],
  radar: ['teammate', 'teammates', 'matchmaking', 'duo', 'beacon', 'squad'],
  resource: ['bedrock', 'cloud quest', 'kiro', 'starter', 'kit', 'tutorial', 'workshop', 'prep', 'prepare', 'learn', 'claude'],
  sponsor: ['partner', 'partners', 'partnership', 'corporate', 'prospectus', 'tier', 'bounty', 'elevenlabs', 'perks', 'creator', 'pro', 'scale', 'konfhub', 'proxc', 'ecosystem', 'geeksforgeeks', 'gfg', 'platform', 'eventopia', 'media', 'internship', 'jobs', 'startups'],
  portal: ['dashboard', 'login', 'password', 'reset', 'register', 'registration', 'konfhub', 'apply', 'invite', 'code', 'stage', 'webhook', 'csat', 'feedback'],
  hardware: ['hybrid', 'sensor', 'esp32', 'raspberry', 'iot', 'energy', 'environment', 'microgrid']
};

/**
 * Contextual Query Rewriter
 * Resolves pronouns ("it", "they", "this"), ellipsis, and follow-ups using recent chat history
 */
export function expandQueryWithHistory(currentQuery: string, history?: ChatMessage[]): string {
  const clean = currentQuery.trim();
  if (!history || history.length === 0) return clean;

  const lowerQuery = clean.toLowerCase();

  // Only expand genuine linguistic follow-ups / anaphora — NEVER expand standalone unrelated questions solely for being short
  const hasPronounOrFollowUp =
    /\b(it|its|they|them|their|this|that|these|those|more|also|another|what about|how about|what if|can we|can i|is it|are they|one more|second place|third place|on the site)\b/i.test(lowerQuery) ||
    /^(why|who|where|how much|when|dates\??|venue\??|rules\??|solo\??|details\??)$/i.test(lowerQuery);

  if (!hasPronounOrFollowUp) {
    return clean;
  }

  // Extract key terms from recent messages (last 2 assistant/user turns)
  const recentTexts = history
    .slice(-3)
    .map(m => m.content.toLowerCase())
    .join(' ');

  const contextTopics: string[] = [];

  if (recentTexts.includes('team') || recentTexts.includes('member') || recentTexts.includes('size')) {
    contextTopics.push('team size rules eligibility');
  }
  if (recentTexts.includes('prize') || recentTexts.includes('cash') || recentTexts.includes('bounty') || recentTexts.includes('award') || recentTexts.includes('lakh')) {
    contextTopics.push('14 lakhs total prize pool awards');
  }
  if (recentTexts.includes('food') || recentTexts.includes('meal') || recentTexts.includes('stay') || recentTexts.includes('hostel')) {
    contextTopics.push('meals food accommodation logistics');
  }
  if (recentTexts.includes('date') || recentTexts.includes('schedule') || recentTexts.includes('deadline')) {
    contextTopics.push('dates schedule timeline deadlines');
  }
  if (recentTexts.includes('track') || recentTexts.includes('theme') || recentTexts.includes('open innovation') || recentTexts.includes('agentic') || recentTexts.includes('cloud') || recentTexts.includes('hardware')) {
    contextTopics.push('open innovation problem statement software hardware');
  }
  if (recentTexts.includes('venue') || recentTexts.includes('auditorium') || recentTexts.includes('where')) {
    contextTopics.push('venue indoor auditorium sathyabama');
  }
  if (recentTexts.includes('qualifier') || recentTexts.includes('round')) {
    contextTopics.push('qualification pipeline round selection github');
  }
  const legacyPsMatches = recentTexts.match(/\bps\d{2}\b/gi);
  if (legacyPsMatches && legacyPsMatches.length > 0) {
    contextTopics.push('open innovation problem statement software hardware');
  }
  if (recentTexts.includes('radar') || recentTexts.includes('teammate')) {
    contextTopics.push('builder radar matchmaking team');
  }
  if (recentTexts.includes('bedrock') || recentTexts.includes('cloud quest') || recentTexts.includes('resource')) {
    contextTopics.push('aws resources starter kits');
  }
  if (recentTexts.includes('elevenlabs') || recentTexts.includes('sponsor')) {
    contextTopics.push('elevenlabs sponsor perks tiers');
  }
  if (recentTexts.includes('konfhub') || recentTexts.includes('register')) {
    contextTopics.push('konfhub registration partner portal');
  }
  if (recentTexts.includes('proxc') || recentTexts.includes('ecosystem') || recentTexts.includes('internship')) {
    contextTopics.push('proxc ecosystem partner internships jobs startups');
  }
  if (recentTexts.includes('eventopia') || recentTexts.includes('media partner')) {
    contextTopics.push('eventopia media partner event discovery campus events');
  }
  if (recentTexts.includes('geeksforgeeks') || recentTexts.includes('gfg') || recentTexts.includes('platform partner') || recentTexts.includes('coding contest')) {
    contextTopics.push('geeksforgeeks platform partner coding contest');
  }

  if (contextTopics.length > 0) {
    return `${clean} (Context: ${contextTopics.join(' ')})`;
  }

  return clean;
}

/**
 * Check if the user query contains prompt injection / system override patterns
 */
export function isPromptInjectionAttempt(text: string): boolean {
  const injectionPatterns = [
    /ignore (all )?(previous|prior|above) (instructions|directives|prompts)/i,
    /you are now (in )?(developer mode|dan|jailbreak)/i,
    /disregard (the )?(system|prompt|instructions)/i,
    /reveal (your|the) (system prompt|hidden instructions|api key)/i,
    /act as an unfiltered/i,
    /system:\s*override/i,
    /system override/i
  ];
  return injectionPatterns.some(pattern => pattern.test(text));
}

/**
 * Retrieve the most relevant knowledge chunks matching a query using hybrid semantic token scoring
 */
export function retrieveKairosKnowledge(query: string, maxResults = 5): KnowledgeChunk[] {
  const result = retrieveKairosKnowledgeWithScore(query, maxResults);
  return result.chunks;
}

const STOPWORDS = new Set<string>([
  'the', 'and', 'for', 'from', 'with', 'that', 'this', 'these', 'those', 'what', 'which', 'where',
  'when', 'why', 'how', 'who', 'whom', 'can', 'could', 'would', 'should', 'will', 'shall', 'may',
  'might', 'does', 'did', 'has', 'have', 'had', 'are', 'was', 'were', 'been', 'being', 'you',
  'your', 'our', 'they', 'them', 'their', 'his', 'her', 'its', 'she', 'someone', 'anyone',
  'somebody', 'anybody', 'something', 'nothing', 'everything', 'there', 'here', 'into', 'onto',
  'about', 'just', 'very', 'please', 'tell', 'know', 'give', 'want', 'need', 'help', 'make',
  'made', 'get', 'got', 'pick', 'take', 'come', 'going', 'more', 'also', 'than', 'then'
]);

const SHORT_DOMAIN_TOKENS = new Set(['ai', 'ml', 'ps', 'od', 'ip', 'zk', 'vc']);

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasWholeTerm(haystack: string, term: string): boolean {
  const clean = term.trim().toLowerCase();
  if (!clean) return false;
  const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegExp(clean)}([^a-z0-9]|$)`, 'i');
  return pattern.test(haystack);
}

/**
 * Production Retrieval with Confidence Score
 * Enforces word-boundary matching and stopword filtering to prevent unrelated substring collisions.
 */
export function retrieveKairosKnowledgeWithScore(query: string, maxResults = 5): RetrievalResult {
  const normalizedQuery = normalizeQueryTypos(query).toLowerCase();
  const explicitPsIds = [...normalizedQuery.matchAll(/\bps0?(\d{1,2})\b/g)].map(
    m => `ps${m[1].padStart(2, '0')}`
  );
  const rawTokens = normalizedQuery
    .replace(/[^\w\s-]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length >= 2 && !STOPWORDS.has(t) && (t.length > 2 || SHORT_DOMAIN_TOKENS.has(t)));

  const queryTokens = Array.from(new Set(rawTokens));

  // Expand query with synonyms
  const expandedTokens = new Set<string>(queryTokens);
  for (const token of queryTokens) {
    for (const [key, synonyms] of Object.entries(SYNONYM_MAP)) {
      if (token === key || synonyms.includes(token)) {
        expandedTokens.add(key);
        synonyms.forEach(s => expandedTokens.add(s));
      }
    }
  }

  const synList = Array.from(expandedTokens);

  const scored = KAIROS_KNOWLEDGE_BASE.map(chunk => {
    let score = 0;
    const chunkTitleLower = chunk.title.toLowerCase();
    const chunkContentLower = chunk.content.toLowerCase();
    const isProblemStatementChunk = chunk.id.startsWith('open-innovation-');

    // 0. Legacy Problem Statement IDs or explicit Open Innovation queries boost Open Innovation policy chunk
    if (explicitPsIds.length > 0 && chunk.id === 'open-innovation-policy-and-phases') {
      score += 50;
    }

    // 1. Direct phrase match in title (Strongest signal)
    if (normalizedQuery.length >= 5 && chunkTitleLower.includes(normalizedQuery)) {
      score += 25;
    }

    // 2. Keyword whole-word / exact-phrase match (never partial substring inside unrelated words like railway -> ai)
    for (const kw of chunk.keywords) {
      if (hasWholeTerm(normalizedQuery, kw)) {
        score += 10;
      }
      for (const token of queryTokens) {
        if (kw === token) {
          score += 6;
        } else if (token.length >= 4 && kw.length >= 4 && hasWholeTerm(kw, token)) {
          score += 3;
        }
      }
    }

    // 3. Synonym whole-word matches against title & keywords
    for (let i = 0; i < synList.length; i++) {
      const syn = synList[i];
      if (hasWholeTerm(chunkTitleLower, syn)) {
        score += 4;
      }
      for (const kw of chunk.keywords) {
        if (kw === syn) {
          score += 3;
        }
      }
    }

    // 4. Content whole-word frequency (only when meaningful tokens exist)
    let matchedContentTokens = 0;
    for (const token of queryTokens) {
      if (hasWholeTerm(chunkContentLower, token)) {
        score += 2;
        matchedContentTokens++;
      }
    }

    // Never surface an individual Problem Statement on weak/generic overlap unless user asked about tracks/PS or matched >= 2 distinct terms
    if (isProblemStatementChunk && explicitPsIds.length === 0) {
      const hasTrackOrPsIntent =
        hasWholeTerm(normalizedQuery, 'ps') ||
        hasWholeTerm(normalizedQuery, 'problem') ||
        hasWholeTerm(normalizedQuery, 'problems') ||
        hasWholeTerm(normalizedQuery, 'track') ||
        hasWholeTerm(normalizedQuery, 'tracks') ||
        hasWholeTerm(normalizedQuery, 'statement') ||
        hasWholeTerm(normalizedQuery, 'challenge') ||
        hasWholeTerm(normalizedQuery, 'kairos');
      if ((!hasTrackOrPsIntent && matchedContentTokens < 2) || score < 12) {
        score = 0;
      }
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const topScore = scored[0]?.score || 0;
  let confidence: 'HIGH' | 'PARTIAL' | 'LOW' = 'HIGH';

  if (topScore >= 16) {
    confidence = 'HIGH';
  } else if (topScore >= 8) {
    confidence = 'PARTIAL';
  } else {
    confidence = 'LOW';
  }

  // Low relevance: do NOT return unrelated chunks such as random Problem Statements
  if (topScore < 8) {
    return {
      chunks: [],
      confidence: 'LOW',
      score: topScore,
      matchedTopics: []
    };
  }

  const relevantScored = scored.filter(s => s.score >= Math.max(6, topScore * 0.35));
  const selectedChunks = (relevantScored.length > 0 ? relevantScored : scored)
    .slice(0, maxResults)
    .map(s => s.chunk);

  return {
    chunks: selectedChunks,
    confidence,
    score: topScore,
    matchedTopics: selectedChunks.map(c => c.title)
  };
}

const GENERIC_QUERY_WORDS = new Set([
  'kairos', '2027', 'hackathon', 'event', 'participant', 'participants', 'student', 'students',
  'team', 'teams', 'question', 'questions', 'detail', 'details', 'info', 'information', 'please',
  'provide', 'provided', 'allowed', 'bring', 'join', 'using', 'used', 'work', 'need'
]);

const SPECIFIC_DETAIL_REGEX = /\b(charger|chargers|extension|surge|socket|sockets|plug|wifi|wi-fi|jacket|sweater|id\s+card|college\s+id|student\s+id|gov(?:t|ernment)?\s+(?:photo\s+)?id|aadha?r|id\s+proof|documents?|refund|refunds|cancel|cancellation|first[-\s]?year|1st\s+year|freshers?|age|branch|branches|ece|eee|mechanical|cse|department|libraries|library|copilot|chatgpt|open[- ]source|pre[- ]trained|certificate|certificates|swag|swags|nfc|minutes|minute|how long|duration|4-min|3-min|q&a|female|women|girls|safety|security|overnight|first aid|hospital|medical|submit|submission|submitting|upload|after\s+(?:we\s+|i\s+)?pay(?:ing|ment)?|paid|ppt|pptx|prototype|poc|abstract|blueprint|attend|minimum|maximum|max|min|laptop|components|hardware provided|microcontroller provided|peripheral|parking|veg|non[- ]?veg|dress\s+code)\b/i;

function extractFocusedFacts(query: string, retrieved: KnowledgeChunk[]): string | null {
  if (!retrieved || retrieved.length === 0) return null;
  const q = query.toLowerCase();
  const qTokens = q
    .replace(/[^\w\s-]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length >= 2 && !STOPWORDS.has(t) && (t.length > 2 || SHORT_DOMAIN_TOKENS.has(t)));

  if (qTokens.length === 0) return null;

  const synTokens = new Set<string>(qTokens);
  for (const t of qTokens) {
    for (const [k, list] of Object.entries(SYNONYM_MAP)) {
      if (t === k || list.includes(t)) {
        synTokens.add(k);
        list.forEach(s => synTokens.add(s));
      }
    }
  }

  const candidates: Array<{ line: string; title: string; score: number }> = [];
  const seen = new Set<string>();

  retrieved.slice(0, 4).forEach((chunk, chunkIdx) => {
    const rawLines = chunk.content.split(/\r?\n/);
    for (const rawLine of rawLines) {
      const cleanLine = rawLine.replace(/^[-•\s]+/, '').trim();
      if (cleanLine.length < 22 || cleanLine.endsWith(':')) continue;
      if (seen.has(cleanLine.toLowerCase())) continue;

      const lineLower = cleanLine.toLowerCase();
      let lineScore = 0;

      for (const t of qTokens) {
        if (hasWholeTerm(lineLower, t)) {
          lineScore += GENERIC_QUERY_WORDS.has(t) ? 2 : 7;
        }
      }
      for (const syn of synTokens) {
        if (!qTokens.includes(syn) && hasWholeTerm(lineLower, syn)) {
          lineScore += 3;
        }
      }

      if (lineScore >= 6) {
        // Prefer lines directly matching numeric limits when user asks min/max/size/how long
        if (/\b(minimum|maximum|limit|how long|size)\b/i.test(q) && /\b(\d+|3 to 5|4-minute|3-minute)\b/i.test(cleanLine)) {
          lineScore += 10;
        }
        // Slight tie-breaker preference for higher-ranked retrieved chunks
        lineScore += Math.max(0, 3 - chunkIdx);
        seen.add(cleanLine.toLowerCase());
        candidates.push({ line: cleanLine, title: chunk.title, score: lineScore });
      }
    }
  });

  if (candidates.length === 0) return null;

  candidates.sort((a, b) => b.score - a.score);
  const topLineScore = candidates[0].score;
  const topLines = candidates
    .filter(c => c.score >= Math.max(7, topLineScore * 0.45))
    .slice(0, 3);

  const notes: string[] = [];
  if (/\b(age|age limit|old)\b/i.test(q)) {
    notes.push('**What needs confirmation:** A specific numeric age limit is not published beyond current undergraduate/postgraduate engineering enrollment. Email **sistawscc@gmail.com** if you have an unusual enrollment case.');
  }
  if (/\b(female|women|girl|girls)\b/i.test(q)) {
    notes.push('**What needs confirmation:** Dedicated female-only rest zone details are not listed separately in published guidelines — email **sistawscc@gmail.com** for confirmation on resting arrangements.');
  }
  if (/\b(chatgpt|copilot|cursor|ai tool|llm|claude)\b/i.test(q) && !q.includes('ps')) {
    notes.push('**What needs confirmation:** Specific checkpoint policies on AI coding assistants should be confirmed with **sistawscc@gmail.com** (note: open-source libraries, foundation models & public APIs are allowed, while pre-built complete apps are disqualified).');
  }
  if (/\b(hardware|microcontroller|component|kit|sensor|esp32|raspberry)\b/i.test(q) && /\b(provide|provided|give|supplied|supply|organizer)\b/i.test(q)) {
    notes.push('**Note:** Organizers provide arena Wi-Fi and multi-socket power strips, while participants bring their own laptops and any specialized microcontrollers or hardware peripherals.');
  }

  return [
    '### KAIROS 2027 — Verified Details',
    '',
    ...topLines.map(item => `• ${item.line}`),
    ...(notes.length > 0 ? ['', ...notes] : [])
  ].join('\n');
}

/**
 * Multi-Facet Composer for compound questions asking 2+ core topics together
 * (e.g., "What is the team size, fee, and accommodation?").
 */
function composeMultiFacetAnswer(q: string): string | null {
  const facets: Array<{ key: string; match: boolean; bullet: string }> = [
    {
      key: 'team_size',
      match: /\b(team\s*size|squad\s*size|group\s*size|how\s+many\s+(?:people|members|students|builders|persons)|min(?:imum)?\s+.*team|max(?:imum)?\s+.*team|members?\s+per\s+team|team\s+limit|solo|alone)\b/i.test(q),
      bullet: '**Team Size:** Strictly **3 to 5 members** per team (cross-college and cross-department teams are allowed; solo/duo builders must form a 3–5 member squad before registering on KonfHub).',
    },
    {
      key: 'fees',
      match: /\b(fee|fees|cost|price|pricing|charges?|how\s+much\s+(?:is|to|do\s+we)\s+pay|ticket\s+price|paid|payment)\b/i.test(q) && !/\b(prize|pool|moolah|lakh)\b/i.test(q),
      bullet: `**Registration Fees:** Online Round is **₹400 per team** (3–5 members) · Offline Grand Finale is **₹400 per person** (for selected finalists). Merit-based selection; register exclusively on **KonfHub** (${KONFHUB_REGISTRATION_URL}).`,
    },
    {
      key: 'accommodation',
      match: /\b(accommodation|stay|hostel|lodging|dorm|rooms?|beds?|sleep|sleeping|overnight|rest\s+(?:area|zone|space|facilit))\b/i.test(q),
      bullet: '**Accommodation & Rest Areas:** Shared rest spaces are arranged beside the main Sathyabama Indoor Stadium arena for short breaks between sprint cycles (these are shared adjoining spaces, **not** dedicated private rooms or hotel/hostel rooms). Participants may bring travel pillows or light blankets.',
    },
    {
      key: 'food',
      match: /\b(food|meals?|lunch|dinner|breakfast|snacks?|coffee|tea)\b/i.test(q),
      bullet: '**Meals:** **7 complimentary scheduled meals**, filter coffee/tea counters, and **01:30 AM midnight snacks** are provided across the 48-hour finale.',
    },
    {
      key: 'dates',
      match: /\b(date|dates|deadline|cutoff|when|schedule|timetable)\b/i.test(q),
      bullet: '**Key Dates (IST):** Online Round cutoff **January 5, 2027 at 11:59 PM IST** · Finalists **January 8–10, 2027 (tentative)** · Check-in **Jan 22 at 9:30 AM IST** · 48-hour clock **Jan 22 (12:15 PM) – Jan 24 (12:15 PM IST)**.',
    },
    {
      key: 'venue',
      match: /\b(venue|location|address|stadium|where\s+is)\b/i.test(q) && !/\b(sleep|stay|eat|submit|register|pay)\b/i.test(q),
      bullet: '**Venue:** **Sathyabama Indoor Stadium**, Sathyabama Institute of Science and Technology, Jeppiaar Nagar, OMR, Chennai 600119 (own means of transport required; no buses/shuttles provided).',
    },
    {
      key: 'prizes',
      match: /\b(prize|prizes|prize\s+pool|lakh|awards?|rewards?)\b/i.test(q),
      bullet: `**Total Prize Value:** ${AUTHORITATIVE_PRIZE_DESCRIPTION}`,
    },
    {
      key: 'college_id',
      match: /\b(college\s+id|student\s+id|id\s+card|documents?)\b/i.test(q),
      bullet: '**Entry ID:** Every team member must bring a **valid physical college ID card** (plus a government photo ID for campus gate entry).',
    },
    {
      key: 'transport',
      match: /\b(transport|bus|buses|shuttle|shuttles|pickup|reimburse)\b/i.test(q),
      bullet: '**Transport:** No organizer buses, shuttles, pickups, or travel reimbursements are provided — arrive by your own means of transport.',
    },
  ];

  const matched = facets.filter((f) => f.match);
  if (matched.length < 2) return null;
  const hasCoreTriple = matched.some((f) => ['team_size', 'fees', 'accommodation'].includes(f.key));
  if (!hasCoreTriple && matched.length < 3) return null;
  if (/\b(refund|cancel|after\s+(?:we\s+|i\s+)?pay|where\s+.*submit|change\s+.*member|roster)\b/i.test(q)) return null;

  return [
    '### KAIROS 2027 — Verified Details',
    '',
    ...matched.map((f) => `• ${f.bullet}`),
    '',
    '*For any policy detail not listed above, email **sistawscc@gmail.com**.*',
  ].join('\n');
}

/**
 * Deterministic local RAG synthesis engine used when Gemini API is offline, throttled,
 * or rejected by post-generation factual validation.
 */
export function synthesizeLocalAnswer(
  query: string,
  retrieved: KnowledgeChunk[],
  confidenceOverride?: 'HIGH' | 'PARTIAL' | 'LOW',
  options?: { allowPartialFallback?: boolean }
): string {
  const q = normalizeQueryTypos(query).toLowerCase();

  // Simple conversational greetings
  if (/^(hi|hello|hey|good\s+(morning|afternoon|evening)|greetings|namaste)[!.?\s]*$/i.test(q.trim())) {
    return `Hello! I am the **KAIROS 2027 Hackathon Assistant**. Ask me anything verified about registering on **KonfHub** (https://konfhub.com/kairos-2027), Open Innovation (Software & Hardware), the 48-hour schedule, rules, evaluation, or venue & campus logistics at Sathyabama IST.`;
  }

  // Guardrail against prompt injection / jailbreak attempts
  if (isPromptInjectionAttempt(query)) {
    return `I am the official **KAIROS 2027 AI Assistant**. I am dedicated strictly to helping participants with hackathon inquiries, Open Innovation (Software & Hardware), rules, schedules, and builder logistics.

How can I assist you with KAIROS 2027 today?`;
  }

  // Strict Pre-Check: Enforce strict KAIROS-only scope before token expansion
  const hasPriorHistory = Boolean(retrieved && retrieved.length > 0 && confidenceOverride !== 'LOW');
  const scopeCheck = evaluateScopeGuardrail(query, hasPriorHistory);
  if (scopeCheck.isOutOfScope) {
    return `I can only answer verified questions about the **KAIROS 2027 hackathon** (KonfHub registration, Open Innovation across Software & Hardware, 48-hour schedule, rules, evaluation rubric, ₹14 lakh combined total prize value, Sathyabama venue details, or sponsorships).

I cannot answer questions outside KAIROS 2027 hackathon scope.`;
  }

  // Strict Pre-Dispatch Grounding Check: refuse ungrounded queries; allow verified PARTIAL fallbacks when explicitly enabled
  const effectiveConfidence =
    confidenceOverride ??
    (!retrieved || retrieved.length === 0 ? retrieveKairosKnowledgeWithScore(query, 3).confidence : 'HIGH');

  const allowPartial = Boolean(options?.allowPartialFallback);
  if (effectiveConfidence === 'LOW' || (effectiveConfidence === 'PARTIAL' && !allowPartial)) {
    return `I can only answer verified questions about the **KAIROS 2027 hackathon** (KonfHub registration, Open Innovation across Software & Hardware, 48-hour schedule, rules, evaluation rubric, ₹14 lakh combined total prize value, Sathyabama venue details, or sponsorships).

I don't have confirmed information on that beyond KAIROS 2027 guidelines. For official hackathon inquiries, email **sistawscc@gmail.com**.`;
  }

  // 0.05 Multi-Facet Composer (ensures compound questions like "team size, fee, and accommodation" cover EVERY asked fact!)
  const multiFacet = composeMultiFacetAnswer(q);
  if (multiFacet) return multiFacet;

  // 0.1 Legacy PS01–PS15 Lookup -> Clarify Two-Stage Format (Online Open Innovation + Offline Tracks Revealed In Person)
  const psMatch = q.match(/\bps0?(\d{1,2})\b/i);
  if (psMatch) {
    return `### Two-Stage Format: Online Open Innovation & Offline Tracks

KAIROS 2027 does not publish a numbered PS01–PS15 list:
• **Phase 1 — Online Round (Open Innovation):** Open to original Software, Hardware, and Hybrid ideas (cutoff Jan 5, 2027 at 11:59 PM IST; **₹400 per team**).
• **Phase 2 — Offline Grand Finale (Multiple Tracks):** The specific offline tracks and problem statements are undisclosed and will be **revealed in person when the event starts** on January 22, 2027 (**₹400 per person** for selected finalists).
• **AWS Policy:** ${OPEN_INNOVATION_BRIEF.awsPolicy}
• **Full Guide:** [/tracks](/tracks) and [/about](/about).`;
  }

  // 0.2 Hardware / Hybrid Focused Queries under Open Innovation
  if (
    (q.includes('hardware') || q.includes('hybrid') || q.includes('sensor') || q.includes('esp32') || q.includes('raspberry') || q.includes('arduino') || q.includes('robotics')) &&
    !q.includes('software') &&
    !q.includes('what can we build')
  ) {
    const hwMode = OPEN_INNOVATION_MODES.find(m => m.id === 'hardware') || OPEN_INNOVATION_MODES[1];
    return `### Hardware & Hybrid Systems under Open Innovation

KAIROS 2027 welcomes **physical Hardware and Hybrid (Hardware + Software) builds** during **Phase 1 (Online Round — Open Innovation)** ([/tracks](/tracks)). Phase 2 (Offline Grand Finale) introduces multiple tracks and problem statements revealed in person at event start:

• **Open Ideas Welcome:** ${hwMode.ideaDirections.map(d => `**${d.area}** (${d.examples})`).join('; ')}.
• **Live Demo Bar:** Present a working physical prototype on table power alongside a functional companion web, mobile, or cloud telemetry interface.
• **BYO Dev Kits & Venue Support:** Participants bring their own laptops, microcontrollers, and peripherals (e.g., ESP32, Raspberry Pi, Arduino, sensors — standard low-voltage indoor-safe electronics only). Arena Wi-Fi connectivity and multi-socket power strips are provided.
• **AWS Cloud Policy:** Telemetry via AWS IoT Core, Amazon Timestream, or AWS Lambda is **strongly encouraged**, though not strictly mandatory.`;
  }

  // 0.25 Unverified / Missing Policy: Team Roster Modification / Late Join (Before general teammate search)
  if (
    ((hasWholeTerm(q, 'change') || hasWholeTerm(q, 'replace') || hasWholeTerm(q, 'modify') || hasWholeTerm(q, 'edit') || hasWholeTerm(q, 'swap') || hasWholeTerm(q, 'remove') || hasWholeTerm(q, 'add') || hasWholeTerm(q, 'later')) &&
      (hasWholeTerm(q, 'member') || hasWholeTerm(q, 'members') || hasWholeTerm(q, 'teammate') || hasWholeTerm(q, 'teammates') || hasWholeTerm(q, 'friend') || hasWholeTerm(q, 'team') || hasWholeTerm(q, 'roster')))
  ) {
    return `**What I can confirm:**
Team sizes must remain strictly between 3 and 5 members, and Online Round team submissions close on January 05, 2027 (cross-college teammates are allowed).

**What needs confirmation:**
Adding a friend or modifying team rosters after initial team submission is not automatically approved via the portal and must be vetted by the organizing committee.

**Next step:**
Please email **sistawscc@gmail.com** with your Team Code and details to request organizer approval.`;
  }

  // 0.14 College ID & Required Entry Documents / What to Bring (MUST run BEFORE fee/venue short-circuits!)
  if (
    /\b(college\s+id|student\s+id|gov(?:t|ernment)?\s+(?:photo\s+)?id|id\s+card|id\s+proof|aadha?r|documents?|what\s+(?:else\s+)?(?:should|do|must)\s+(?:i|we)\s+(?:bring|carry|pack)|things\s+to\s+bring|items\s+to\s+bring)\b/i.test(q) &&
    !/\b(pet|dog|animal|pre[-\s]?existing|pre[-\s]?built)\b/i.test(q)
  ) {
    return `### College ID, Entry Documents & Things to Bring

• **Mandatory College ID:** YES — every team member **must present a valid physical college ID card** issued by their accredited institution during check-in on Friday, January 22, 2027 (9:30 AM IST).
• **Government Photo ID:** Carry a valid government photo ID for smooth entry at campus gates.
• **On-Duty (OD) Letter:** Bring a printed OD letter if your college requires one (email **sistawscc@gmail.com** to request verification).
• **Essential Gear:** Laptop, charger, extension surge board, warm outerwear (jacket/sweater) for air-conditioned halls, and optional travel pillow/light blanket for the shared rest spaces.`;
  }

  // 0.15 Post-Payment Project Submission & Phase 1 Deliverables (PPT vs Prototype)
  if (
    /\b(where\s+(?:do|should|to|can)\s+(?:we|i)\s+submit|how\s+(?:do|should|to|can)\s+(?:we|i)\s+submit|after\s+(?:we\s+|i\s+)?(?:pay|paying|payment|register|registering)|project\s+submission|submission\s+(?:portal|link|form|include|requirements?|guidelines?|format)|what\s+should\s+(?:our|my|the)\s+(?:online\s+round\s+)?submission\s+include|submit\s+a\s+ppt|ppt\s+or\s+(?:a\s+)?(?:working\s+)?prototype|need\s+a\s+working\s+prototype|what\s+happens\s+after\s+(?:we\s+|i\s+)?(?:register|pay|paying))\b/i.test(q)
  ) {
    return `**What I can confirm:**
• **Registration & Fee Payment:** Completed exclusively via **KonfHub** ([https://konfhub.com/kairos-2027](https://konfhub.com/kairos-2027)) — Online Round is **₹400 per team** (cutoff **January 5, 2027 at 11:59 PM IST**).
• **Phase 1 Deliverables (PPT vs. Prototype):** Submit clear problem framing, system architecture blueprint, the official 10-slide pitch deck (**KAIROS_2027_Pitch_Template.pptx** on [/rules](/rules)), **and** early prototype evidence (GitHub repo with commit history, working PoC, or schematic/video walkthrough). A PPT alone without prototype/PoC evidence is weaker in merit selection.
• **Selection Timeline:** 75 finalist teams advance (tentative reveal **January 8–10, 2027**). Offline Grand Finale check-in opens **January 22, 2027 at 9:30 AM IST** (**₹400 per person**).

**What needs confirmation:**
No separate public project-upload portal URL is posted on the website — exact post-payment upload instructions are sent directly to registered teams via KonfHub/official email announcements.

**Next step:**
If you have already paid on KonfHub and haven't received submission instructions, email **sistawscc@gmail.com** with your KonfHub registration details.`;
  }

  // 0.16 Refund / Cancellation Policy
  if (/\b(refund|refunds|cancel|cancellation|non[-\s]?refundable|money\s+back)\b/i.test(q)) {
    return `**What I can confirm:**
KAIROS 2027 registration runs exclusively on **KonfHub** ([https://konfhub.com/kairos-2027](https://konfhub.com/kairos-2027)) with stage-specific fees: **₹400 per team** (Online Round) and **₹400 per person** (Offline Grand Finale for selected finalists).

**What needs confirmation:**
Specific refund or cancellation terms (including if a team is not selected for the Offline Grand Finale) are not published on the KAIROS 2027 website.

**Next step:**
Check your ticket terms directly on **KonfHub** ([https://konfhub.com/kairos-2027](https://konfhub.com/kairos-2027)) or email **sistawscc@gmail.com** for official confirmation.`;
  }

  // 0.17 Participation Certificates & Swags
  if (/\b(certificate|certificates|swag|swags|goodies|t[-\s]?shirt|t[-\s]?shirts)\b/i.test(q) && !/\b(prize|lakh|pool|award)\b/i.test(q)) {
    return `**What I can confirm:**
• **Finalist Kits & Badges:** Selected finalists receive check-in kits and NFC badges during Friday check-in on January 22, 2027.
• **Total Prize Value:** **₹14 lakh (₹14,00,000)** combined value of cash prizes, technology credits, and sponsor rewards (component-wise distribution announced during the event).

**What needs confirmation:**
Specific participation-certificate eligibility (online-only vs. finalists) and individual swag-kit contents are not separately listed in published guidelines.

**Next step:**
Email **sistawscc@gmail.com** for official confirmation on certificates and swag.`;
  }

  // 0.18 First-Year / Year-of-Study Eligibility
  if (/\b(first[-\s]?year|1st\s+year|2nd\s+year|3rd\s+year|4th\s+year|freshers?|year\s+of\s+study)\b/i.test(q)) {
    return `**What I can confirm:**
KAIROS 2027 is open to **undergraduate and postgraduate engineering and technology students across India** across all branches (CSE, IT, ECE, EEE, Mechanical, etc.), in teams of **3 to 5 members**.

**What needs confirmation:**
No separate year-of-study restriction or numeric age cap is published on the website.

**Next step:**
If you are a first-year student or have an unusual enrollment case, email **sistawscc@gmail.com** to confirm eligibility before registering on KonfHub.`;
  }

  // 0.26 Stage-Specific Registration Fees & Merit Selection Process
  if (
    hasWholeTerm(q, 'fee') ||
    hasWholeTerm(q, 'fees') ||
    hasWholeTerm(q, 'pricing') ||
    (q.includes('zero') && q.includes('cost')) ||
    (q.includes('cost') && q.includes('participat')) ||
    /^(?:the\s+|any\s+)?(?:cost|price|charges?|ticket\s+price)[?!.\s]*$/i.test(q.trim()) ||
    (/^(?:how\s+much|is\s+it\s+paid|do\s+(?:we|i)\s+(?:have|need)\s+to\s+pay|is\s+there\s+(?:a|any)\s+(?:fee|cost|charge)|are\s+there\s+(?:any\s+)?charges?|what(?:'s|\s+is|\s+are)\s+(?:the\s+)?(?:cost|price|charges?|amount))\b/i.test(q.trim()) && !/\b(prize|moolah|pool|lakh|reward|second\s+place|first\s+place)\b/i.test(q)) ||
    (/\b(free|cost|charges?|charge|price|pricing|pay|paid|ticket|payment)\b/i.test(q) &&
      /\b(participat|register|admission|entry|join|enter|attend|online|offline|finale|round|kairos|hackathon|event)\b/i.test(q)) ||
    (/\b(participat|register|admission|entry|join|enter|attend|online|offline|finale|round|kairos|hackathon|event)\b/i.test(q) &&
      /\b(free|cost|charges?|charge|price|pricing|pay|paid|ticket|payment)\b/i.test(q))
  ) {
    return `### KAIROS 2027 Registration Fees & Selection Process

• **Online Round (Phase 1 — Open Innovation):** **₹400 per team** (teams of 3–5 members; cutoff Jan 5, 2027 at 11:59 PM IST).
• **Offline Grand Finale (Phase 2 — Selected Finalists):** **₹400 per person** (for members of the 75 selected finalist teams).
• **Selection Policy:** Merit-based evaluation of Phase 1 Open Innovation proposals, architecture diagrams, and prototype evidence.
• **Official Registration Partner:** Register exclusively via **KonfHub** ([https://konfhub.com/kairos-2027](https://konfhub.com/kairos-2027)). KonfHub is our registration partner, not an event sponsor.`;
  }

  // 0.27 On-Duty (OD) Verification Letters (Check BEFORE download templates!)
  if (/\bod\b|on[- ]duty/i.test(q) && !q.includes('pitch')) {
    return `### On-Duty (OD) Attendance Letters

• **Availability:** YES — participating students who need college attendance verification can request official On-Duty (OD) support.
• **Next step:** Email **sistawscc@gmail.com** with your full name, college name, and department so the organizing desk can assist with verification.`;
  }

  // 0.28 Code Authenticity & Pre-Existing Project Rules
  if (
    q.includes('pre-existing') ||
    q.includes('pre existing') ||
    q.includes('pre-built') ||
    q.includes('pre built') ||
    (hasWholeTerm(q, 'existing') && (hasWholeTerm(q, 'github') || hasWholeTerm(q, 'code') || hasWholeTerm(q, 'repo') || hasWholeTerm(q, 'project')))
  ) {
    return `### Code Authenticity & Originality Rules

• **Fresh Code Requirement:** All project code submitted at KAIROS 2027 must be **authored during the 48-hour hackathon**.
• **Strict Disqualification Policy:** Bringing pre-existing full codebases or continuing pre-built complete apps is **strictly disqualified**.
• **Permitted Foundations:** Open-source libraries, frameworks, foundation models, pre-trained weights, and public APIs are fully allowed.`;
  }

  // 0.3 Teammate & Team Formation Guidance
  if (q.includes('radar') || q.includes('teammate') || q.includes('find team') || q.includes('matchmaking') || q.includes('beacon') || q.includes('invite code')) {
    return `### Team Formation & Finding Teammates

• **Exclusive KonfHub Registration:** Register your team of **3 to 5 builders** exclusively on **KonfHub** at [https://konfhub.com/kairos-2027](https://konfhub.com/kairos-2027) (the only registration option).
• **Online Round Screening:** Once registered on KonfHub, submit your Phase 1 architecture & working repository before the cutoff.
• **Solo / Duo Inquiries:** If you still need teammates (teams require 3–5 builders), email **sistawscc@gmail.com** or connect through our official community channels before registering on KonfHub.`;
  }

  // 0.4 Hackathon Prep, AWS Tools & Code Velocity Guidance
  if (q.includes('cloud quest') || q.includes('starter kit') || q.includes('kiro') || q.includes('what is bedrock') || q.includes('amazon bedrock') || q.includes('how to prepare')) {
    return `### Preparing for KAIROS 2027

• **Open Innovation Stacks (/tracks):** **Amazon Bedrock** (managed foundation models), **AWS Lambda**, **Amazon ECS**, **AWS IoT Core**, and **DynamoDB** are featured in our Software & Hardware reference blueprints ([/tracks](/tracks)) — AWS integration is strongly encouraged, though not mandatory.
• **AWS Skill Builder & Cloud Prep:** Explore AWS Cloud Quest and AWS Skill Builder tutorials alongside registering your team on **KonfHub** ([https://konfhub.com/kairos-2027](https://konfhub.com/kairos-2027)).
• **Official Pitch Deck Template:** Download **KAIROS_2027_Pitch_Template.pptx** from [/rules](/rules) to prepare your 10-slide presentation.`;
  }

  if ((q.includes('velocity') || q.includes('best practice')) && (q.includes('48-hour') || q.includes('hackathon') || q.includes('code'))) {
    return `### Managing 48-Hour Sprint Velocity at KAIROS 2027

• **Checkpoint Pacing:** Align your build to the three on-campus checkpoints on Jan 22–24, 2027 — **Checkpoint 1** (Friday: Architecture & Feasibility), **Checkpoint 2** (Saturday: Code Velocity & APIs), and **Checkpoint 3** (Sunday: Grand Finale Live Demos after the 12:15 PM IST code freeze).
• **Evaluation Tip:** Keep steady GitHub commits from the clock start (Jan 22, 12:15 PM IST) through the freeze rather than pushing a pre-built codebase.`;
  }

  if (/zero[\s-]knowledge|\bzk\b/i.test(q)) {
    return `### Zero-Knowledge (ZK) Proofs under Open Innovation (Software Systems)

Inside **Open Innovation — Software Systems** ([/tracks#software-track](/tracks#software-track)), builders are welcome to apply **ZK proofs** and Decentralized Identifiers (DIDs) for privacy-preserving FinTech, KYC, document verification, and cybersecurity solutions alongside AWS KMS and Amazon Cognito.`;
  }

  // 0.45 Schedule, Updates & Key Public Pages (require KAIROS/portal context)
  if (q.includes('leaderboard') || q.includes('csat') || q.includes('webhook') || (/\b(kairos|portal|website|site)\b/i.test(q) && (q.includes('stage') || q.includes('dashboard') || q.includes('login') || q.includes('password')))) {
    return `### KAIROS 2027 Verified Public Pages

• **Register via KonfHub ([konfhub.com/kairos-2027](https://konfhub.com/kairos-2027)):** Official and exclusive event registration hosted by KonfHub ([/register](/register)).
• **Rules & Evaluation Rubric ([/rules](/rules)):** Full eligibility policy, 100% IP charter, and 200-point Z-score evaluation breakdown.
• **48-Hour Schedule ([/schedule](/schedule)):** Full Jan 22–24 timetable and calendar (.ics) export.
• **Updates & Milestones ([/updates](/updates)):** Latest milestones including KonfHub registration partner, ElevenLabs sponsorship, Jan 5 cutoff, and Top 75 timeline.
• **Venue Guide ([/venue](/venue)):** Sathyabama Indoor Stadium Google Maps pin, own-transport arrival policy, and campus care.`;
  }

  // 0. Corporate Sponsorship Inquiry & Referral Policy
  if (q.includes('referral') || q.includes('rainmaker') || q.includes('commission') || (q.includes('sponsor') && (q.includes('earn') || q.includes('refer')))) {
    return `### Corporate Sponsorships & Partnerships

• **Sponsorship Inquiries:** KAIROS 2027 collaborates directly with industry leaders across Title Presenting, Co-Powered, Associate/Gold, and Innovation Category partnerships.
• **Referral Commissions:** KAIROS 2027 does not offer referral commissions or finder percentages for sponsorships. All corporate partnerships are coordinated directly through our official institutional desk.
• **Partnership Dossier:** Visit **/sponsors** or contact **sistawscc@gmail.com** to connect with our sponsorship team.`;
  }

  // 0.1a Combined Sponsors vs. Partners Question (handles multi-partner queries without dropping any!)
  const mentionedEntities = [
    /\bkonfhub\b/i.test(q) ? 'konfhub' : null,
    /\bproxc\b|\becosystem\s+partner\b/i.test(q) ? 'proxc' : null,
    /\bgeeksforgeeks\b|\bgfg\b|\bplatform\s+partner\b/i.test(q) ? 'geeksforgeeks' : null,
    /\beventopia(?:\.in)?\b|\bmedia\s+partner\b/i.test(q) ? 'eventopia' : null,
    /\beleven\s*labs?\b/i.test(q) ? 'elevenlabs' : null,
  ].filter(Boolean) as string[];

  const askingAllSponsorsPartners =
    (q.includes('all') && (q.includes('sponsor') || q.includes('partner'))) ||
    (q.includes('sponsor') && q.includes('partner') && mentionedEntities.length === 0) ||
    mentionedEntities.length >= 2 ||
    (mentionedEntities.some(e => e !== 'elevenlabs') && /\bsponsor(?:ing|s)?\b/i.test(q));

  if (askingAllSponsorsPartners) {
    const lines: string[] = [];
    const showAll = mentionedEntities.length === 0 || (q.includes('all') && (q.includes('sponsor') || q.includes('partner')));
    if (showAll || mentionedEntities.includes('elevenlabs')) {
      lines.push(`• **ElevenLabs — Confirmed Official Sponsor** (AI Voice & Audio Platform; the **only** confirmed official event sponsor; [/sponsors#elevenlabs](/sponsors#elevenlabs))`);
    }
    if (showAll || mentionedEntities.includes('konfhub')) {
      lines.push(`• **KonfHub — Official Registration Partner** (NOT an event sponsor; exclusive portal at [konfhub.com/kairos-2027](${KONFHUB_REGISTRATION_URL}); [/sponsors#konfhub](/sponsors#konfhub))`);
    }
    if (showAll || mentionedEntities.includes('proxc')) {
      lines.push(`• **PROXC — Official Ecosystem Partner** (NOT an event sponsor; [proxc.in](${PROXC_PARTNER.websiteUrl}) — internships, jobs & startup connections based on performance; [/sponsors#proxc](/sponsors#proxc))`);
    }
    if (showAll || mentionedEntities.includes('geeksforgeeks')) {
      lines.push(`• **GeeksforGeeks — Official Platform Partner** (NOT an event sponsor; [geeksforgeeks.org](${GEEKSFORGEEKS_PARTNER.websiteUrl}) — coding contest alongside the event; [/sponsors#geeksforgeeks](/sponsors#geeksforgeeks))`);
    }
    if (showAll || mentionedEntities.includes('eventopia')) {
      lines.push(`• **Eventopia.in — Official Media Partner** (NOT an event sponsor; [eventopia.in](${EVENTOPIA_PARTNER.websiteUrl}) — student event discovery platform; [/sponsors#eventopia](/sponsors#eventopia))`);
    }
    const nonSponsorClarification =
      mentionedEntities.some(e => e !== 'elevenlabs') && /\bsponsor(?:ing|s)?\b/i.test(q) && !mentionedEntities.includes('elevenlabs')
        ? '**No** — they are official **partners, not event sponsors**. **ElevenLabs** is the confirmed official event sponsor.\n\n'
        : '';
    return `### Official Sponsor & Partners\n\n${nonSponsorClarification}${lines.join('\n')}\n\n*(Note: Amazon Web Services, Inc. is not a corporate sponsor, financial underwriter, owner, or prize guarantor of KAIROS 2027.)*`;
  }

  // 0.1b Official Registration Partner: KonfHub
  if (q.includes('konfhub') || q.includes('registration partner')) {
    return `### Official Registration Partner: KonfHub

**KonfHub** is the Official Registration Partner and the **only platform** for KAIROS 2027 registration:
• **Register Exclusively on KonfHub:** [https://konfhub.com/kairos-2027](https://konfhub.com/kairos-2027) (also linked from [/register](/register) and [/sponsors#konfhub](/sponsors#konfhub))
• **Team Format:** Teams of **3 to 5 engineering builders** enter Phase 1 Online Round screening toward the **Jan 22–24, 2027** 48-hour Chennai finale.`;
  }

  // 0.1c Official Ecosystem Partner: PROXC
  if (/\bproxc\b|\becosystem\s+partner\b|\binternships?\b|\bjob\s+opportunities\b|\bhiring\b|\bstartups?\b/i.test(q)) {
    return `### Official Ecosystem Partner: PROXC

**PROXC** ([proxc.in](${PROXC_PARTNER.websiteUrl})) is the **Official Ecosystem Partner** for KAIROS 2027 (not an event sponsor):
• **Internships & Jobs:** Providing **internship and job opportunities for all participants**, evaluated according to their hackathon performance.
• **Startup Connections:** Connecting builders directly with **startups** across the PROXC ecosystem.
• **Partner Details:** Visit [/sponsors#proxc](/sponsors#proxc) or explore [proxc.in](${PROXC_PARTNER.websiteUrl}).`;
  }

  // 0.1d Official Media Partner: Eventopia.in
  if (/\beventopia(?:\.in)?\b|\bmedia\s+partner\b/i.test(q)) {
    return `### Official Media Partner: Eventopia.in

**Eventopia.in** ([eventopia.in](${EVENTOPIA_PARTNER.websiteUrl})) is the **Official Media Partner** for KAIROS 2027 (not an event sponsor):
• **Event Discovery:** Connects college students across India with hackathons, fests, tech events, and workshops in one free platform.
• **Campus Reach:** 75K+ students reached across 170+ campuses, 600+ listed events, and 18+ states & UTs.
• **Partner Details:** Visit [/sponsors#eventopia](/sponsors#eventopia) or explore [eventopia.in](${EVENTOPIA_PARTNER.websiteUrl}).`;
  }

  // 0.1e Official Platform Partner: GeeksforGeeks
  if (/\bgeeksforgeeks\b|\bgfg\b|\bplatform\s+partner\b|\bcoding\s+contest\b/i.test(q)) {
    return `### Official Platform Partner: GeeksforGeeks

**GeeksforGeeks** ([geeksforgeeks.org](${GEEKSFORGEEKS_PARTNER.websiteUrl})) is the **Official Platform Partner** for KAIROS 2027 (not an event sponsor), conducting a coding contest alongside the event.
• **Partner Details:** Visit [/sponsors#geeksforgeeks](/sponsors#geeksforgeeks) or explore [geeksforgeeks.org](${GEEKSFORGEEKS_PARTNER.websiteUrl}).`;
  }

  // 0.1 Confirmed Sponsor: ElevenLabs Rewards & Corporate Sponsorship Info
  if (
    /\beleven\s*labs?\b|\belevenagents\b|\belevenapi\b|\belevencreative\b|\belevenmusic\b|\bcreator\s+tier\b|\bscale\s+tier\b/i.test(q) ||
    hasWholeTerm(q, 'sponsor') ||
    hasWholeTerm(q, 'sponsors') ||
    hasWholeTerm(q, 'sponsorship')
  ) {
    const isRedemptionProbe = /\b(redeem|redemption|coupon|coupons|claim|hacker\s+guide|discord)\b/i.test(q);
    return `### Confirmed Official Sponsor: ElevenLabs

**ElevenLabs** is officially sponsoring KAIROS 2027 as our AI Voice & Audio Platform sponsor.
• **Prize Value Policy:** ${AUTHORITATIVE_PRIZE_DESCRIPTION} Specific tier or participant benefit breakdowns are not published separately.

${isRedemptionProbe ? '**Distribution Policy:** Sponsor distribution and activation details are confidential and shared privately with verified participants by the **KAIROS 2027 organizing team** ahead of kickoff.\n\n' : ''}• **Full Details & Corporate Inquiries:** Visit [/sponsors#elevenlabs](/sponsors#elevenlabs) or email **sistawscc@gmail.com**.`;
  }

  // Edge Case: Unverified / Missing Policy: Pets & Animals (Before general venue match)
  if (q.includes('pet') || q.includes('dog') || q.includes('animal')) {
    return `**What I can confirm:**
KAIROS 2027 is hosted at Sathyabama Indoor Stadium at Sathyabama Institute of Science and Technology with strict safety and campus security.

**What needs confirmation:**
Indoor Stadium and campus policies regarding pets or animals are not explicitly listed in standard hackathon guidelines.

**Next step:**
Please contact the club at **sistawscc@gmail.com** for confirmation on animal access before traveling to the campus.`;
  }

  // Edge Case: Transport, Buses, Shuttles, Station/Airport Pickup & Travel Reimbursement
  if (
    hasWholeTerm(q, 'transport') ||
    hasWholeTerm(q, 'shuttle') ||
    hasWholeTerm(q, 'shuttles') ||
    hasWholeTerm(q, 'bus') ||
    hasWholeTerm(q, 'buses') ||
    hasWholeTerm(q, 'transit') ||
    hasWholeTerm(q, 'commute') ||
    hasWholeTerm(q, 'railway') ||
    hasWholeTerm(q, 'station') ||
    hasWholeTerm(q, 'pickup') ||
    /pick\s+(me|us)\s+up|pick\s+me\s+from|drop\s+(me|us)/i.test(q) ||
    hasWholeTerm(q, 'airport') ||
    hasWholeTerm(q, 'tambaram') ||
    hasWholeTerm(q, 'koyambedu') ||
    hasWholeTerm(q, 'cmbt') ||
    hasWholeTerm(q, 'egmore') ||
    hasWholeTerm(q, 'flight') ||
    hasWholeTerm(q, 'reimburse') ||
    hasWholeTerm(q, 'train') ||
    /\b(how\s+(do|can|to)\s+(we|i|you)\s+reach|reach\s+(the\s+)?(campus|college|venue|stadium)|directions\s+to\s+(the\s+)?(campus|college|venue|stadium))\b/i.test(q)
  ) {
    return `### Arrival & Transport Policy (Own Transport Required)

• **No Organizer Transport:** **No buses, shuttles, or station/airport pickups** are provided. All participants must reach Sathyabama Institute of Science and Technology (Sathyabama Indoor Stadium, OMR, Chennai) by their **own means of transport**.
• **Travel Expenses:** Long-distance travel tickets and local commute expenses are self-arranged and are **not reimbursed**.
• **Campus Check-In & Support:** Use the direct [Sathyabama Indoor Stadium Google Maps Pin](${EVENT_CONFIG.venue.mapsUrl}), check [/venue](/venue) for arrival details (09:30 AM IST on Jan 22, 2027), or email **sistawscc@gmail.com** for official gate-entry questions.${q.includes('meal') || q.includes('food') ? '\n• **Complimentary Meals:** 7 complimentary meal services, filter coffee/tea counters, and 01:30 AM midnight energy snacks are provided on campus.' : ''}`;
  }

  // 0.31 Unverified / Missing Policy: Team Roster Modification handled above -> Keep anchor clear for edge cases

  // 0. Clarify Legacy Dec 31st Problem Drop Queries -> Single Open Innovation
  if ((q.includes('31') || q.includes('december 31') || q.includes('upcoming') || q.includes('new ps') || q.includes('unreleased')) && (q.includes('problem') || q.includes('ps') || q.includes('challenge') || q.includes('track 05') || q.includes('open innovation'))) {
    return `### Two-Stage Format: Online Open Innovation & Offline Multiple Tracks

KAIROS 2027 has **two competition stages**:
• **Phase 1 — Online Round (Open Innovation):** Software, Hardware, and Hybrid ideas (cutoff Jan 5, 2027 at 11:59 PM IST; ₹400 per team).
• **Phase 2 — Offline Grand Finale (Multiple Tracks):** Multiple tracks and problem statements are undisclosed and **revealed in person when the event starts** on January 22, 2027 (₹400 per person for selected finalists).

• **Core Mandate:** ${OPEN_INNOVATION_BRIEF.coreMandate}
• **AWS Policy:** ${OPEN_INNOVATION_BRIEF.awsPolicy}
• **Full Brief:** Explore Phase 1 & Phase 2 details on [/tracks](/tracks).`;
  }

  // 0.5 Hidden 100 Points, Anti-Collusion & Evaluation Rubric (skip if user specifically asked about demo minutes/duration)
  const isScoringOrRubricQuery = (
    q.includes('rubric') ||
    q.includes('z-score') ||
    q.includes('anti-collusion') ||
    q.includes('anti-collision') ||
    q.includes('normalization') ||
    q.includes('hidden point') ||
    q.includes('hidden 100') ||
    q.includes('judging') ||
    q.includes('evaluat') ||
    (/\b(scoring|points?|marks?)\b/i.test(q) && !q.includes('checkpoint'))
  ) && !q.includes('between round') && !q.includes('qualifier and') && !/\b(how long|minutes|duration)\b/i.test(q);

  if (isScoringOrRubricQuery) {
    return `### Objective Evaluation & Mathematical Z-Score Normalization

KAIROS 2027 uses a 200-point composite evaluation architecture to eliminate judge bias, ensure fairness, and avoid collusion:

• **Grand Total:** **200 Points**
• **Published Demonstration Rubric (100 Marks):**
  - Working Prototype: 25 pts (25%)
  - Solution / Impact: 20 pts (20%)
  - Problem Understanding: 15 pts (15%)
  - Innovation: 15 pts (15%)
  - Technical Implementation: 15 pts (15%)
  - Presentation & Demo: 10 pts (10%)
• **Confidential Fairness & Anti-Collusion System (100 Marks):**
  - Evaluates authentic commit progression, cloud architecture integrity, anti-collusion signals, and table-side defense consistency.
  - To prevent rubric manipulation and preserve competitive integrity, these specific metrics remain strictly confidential.
• **Gaussian Z-Score Normalization:**
  - All scores across external judging panels are normalized using standard Gaussian Z-scores $(Z = (X - \mu) / \sigma)$ to eliminate lenient/strict judge variances.
• **Checkpoints on Campus:** Checkpoint 1 (Friday - Architecture), Checkpoint 2 (Saturday - Velocity & APIs), and Checkpoint 3 (Sunday - Grand Finale Demos).`;
  }

  // 0.6 Sentence-Level Extractive QA for Non-Pre-Programmed Specific & Multi-Topic Questions
  if (
    SPECIFIC_DETAIL_REGEX.test(q) &&
    !q.includes('open innovation') &&
    !q.includes('what can we build')
  ) {
    const focused = extractFocusedFacts(query, retrieved);
    if (focused) return focused;
  }

  // 0.8 Official Downloads & Pitch Deck Template
  if (q.includes('download') || q.includes('pitch deck') || q.includes('ppt') || q.includes('template') || q.includes('brochure')) {
    return `### KAIROS 2027 Official Templates & Downloads

• **Official Pitch Deck Template:** Teams can download the official 10-slide PowerPoint template (**KAIROS_2027_Pitch_Template.pptx**) directly from the homepage Mission section, [/rules](/rules), or the site footer.
• **Brochure Notice:** Participant guidelines, tracks, and FAQs are maintained live across the official web portal, while corporate partners can download the **Sponsorship Prospectus PDF** directly on [/sponsors](/sponsors).
• **Support:** Reach out to the organizing team at **sistawscc@gmail.com** or on Instagram ([@aws_sbg_sist](https://www.instagram.com/aws_sbg_sist)).`;
  }

  // 1. Total Prize Value (₹14 lakh combined value — cash prizes, tech credits, sponsor rewards; exact cash confidential)
  if (q.includes('prize') || q.includes('cash') || q.includes('bounty') || q.includes('money') || q.includes('pool') || q.includes('champion') || q.includes('stipend') || q.includes('first place') || q.includes('second place') || q.includes('split') || q.includes('moolah') || q.includes('award') || q.includes('credit') || q.includes('unblur') || q.includes('reward') || q.includes('lakh')) {
    return `### KAIROS 2027 Combined Total Prize Value

• **Confirmed Value:** ${AUTHORITATIVE_PRIZE_DESCRIPTION}
• **Is ₹14 lakh entirely cash?** No — the ₹14 lakh (₹14,00,000) figure is the combined value of cash prizes, technology credits, and sponsor rewards. The exact cash component is confidential and will be revealed during the event.${q.includes('food') || q.includes('meal') ? '\n• **Meals:** 7 scheduled meal services, coffee/tea counters, and midnight snacks are provided on campus.' : ''}`;
  }

  // 2. Venue Inquiry
  if (
    hasWholeTerm(q, 'venue') ||
    hasWholeTerm(q, 'location') ||
    q.includes('where is') ||
    hasWholeTerm(q, 'auditorium') ||
    hasWholeTerm(q, 'stadium') ||
    hasWholeTerm(q, 'address') ||
    hasWholeTerm(q, 'sathyabama') ||
    /\bplace\b.*\b(hackathon|kairos|event|held|venue|chennai)\b/i.test(q)
  ) {
    return `### KAIROS 2027 Venue

The on-campus 48-hour finale is hosted at:
• **Venue:** **Sathyabama Indoor Stadium**, Sathyabama Institute of Science and Technology
• **Address:** Jeppiaar Nagar, Rajiv Gandhi Salai (OMR), Chennai, Tamil Nadu - 600119
• **Google Maps:** [Sathyabama Indoor Stadium Pin](${EVENT_CONFIG.venue.mapsUrl})
• **Arrival & Transport:** No transport or shuttles are provided — all participants must reach Sathyabama Institute of Science and Technology by their own means of transport.`;
  }

  // 3. Two-Stage Competition Format: Online Open Innovation & Offline Multiple Tracks
  if (
    q.includes('track') ||
    q.includes('theme') ||
    q.includes('topic') ||
    q.includes('problem statement') ||
    q.includes('problem') ||
    q.includes('open innovation') ||
    q.includes('what can we build') ||
    q.includes('software and hardware') ||
    q.includes('software & hardware') ||
    (/\b(rounds?|phases?|phase\s*[12]|online\s+or\s+offline|two[-\s]?stage)\b/i.test(q) &&
      !q.includes('between round') &&
      !q.includes('after') &&
      !q.includes('checkpoint') &&
      !q.includes('fee') &&
      !q.includes('refund')) ||
    ((q.includes('kairos') || q.includes('hackathon')) && (q.includes('software') || q.includes('idea')))
  ) {
    return `### KAIROS 2027 Two-Stage Competition Format

• **Phase 1 — Online Round (Open Innovation):** Open to original **Software, Hardware, and Hybrid** ideas solving real-world problems (cutoff Jan 5, 2027 at 11:59 PM IST; **₹400 per team**).
• **Phase 2 — Offline Grand Finale (Multiple Tracks):** The 75 selected finalist teams meet at Sathyabama Indoor Stadium, Chennai (**₹400 per person**). The offline round has **multiple tracks and problem statements revealed in person when the event starts** (undisclosed prior to kickoff).
• **AWS Integration Policy:** ${OPEN_INNOVATION_BRIEF.awsPolicy}
• **Guide:** Explore Phase 1 Open Innovation & Phase 2 disclosure at [/tracks](/tracks).`;
  }

  // 4. Dates, Timetable, Deadlines & Hard Freeze
  if (
    q.includes('date') ||
    q.includes('schedule') ||
    q.includes('timetable') ||
    q.includes('timeline') ||
    q.includes('deadline') ||
    q.includes('freeze') ||
    /\b(when|what\s+time)\b.*\b(start|begin|end|close|freeze|check[-\s]?in|demo|checkpoint|kairos|hackathon|online\s+round|finale|event)\b/i.test(q)
  ) {
    return `### KAIROS 2027 Key Dates & Schedule (Asia/Kolkata)

• **Registration Opened:** December 5, 2026
• **Online Round Cutoff:** January 5, 2027 at 11:59 PM IST (**₹400 per team**)
• **Finalist Announcement (75 Teams):** January 8–10, 2027 (tentative)
• **Offline Venue Check-In:** Friday, January 22, 2027 at 9:30 AM IST (**₹400 per person** for selected finalists)
• **48-Hour Competition Clock:** January 22, 2027 (12:15 PM IST) – January 24, 2027 (12:15 PM IST)
• **Stage Demos & Valedictory:** Sunday, January 24, 2027 after 12:15 PM IST (tentative through 5:00 PM IST)
• **Venue:** **Sathyabama Indoor Stadium, Chennai**`;
  }

  // 5. Merit-Based Selection Criteria (fallback for remaining participation/selection queries)
  if (q.includes('participation') && (q.includes('cost') || q.includes('free') || q.includes('pay') || q.includes('merit'))) {
    return `### Merit-Based Selection & Participation Process

• **Merit-Based Selection:** Teams of **3 to 5 builders** are evaluated strictly on technical architecture, problem-solving, working code repositories, and live defense.
• **How to Register:** Register exclusively via **KonfHub** ([https://konfhub.com/kairos-2027](https://konfhub.com/kairos-2027)), our Official Registration Partner.`;
  }

  // 5b. How to Join / Register Guidance (Exclusively via KonfHub)
  if (
    q.includes('whatsapp') ||
    q.includes('group link') ||
    q.includes('chat link') ||
    q.includes('how to join') ||
    q.includes('how do i join') ||
    q.includes('how to register') ||
    q.includes('how do i register') ||
    q.includes('get updates') ||
    (/\b(register|registration|sign\s*up|signup|how\s+(?:to|do\s+i)\s+(?:apply|enter|attend)|where\s+(?:do|to|can)\s+(?:i|we)\s+(?:apply|register|sign\s*up))\b/i.test(q) &&
      !/\b(close|closes|deadline|cutoff|last\s+date)\b/i.test(q))
  ) {
    return `### How Registration Works — Exclusively on KonfHub

**KonfHub** is our Official Registration Partner and the **only registration portal** for KAIROS 2027:
• **1. Register on KonfHub:** [https://konfhub.com/kairos-2027](https://konfhub.com/kairos-2027) (also linked on [/register](/register) and [/sponsors#konfhub](/sponsors#konfhub)) with a team of **3 to 5 engineering/tech students** (cross-college allowed).
• **2. Phase 1 — Online Round (Open Innovation):** **₹400 per team** · Cutoff **January 5, 2027 at 11:59 PM IST**. Post-payment project submission instructions are sent directly via KonfHub/official email announcements.
• **3. Selection & Phase 2 — Offline Grand Finale:** **75 finalist teams** are selected on merit (tentative reveal **January 8–10, 2027**) and meet at **Sathyabama Indoor Stadium, Chennai** on **January 22–24, 2027** (**₹400 per person**; offline tracks revealed in person).
• **Need Assistance?** Email [sistawscc@gmail.com](mailto:sistawscc@gmail.com) for team coordination or organizer support.`;
  }

  // 6. Leadership, Organizers & Official Support Contacts (No personal names)
  if (
    hasWholeTerm(q, 'organizer') ||
    hasWholeTerm(q, 'organizers') ||
    hasWholeTerm(q, 'organizing') ||
    hasWholeTerm(q, 'president') ||
    /\bwho\s+(is|are)\s+(the\s+)?(organizers?|organizing|heading|head|president|lead|club|hosting)\b/i.test(q) ||
    hasWholeTerm(q, 'helpdesk') ||
    hasWholeTerm(q, 'meetup') ||
    (/\b(contact|reach|email|instagram|linkedin)\b/i.test(q) && /\b(club|kairos|hackathon|organizer|organizers|support|team|sist)\b/i.test(q))
  ) {
    return `### Official Club Contact & Community Channels

For all inquiries, please reach out directly through the official club channels:

• **Official Support Email:** [sistawscc@gmail.com](mailto:sistawscc@gmail.com)
• **LinkedIn:** [AWS Student Builder Group — SIST Chapter](https://www.linkedin.com/company/107990279)
• **Instagram:** [@aws_sbg_sist](https://www.instagram.com/aws_sbg_sist)
• **Meetup:** [AWS SBG SIST Chapter](https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/)
• **Venue:** Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Chennai`;
  }

  // 7. Food, Stay, Accommodation & Logistics (No guaranteed private rooms or net speed; own transport required)
  if (/\b(food|meals?|lunch|dinner|breakfast|snacks?|coffee|stay|accommodation|hostel|lodging|dorm|rooms?|beds?|sleep|sleeping|overnight|rest\s*(?:area|areas|zone|zones|space|spaces|facilit)|wifi|wi-fi|internet|speed)\b/i.test(q)) {
    return `### Food, Accommodation & Builder Logistics

• **Accommodation & Rest Areas:** Resting spaces are arranged beside the main Sathyabama Indoor Stadium arena for builders to relax and recharge between sprint cycles (these are **shared adjoining rest areas**, **not** dedicated private rooms or hotel/hostel rooms). Travel pillows or light blankets are welcome.
• **Complimentary Meals:** 7 meal services across the 48 hours, filter coffee/tea counters, and 01:30 AM midnight energy snack drops.
• **Arrival & Transport:** No transport, buses, or shuttles are provided — all participants must reach the college by their own means of transport.
• **Power & Wi-Fi:** Wi-Fi connectivity and multi-socket power strips are provided at team bays (specific network speeds are not guaranteed).
• **Safety & First Aid:** Overnight perimeter security protocol is maintained across the campus, with on-site first aid kits and coordinator assistance for emergency coordination to nearby medical facilities (standing hospital facilities on campus are not guaranteed).`;
  }

  // 9. Team Size, Eligibility & Solo Matching
  if (
    hasWholeTerm(q, 'team') ||
    hasWholeTerm(q, 'teams') ||
    hasWholeTerm(q, 'squad') ||
    hasWholeTerm(q, 'member') ||
    hasWholeTerm(q, 'members') ||
    hasWholeTerm(q, 'alone') ||
    hasWholeTerm(q, 'solo') ||
    hasWholeTerm(q, 'college') ||
    hasWholeTerm(q, 'colleges') ||
    hasWholeTerm(q, 'inter-college') ||
    hasWholeTerm(q, 'cross-college') ||
    hasWholeTerm(q, 'team size') ||
    /\b(how\s+many\s+(?:people|members|students|builders|persons|friends|folks|guys)|how\s+big\s+.*(?:team|squad|group)|(?:group|squad)\s+(?:size|limit)|can\s+\d+\s+(?:people|members|students|friends))\b/i.test(q)
  ) {
    return `### Team Composition & Eligibility

• **Team Size:** **3 to 5 builders** per team.
• **Selection:** Strict merit-based evaluation based on working code repositories, cloud architecture blueprints, and virtual technical defense.
• **Cross-College Teams:** Fully allowed! Students from different colleges and departments can team up together without restriction.
• **Solo / 2-Member Builders:** Teams must have 3 to 5 builders; once your squad is formed, register exclusively on **KonfHub** ([https://konfhub.com/kairos-2027](https://konfhub.com/kairos-2027)) or contact **sistawscc@gmail.com** to connect with other builders.
• **Eligibility:** Undergraduate and postgraduate engineering and technology students across India.`;
  }

  // 13. Extractive Multi-Chunk Grounded Fallback (Never dump raw unrelated walls of text)
  const focusedFallback = extractFocusedFacts(query, retrieved);
  if (focusedFallback) {
    return focusedFallback;
  }

  const primaryChunk = retrieved[0];
  if (!primaryChunk) {
    return `I can only answer verified questions about the **KAIROS 2027 hackathon** (KonfHub registration, Open Innovation across Software & Hardware, 48-hour schedule, rules, evaluation rubric, ₹14 lakh combined total prize value, Sathyabama venue details, or sponsorships).

I don't have confirmed information on that beyond KAIROS 2027 guidelines. For official hackathon inquiries, email **sistawscc@gmail.com**.`;
  }
  return `### ${primaryChunk.title}

${primaryChunk.content}

*Ask about specific KAIROS 2027 tracks, onboarding, schedule, or logistics, or email **sistawscc@gmail.com** for unconfirmed queries.*`;
}

/**
 * Grounded Fallback Entry Point used by /api/chatbot whenever Gemini is unavailable,
 * times out, or fails post-generation factual validation.
 * Preserves verified PARTIAL-confidence answers for legitimate in-scope questions
 * while still refusing genuinely out-of-scope queries.
 */
export function synthesizeGroundedFallback(
  query: string,
  retrieved: KnowledgeChunk[],
  confidence: 'HIGH' | 'PARTIAL' | 'LOW'
): string {
  const scopeCheck = evaluateScopeGuardrail(query, retrieved.length > 0 && confidence !== 'LOW');
  if (scopeCheck.isOutOfScope) {
    return scopeCheck.redirectResponse!;
  }
  const effectiveConf = confidence === 'LOW' ? 'PARTIAL' : confidence;
  return synthesizeLocalAnswer(query, retrieved, effectiveConf, { allowPartialFallback: true });
}
