/**
 * KAIROS 2027 — Production RAG Knowledge Base & Retrieval Engine
 * Authoritative source of truth for the AWS Student Builder Group SIST flagship hackathon.
 */

import { PROBLEM_STATEMENTS } from './problem-statements.ts';
import { evaluateScopeGuardrail } from './ai-guardrails.ts';
import { EVENT_CONFIG } from './config.ts';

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
    content: `KAIROS 2027 is a 48-hour student hackathon organized by the AWS Student Builder Group (AWS SBG) - SIST Chapter, hosted at Sathyabama Institute of Science and Technology, Chennai.
Tagline: "48-Hour Cloud Hackathon on AWS."
Scale: Top 75 finalist teams (225-375 builders), selected from 2,000+ applicants.
Selection: Merit-based review of working code repositories, cloud architecture diagrams, and technical defense.
Awards: KAIROS 2027 has no monetary cash prize pool or cloud credits. Awards include Championship Trophies, Medals, Citations of Merit, VC Incubation Fast-Tracking, and Certificates of Excellence.
Dates: January 22-24, 2027 (48 hours non-stop).
Venue: Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Chennai, Tamil Nadu, India.`
  },
  {
    id: 'dates-and-deadlines',
    category: 'Timeline',
    title: 'Key Dates, Deadlines and Event Schedule',
    keywords: ['dates', 'deadline', 'when', 'schedule', 'timeline', 'registration close', 'freeze', 'january', 'hours', 'starts', 'ends', 'timetable'],
    content: `Key Timelines for KAIROS 2027:
- Online Round Submission Closes: January 04, 2027 at 06:00 PM IST (Teams submit project abstract, cloud architecture blueprint, and working GitHub prototype).
- Finalist Announcement (Top 75 Teams): January 8–10, 2027.
- Grand Finale Check-In: Friday, January 22, 2027 at 09:30 AM IST (Kit distribution, smart NFC badge, onboarding).
- Inauguration & Plenary: Jan 22, 2027 at 10:45 AM – 12:00 PM IST (Keynote by AWS Leadership).
- CLOCK STARTS: Friday, January 22, 2027 at 12:15 PM IST (48-Hour Sprint commences with GitHub webhook lock).
- Checkpoint 1 (Architecture & Feasibility): Friday, Jan 22 at 04:00 PM – 06:30 PM.
- Overnight Security Protocol: Jan 22 & Jan 23 (Campus perimeter secured).
- Checkpoint 2 (Code Velocity & APIs): Saturday, Jan 23 at 02:00 PM – 05:30 PM.
- Midnight Snacks & Coffee: Saturday night / Sunday 01:30 AM.
- HARD CODE FREEZE: Sunday, January 24, 2027 at 12:15 PM IST (48 hours, GitHub commit freeze).
- Checkpoint 3 (Grand Finale Live Demos): Sunday, Jan 24 at 01:15 PM – 03:30 PM (4-min demo + 3-min jury Q&A).
- Grand Valedictory & Awards Ceremony: Sunday, Jan 24 at 04:00 PM – 05:00 PM IST.
- Return Bus Fleet Dispersal: Sunday, Jan 24 at 05:00 PM IST.
Venue: Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Chennai.`
  },
  {
    id: 'awards-and-honors',
    category: 'Awards',
    title: 'National Championship Trophies, Medals & Accolades',
    keywords: ['prize', 'cash', 'money', 'award', 'bounty', 'pool', 'credits', 'champion', 'winner', 'runner up', 'first place', 'stipend', 'reward', 'trophy', 'honors', 'accolades', 'certificate', 'certificates', 'swag', 'swags', 'kit', 'kits', 'nfc badge', 'badges'],
    content: `Awards & Accolades Policy:
KAIROS 2027 focuses on technical excellence, skill demonstration, and institutional recognition. There is NO monetary cash prize pool and NO cloud promotional credits.
Awards include:
- Overall Grand Champion: KAIROS Acrylic & Brass Champion Trophy, Gold Medals, Citation of Merit, and VC/Angel Incubation Fast-Track Pitching.
- 1st Runner-Up: KAIROS Acrylic Trophy, Silver Medals, and Sponsor Mentorship.
- 2nd Runner-Up: KAIROS Acrylic Trophy, Bronze Medals, and Portfolio Feature.
- 5 Technical Track Champions: Track Excellence Trophies and Category Citations.
- All National Finalists: Physical Certificates of Excellence, smart NFC builder badges, swag kits, and dedicated mentorship.`
  },
  {
    id: 'technical-tracks',
    category: 'Tracks',
    title: 'The 5 Grand Enterprise Technical Tracks',
    keywords: ['track', 'tracks', 'theme', 'themes', 'problem', 'problem statement', 'agentic ai', 'cloud native', 'iot', 'fintech', 'enterprise', 'stacks', 'technologies', 'bedrock', 'ecs', 'topics'],
    content: `KAIROS 2027 features 5 core technical engineering tracks:
Track 01: Agentic AI & Generative Intelligence
- Focus: Multi-agent autonomous swarms, self-healing CI/CD agents, production hybrid RAG with reranking, multimodal intelligence.
- Recommended Stacks: Amazon Bedrock, Claude 3.5 Sonnet, AWS Lambda, Amazon OpenSearch, LangChain/LlamaIndex, FastAPI.

Track 02: Cloud-Native, High-Throughput & Distributed Systems
- Focus: Low-latency event streaming, distributed state idempotency, microVM runtimes (Firecracker), OpenTelemetry observability.
- Recommended Stacks: Amazon ECS/EKS, Amazon DynamoDB, AWS EventBridge, AWS Fargate, Go/Rust, PostgreSQL.

Track 03: Autonomous Edge IoT & Sustainable Green Energy
- Focus: Smart microgrid demand balancing, municipal resource monitoring, precision agricultural logistics, microcontroller edge inference.
- Recommended Stacks: AWS IoT Core, AWS Greengrass, Amazon Timestream, ESP32/Raspberry Pi, MQTT, TimescaleDB.

Track 04: FinTech, Trust & Cryptographic Security
- Focus: Algorithmic fraud recognition, double-entry ledger consistency, privacy-preserving KYC with ZK proofs & DID, digital settlement rails.
- Recommended Stacks: AWS KMS, Amazon Cognito, AWS GuardDuty, Amazon Aurora Serverless, Python/Polars, Redis.

Track 05: Open Innovation
- Focus: Open-ended civic technology, institutional workflow tools, and practical software applications. Additional Problem Statements release on December 31st with special evaluation weight.
- Recommended Stacks: Amazon S3, Amazon Textract, Amazon SageMaker, API Gateway, Next.js, PyTorch.`
  },
  {
    id: 'qualification-pipeline',
    category: 'Process',
    title: 'Dual-Phase Merit Qualification Pipeline & Onboarding Steps',
    keywords: ['qualifier', 'online round', 'grand finale', 'selection', 'how to join', 'steps', 'pipeline', 'github', 'submission', 'apply', 'procedure', 'defense', 'register', 'registration', 'builder id', 'whatsapp'],
    content: `The KAIROS 2027 onboarding & selection pipeline:
- Register Interest & Join WhatsApp (Step 1 to Step 3 at /register): Interested students register their interest at /register (Step 1: personal and college details), join the AWS SBG SIST Meetup chapter and create an AWS Builder ID (Step 2), and join the official WhatsApp group in Step 3 to receive further updates and instructions. Team formation is not required at this stage.
- Phase 1 (Online Round, Announced Soon – Jan 04, 2027): Teams of 3–5 builders form teams and submit project abstracts, cloud architecture diagrams, and working GitHub repository prototypes for technical review.
- Phase 2 (Offline 48hr Hackathon, Jan 22–24, 2027): The Top 75 teams receive on-campus passes to gather at Sathyabama Indoor Stadium in Chennai for 48 hours of building.`
  },
  {
    id: 'rules-and-eligibility',
    category: 'Rules',
    title: 'Rules, Eligibility, Team Size, Code Authenticity & Intellectual Property',
    keywords: ['rules', 'eligibility', 'team size', 'who can apply', 'college', 'students', 'guidelines', 'members', 'solo', 'individual', 'code', 'ip', 'intellectual property', 'pre-existing', 'pre-built', 'originality', 'code authenticity', 'disqualified', 'authored during', 'teammate', 'teammates', 'find teammates', 'participation fee', 'entry fee', 'registration fee', 'fee', 'fees', 'zero cost', 'cost to participate', 'no fee', 'free to join', 'free to participate', 'where do we pay', 'age limit', 'branch', 'branches', 'department', 'departments', 'ece', 'eee', 'mechanical', 'open source', 'libraries', 'ai tools', 'chatgpt', 'copilot', 'pre-trained'],
    content: `Rules & Eligibility for KAIROS 2027:
- Eligibility & Branches: Undergraduate and postgraduate engineering and technology students across accredited institutions in India (all engineering branches such as CSE, IT, ECE, EEE, Mechanical, AI/DS, etc. are welcome; no separate numeric age cap is published beyond current UG/PG enrollment).
- Team Size: Strictly 3 to 5 builders per team. Teams can be formed across different departments or across different colleges/universities (inter-college teams are fully permitted!).
- Solo / Duo Builders: Individual builders or 2-person teams can register their interest and join the WhatsApp group in Step 3 to find teammates and receive further updates and instructions.
- Selection Policy: Merit-based evaluation conducted on working repositories, cloud architecture blueprints, and technical defense.
- AI Tools & Code Authenticity: All project code must be authored during the 48-hour hackathon. Pre-existing codebases or pre-built complete apps are strictly disqualified. Open-source libraries, foundation models, pre-trained weights, and public APIs are fully allowed.
- Hardware & Devices: Contestants bring their own laptops and hardware peripherals (organizers provide Wi-Fi and power strips, not hardware kits/components).
- Intellectual Property (IP): Participants retain 100% ownership of their source code, models, and blueprints. Zero equity or IP claims are made by AWS, Sathyabama, or sponsors.
- Participation Fee & Entry Policy: Participation fee is ₹0 (100% free entry with no paid ticket tiers or payment portal). Advancement is strictly merit-based, evaluated on working code repositories, cloud architecture blueprints, and technical rigor.`
  },
  {
    id: 'hospitality-and-logistics',
    category: 'Logistics',
    title: 'Complimentary Meals, Designated Rest Areas, University Bus Transit & Campus Safety',
    keywords: ['food', 'meals', 'stay', 'accommodation', 'hostel', 'sleep', 'travel', 'bus', 'wifi', 'wi-fi', 'safety', 'security', 'female', 'women', 'girls', 'first aid', 'hospital', 'transit', 'shuttle', 'power', 'sockets', 'socket', 'power strip', 'amenities', 'reimbursement', 'flight', 'train', 'railway', 'station', 'pickup', 'airport', 'central', 'tambaram', 'koyambedu', 'cmbt', 'egmore', 'reach', 'directions', 'venue', 'auditorium'],
    content: `Logistics & Builder Welfare at KAIROS 2027:
- Venue: Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Chennai.
- Food & Sustenance: 7 complimentary meal services across the 48 hours (Friday Lunch & Dinner, Saturday Breakfast, Lunch & Dinner, Sunday Breakfast & Closing Lunch), filter coffee and tea counters, and midnight energy snack drops (01:30 AM).
- Rest Arrangements: Resting spaces are arranged conveniently beside the competition arena for builders to relax between sprint cycles (these are shared adjoining rest spaces, not dedicated private rooms).
- Overnight Security: Campus perimeter access is actively monitored and secured overnight in coordination with institutional security to safeguard participants and hardware.
- Health & First Aid: First aid kits and basic care supplies are maintained on site with organizing coordinators; assistance with transit coordination to nearby hospital facilities is available if advanced attention is required (standing hospital facilities on campus are not guaranteed).
- Sathyabama Bus Fleet: Complimentary chartered university transit buses running between Chennai transit hubs (Chennai Central Railway Station, Tambaram Station, Chennai International Airport, CMBT Koyambedu) and the campus.
- Long-Distance Travel: Outstation flights and long-distance trains are self-arranged by participants; chartered university bus shuttle transit within Chennai is provided.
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
    keywords: ['faq', 'faqs', 'frequently asked', 'team change', 'replace member', 'inter college', 'different college', 'alone', 'hardware', 'what to bring', 'bring your own laptop', 'items to bring', 'charger', 'chargers', 'extension', 'extension board', 'surge board', 'sweater', 'jacket', 'id card', 'od letter', 'on-duty', 'certificate', 'attendance', 'venue'],
    content: `Frequently Asked Questions & Special Policies:
- Where is the venue? Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Chennai.
- What are the dates and venue for the Offline 48hr Hackathon? Friday, January 22 to Sunday, January 24, 2027 (48 continuous non-stop hours) at Sathyabama Institute of Science and Technology, Chennai.
- How do I participate and get updates? Register your interest at /register (Step 1), complete Meetup and AWS Builder ID setup (Step 2), and join the WhatsApp group in Step 3 to receive further updates and instructions on team formation and the Online Round.
- What deliverables are required in the Online Round? Teams submit a working GitHub repository with clear commit history, cloud architecture blueprints, and a brief video demonstration.
- Can members be from different colleges? YES. Cross-college and cross-department teams are fully welcome!
- Can I participate alone / solo? The competition requires teams of 3 to 5 builders. Register your interest and join the WhatsApp group in Step 3 to connect with teammates and receive further instructions.
- Can team members be changed later? Any modifications to team rosters must be officially requested via email to sistawscc@gmail.com before the Online Round submission cutoff (Jan 04, 2027), subject to organizer approval.
- What should we bring? Every participant must bring their own laptop, charger, extension surge board, valid college ID card, government photo ID, printed On-Duty letter if required, and warm outerwear (jacket/sweater) for air-conditioned halls.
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
    content: `KAIROS 2027 Web Routes:
- Interest & WhatsApp Onboarding (/register): Register your interest (Step 1), complete AWS SBG Meetup RSVP & AWS Builder ID (Step 2), and join the WhatsApp group in Step 3 for further updates and instructions.
- Tracks & Problem Statements (/tracks, /tracks/ps01 through /tracks/ps15): Explore all 5 tracks and 15 problem statements.
- 48-Hour Schedule (/schedule): Full 3-day timetable and .ics calendar export.
- Rules & Rubric (/rules, /rules#evaluation): Eligibility, 100% student IP charter, and 200-point Z-score evaluation breakdown.
- Venue & Travel (/venue): Sathyabama Indoor Stadium directions, Chennai chartered bus hubs, meals, and support info.
- Updates & Roadmap (/updates): Latest milestones and Dec 31 Track 05 drop schedule.
- Sponsors & Partnerships (/sponsors): Corporate sponsorship tiers, prospectus PDF, and partnership inquiry form.`
  },
  {
    id: 'aws-resources-and-kits',
    category: 'Resources',
    title: 'Starter Guides & Prep Hub',
    keywords: ['resources', 'starter kit', 'cloud quest', 'kiro', 'bedrock', 'amazon bedrock', 'claude', 'sonnet', 'aws skill builder', 'prepare', 'prep', 'how to prepare'],
    content: `Preparing for KAIROS 2027 (/tracks and /rules):
- Recommended Tracks & Stacks (/tracks): Browse Amazon Bedrock, AWS Lambda, Amazon ECS, AWS IoT Core, and AWS KMS starter blueprints across all 5 track pages.
- Official Pitch Deck Template (/rules & Footer): Download KAIROS_2027_Pitch_Template.pptx for your 6-slide presentation structure.
- Self-Paced AWS Prep: Use AWS Cloud Quest or AWS Skill Builder with your Builder ID from /register.`
  },
  {
    id: 'sponsorships-and-partnerships',
    category: 'Sponsors',
    title: 'Corporate Sponsorships & Enterprise Partnerships',
    keywords: ['sponsor', 'sponsors', 'sponsorship', 'partner', 'partnership', 'corporate', 'prospectus', 'tier', 'title partner', 'gold partner', 'bounty', 'in-kind'],
    content: `Corporate Sponsorship & Partnership Opportunities (/sponsors):
- Reach: Connect directly with 75 shortlisted finalist teams (225–375 student builders) selected from applicants across India.
- Partnership Tiers: Title Presenting Partner, Co-Powered By Partner, Associate / Gold Partner, Technical Track Partner, and In-Kind F&B / Swag Partner.
- Referral Policy: KAIROS 2027 does NOT offer any sponsor referral commissions or finder bonuses.
- Contact: Submit a corporate partnership inquiry at /sponsors or email sistawscc@gmail.com.`
  },
  {
    id: 'problem-statements-index',
    category: 'Problem Statements',
    title: 'All 15 Official Problem Statements (PS01–PS15) & Categories',
    keywords: ['ps01', 'ps02', 'ps03', 'ps04', 'ps05', 'ps06', 'ps07', 'ps08', 'ps09', 'ps10', 'ps11', 'ps12', 'ps13', 'ps14', 'ps15', 'problem statements', 'challenges', 'hardware', 'hybrid', 'software', 'list'],
    content: `KAIROS 2027 features 15 published Problem Statements across 5 tracks (12 Software, 3 Hybrid Hardware + Software):
${PROBLEM_STATEMENTS.map((ps) => `- ${ps.id} (${ps.trackId}, ${ps.category}): ${ps.title}`).join('\n')}
Additional Track 05 Problem Statements drop on December 31st with special evaluation weight.`
  },
  ...PROBLEM_STATEMENTS.map(ps => {
    const genericTitleWords = new Set([
      'cost', 'cloud', 'smart', 'system', 'systems', 'monitor', 'monitoring', 'network',
      'agent', 'agents', 'management', 'student', 'role', 'coach', 'tool', 'tools',
      'platform', 'engine', 'optimization', 'optimizer', 'resource', 'mapper', 'autonomous',
      'intelligent', 'warning', 'early', 'automated', 'detection', 'real-time', 'hybrid',
      'software', 'open', 'enterprise', 'tracker', 'assistant', 'service', 'based', 'with'
    ]);
    const distinctiveTitleWords = ps.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 4 && !genericTitleWords.has(w));
    const domainPhrases = ps.domain
      .toLowerCase()
      .split(/[,/&]+/)
      .map(s => s.trim())
      .filter(s => s.length >= 4);

    return {
      id: `ps-${ps.id.toLowerCase()}`,
      category: 'Problem Statements',
      title: `${ps.id}: ${ps.title}`,
      keywords: [
        ps.id.toLowerCase(),
        ps.trackId,
        ps.title.toLowerCase(),
        ...domainPhrases,
        ...distinctiveTitleWords
      ],
      content: `Problem Statement ${ps.id} — ${ps.title}
Track: ${ps.trackId} | Category: ${ps.category} | Domain: ${ps.domain}
Description: ${ps.description}
Challenge: ${ps.challenge}
Expected Capabilities: ${ps.expected.join('; ')}.
Target Users: ${ps.users}.
Full details & brief: /tracks/${ps.id.toLowerCase()}`
    };
  })
];

/**
 * Domain Synonym Map for Semantic Retrieval & Query Expansion
 */
const SYNONYM_MAP: Record<string, string[]> = {
  prize: ['cash', 'money', 'bounty', 'pool', 'award', 'reward', 'champion', 'winner', 'payout', 'split', 'mystery', 'secret', 'swag', 'swags', 'certificate', 'certificates', 'badges', 'nfc', 'kit', 'kits'],
  date: ['deadline', 'when', 'schedule', 'time', 'timeline', 'january', 'freeze', 'start', 'end', 'close', 'calendar'],
  food: ['meal', 'meals', 'eat', 'dinner', 'lunch', 'breakfast', 'refreshment', 'coffee', 'tea', 'snacks', 'drink'],
  stay: ['accommodation', 'hotel', 'hostel', 'rest', 'sleep', 'night', 'dorm', 'bay', 'safety', 'security', 'female', 'women', 'girls'],
  travel: ['bus', 'transit', 'shuttle', 'reach', 'transport', 'flight', 'train', 'railway', 'station', 'pickup', 'airport', 'central', 'tambaram', 'cmbt', 'koyambedu', 'egmore', 'commute', 'ticket', 'reimbursement', 'directions'],
  rule: ['eligibility', 'eligible', 'team', 'size', 'limit', 'minimum', 'maximum', 'solo', 'alone', 'students', 'college', 'ip', 'intellectual', 'code', 'fee', 'fees', 'participation', 'entry', 'zero cost', 'free', 'paid', 'participate', 'libraries', 'chatgpt', 'copilot', 'open source', 'pretrained', 'pre-trained'],
  device: ['charger', 'chargers', 'extension', 'surge', 'plug', 'socket', 'sockets', 'power', 'wifi', 'wi-fi', 'adapter', 'laptop'],
  eligible: ['department', 'departments', 'branch', 'branches', 'ece', 'eee', 'mechanical', 'cse', 'age', 'btech', 'mtech', 'mca'],
  track: ['theme', 'themes', 'problem', 'statements', 'agentic', 'ai', 'cloud', 'iot', 'fintech', 'enterprise', 'stack', 'bedrock', 'tech'],
  qualifier: ['round', 'pipeline', 'github', 'poc', 'submission', 'apply', 'procedure', 'defense', 'submit', 'upload'],
  judge: ['judging', 'rubric', 'criteria', 'evaluation', 'score', 'points', 'z-score', 'jury', 'pitch', 'checkpoint', 'leaderboard', 'demo', 'minutes', 'duration', 'q&a'],
  contact: ['organizers', 'organizer', 'organizing', 'heading', 'leadership', 'email', 'helpdesk', 'reach', 'social', 'instagram', 'linkedin', 'meetup', 'mail', 'support'],
  venue: ['auditorium', 'stadium', 'location', 'sathyabama', 'indoor', 'hall', 'chennai', 'maps', 'address'],
  radar: ['teammate', 'teammates', 'matchmaking', 'duo', 'beacon', 'squad'],
  resource: ['bedrock', 'cloud quest', 'kiro', 'starter', 'kit', 'tutorial', 'workshop', 'prep', 'prepare', 'learn', 'claude'],
  sponsor: ['partner', 'partners', 'partnership', 'corporate', 'prospectus', 'tier', 'bounty'],
  portal: ['dashboard', 'login', 'password', 'reset', 'register', 'invite', 'code', 'stage', 'webhook', 'csat', 'feedback'],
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

  // Follow-up / pronoun / ambiguous indicator detection
  const hasPronounOrFollowUp =
    /\b(it|they|them|this|that|these|those|more|less|also|what about|how about|can we|can i|is it|are they|why|who|where|how much|when|what if)\b/i.test(lowerQuery) ||
    lowerQuery.length < 25;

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
  if (recentTexts.includes('prize') || recentTexts.includes('cash') || recentTexts.includes('bounty') || recentTexts.includes('award')) {
    contextTopics.push('awards trophies honors medals citations recognition');
  }
  if (recentTexts.includes('food') || recentTexts.includes('meal') || recentTexts.includes('stay') || recentTexts.includes('hostel')) {
    contextTopics.push('meals food accommodation logistics');
  }
  if (recentTexts.includes('date') || recentTexts.includes('schedule') || recentTexts.includes('deadline')) {
    contextTopics.push('dates schedule timeline deadlines');
  }
  if (recentTexts.includes('track') || recentTexts.includes('theme') || recentTexts.includes('agentic') || recentTexts.includes('cloud')) {
    contextTopics.push('technical tracks themes problem statements');
  }
  if (recentTexts.includes('venue') || recentTexts.includes('auditorium') || recentTexts.includes('where')) {
    contextTopics.push('venue indoor auditorium sathyabama');
  }
  if (recentTexts.includes('qualifier') || recentTexts.includes('round')) {
    contextTopics.push('qualification pipeline round selection github');
  }
  const psMatches = recentTexts.match(/\bps\d{2}\b/gi);
  if (psMatches && psMatches.length > 0) {
    contextTopics.push(psMatches.join(' ') + ' problem statement');
  }
  if (recentTexts.includes('radar') || recentTexts.includes('teammate')) {
    contextTopics.push('builder radar matchmaking team');
  }
  if (recentTexts.includes('bedrock') || recentTexts.includes('cloud quest') || recentTexts.includes('resource')) {
    contextTopics.push('aws resources starter kits');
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
  const normalizedQuery = query.toLowerCase();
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
    const isProblemStatementChunk = chunk.id.startsWith('ps-');

    // 0. Exact Problem Statement ID match (e.g. "ps01", "ps7", "ps14")
    if (explicitPsIds.some(psId => chunk.id === `ps-${psId}`)) {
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

const SPECIFIC_DETAIL_REGEX = /\b(charger|chargers|extension|surge|socket|sockets|plug|wifi|wi-fi|jacket|sweater|id card|age|branch|branches|ece|eee|mechanical|cse|department|libraries|library|copilot|chatgpt|open[- ]source|pre[- ]trained|certificate|certificates|swag|swags|nfc|minutes|minute|how long|duration|4-min|3-min|q&a|female|women|girls|safety|security|overnight|first aid|hospital|medical|submit|submission|upload|abstract|blueprint|attend|minimum|maximum|max|min|laptop|components|hardware provided|microcontroller provided|peripheral)\b/i;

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
 * Deterministic local RAG synthesis engine used when Gemini API is offline or throttled.
 * Follows the Master Prompt's structured format and user constraints.
 */
export function synthesizeLocalAnswer(
  query: string,
  retrieved: KnowledgeChunk[],
  confidenceOverride?: 'HIGH' | 'PARTIAL' | 'LOW'
): string {
  const q = query.toLowerCase();

  // Simple conversational greetings
  if (/^(hi|hello|hey|good\s+(morning|afternoon|evening)|greetings|namaste)[!.?\s]*$/i.test(q.trim())) {
    return `Hello! I am the **KAIROS 2027 Hackathon Assistant**. Ask me anything verified about registering your interest & joining the Step 3 WhatsApp group, the 5 tracks (PS01–PS15), the 48-hour schedule, rules, evaluation, or venue & transit logistics at Sathyabama IST.`;
  }

  // Guardrail against prompt injection / jailbreak attempts
  if (isPromptInjectionAttempt(query)) {
    return `I am the official **KAIROS 2027 AI Assistant**. I am dedicated strictly to helping participants with hackathon inquiries, technical tracks, rules, schedules, and builder logistics.

How can I assist you with KAIROS 2027 today?`;
  }

  // Scope guardrail deflection for direct callers (e.g. out-of-scope trivia/recommendations/coding help)
  const scopeCheck = evaluateScopeGuardrail(query);
  if (scopeCheck.isOutOfScope) {
    return `I can only answer verified questions about the **KAIROS 2027 hackathon** (joining & Step 3 WhatsApp updates, 5 tracks & PS01–PS15, 48-hour schedule, rules, evaluation rubric, venue & Chennai shuttle logistics, or sponsorships).

I don't have confirmed information on that beyond KAIROS 2027 guidelines. For official hackathon inquiries, email **sistawscc@gmail.com**.`;
  }

  // Strict Pre-Dispatch Grounding Check: refuse out-of-scope / ungrounded queries immediately before keyword routing
  const effectiveConfidence =
    confidenceOverride ??
    (!retrieved || retrieved.length === 0 ? retrieveKairosKnowledgeWithScore(query, 3).confidence : 'HIGH');

  if (effectiveConfidence === 'LOW') {
    return `I can only answer verified questions about the **KAIROS 2027 hackathon** (joining & Step 3 WhatsApp updates, 5 tracks & PS01–PS15, 48-hour schedule, rules, evaluation rubric, venue & Chennai shuttle logistics, or sponsorships).

I don't have confirmed information on that beyond KAIROS 2027 guidelines. For official hackathon inquiries, email **sistawscc@gmail.com**.`;
  }

  // 0.1 Specific Problem Statement lookup (PS01–PS15)
  const psMatch = q.match(/\bps0?(\d{1,2})\b/i);
  if (psMatch) {
    const num = parseInt(psMatch[1], 10);
    if (num >= 1 && num <= 15) {
      const targetId = `PS${String(num).padStart(2, '0')}`;
      const ps = PROBLEM_STATEMENTS.find(p => p.id === targetId);
      if (ps) {
        return `### ${ps.id}: ${ps.title}

• **Track:** ${ps.trackId} | **Category:** ${ps.category}
• **Domain:** ${ps.domain}
• **Challenge:** ${ps.challenge}
• **Expected Capabilities:**
${ps.expected.map(item => `  - ${item}`).join('\n')}
• **Target Users:** ${ps.users}
• **Full Brief:** [/tracks/${ps.id.toLowerCase()}](/tracks/${ps.id.toLowerCase()})`;
      }
    }
  }

  // 0.2 Hardware / Hybrid Problem Statements
  if (q.includes('hardware') || q.includes('hybrid') || q.includes('sensor') || q.includes('esp32') || q.includes('raspberry')) {
    return `### Hardware & Hybrid (Hardware + Software) Challenges

KAIROS 2027 supports **3 Hybrid (Hardware + Software)** problem statements under **Track 03: Autonomous Edge IoT & Sustainable Green Energy** (and **12 Software** problem statements across Tracks 01, 02, 04, and 05):

• **PS07:** Smart Energy Monitoring and Consumption Optimization System ([/tracks/ps07](/tracks/ps07))
• **PS08:** Autonomous Environmental Monitoring and Early Warning Network ([/tracks/ps08](/tracks/ps08))
• **PS09:** Intelligent Renewable Energy Generation and Storage Optimization ([/tracks/ps09](/tracks/ps09))

• **Device Policy:** Participants bring their own laptops and hardware peripherals/microcontrollers (e.g., ESP32, Raspberry Pi). Power strips and Wi-Fi connectivity are provided at team bays.`;
  }

  // 0.25 Unverified / Missing Policy: Team Roster Modification / Late Join (Before general teammate search)
  if (
    ((hasWholeTerm(q, 'change') || hasWholeTerm(q, 'replace') || hasWholeTerm(q, 'modify') || hasWholeTerm(q, 'edit') || hasWholeTerm(q, 'swap') || hasWholeTerm(q, 'remove') || hasWholeTerm(q, 'add') || hasWholeTerm(q, 'later')) &&
      (hasWholeTerm(q, 'member') || hasWholeTerm(q, 'members') || hasWholeTerm(q, 'teammate') || hasWholeTerm(q, 'teammates') || hasWholeTerm(q, 'friend') || hasWholeTerm(q, 'team') || hasWholeTerm(q, 'roster')))
  ) {
    return `**What I can confirm:**
Team sizes must remain strictly between 3 and 5 members, and Online Round team submissions close on January 04, 2027 (cross-college teammates are allowed).

**What needs confirmation:**
Adding a friend or modifying team rosters after initial team submission is not automatically approved via the portal and must be vetted by the organizing committee.

**Next step:**
Please email **sistawscc@gmail.com** with your Team Code and details to request organizer approval.`;
  }

  // 0.26 Participation Fee / Entry Fee / Zero Cost Policy (Directly answers ₹0 / Free + Merit Selection)
  if (
    (/\bfree\b/i.test(q) && !q.includes('freeze')) ||
    hasWholeTerm(q, 'fee') ||
    hasWholeTerm(q, 'fees') ||
    q.includes('participation fee') ||
    q.includes('entry fee') ||
    q.includes('registration fee') ||
    q.includes('zero cost') ||
    q.includes('cost to participate') ||
    q.includes('where do we pay') ||
    /\b(charges?|cost|pay|paid)\b.*\b(participate|participating|register|registration|entry|join)\b/i.test(q)
  ) {
    return `### Participation Fee & Selection Process

• **Participation Fee:** **₹0 (100% Free).** There is no entry fee, ticket cost, or payment portal.
• **Merit-Based Selection:** Teams of **3 to 5 builders** qualify purely through technical evaluation of working GitHub code repositories, cloud architecture blueprints, and technical defense.
• **How to Join:** Register your interest at [/register](/register) and join the WhatsApp group in **Step 3** to receive further updates and instructions.`;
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

• **Register Interest First (/register):** Register your interest at [/register](/register) and join the WhatsApp group in **Step 3** to connect with teammates and receive further updates and instructions.
• **Online Round Team Formation:** Team creation and Online Round submission instructions will be shared directly in the Step 3 WhatsApp group.
• **Required Team Size:** **3 to 5 builders** per team (cross-college and cross-department teams are welcome).`;
  }

  // 0.4 Hackathon Prep, AWS Tools & Code Velocity Guidance
  if (q.includes('cloud quest') || q.includes('starter kit') || q.includes('kiro') || q.includes('what is bedrock') || q.includes('amazon bedrock') || q.includes('how to prepare')) {
    return `### Preparing for KAIROS 2027

• **Recommended Tracks & Stacks (/tracks):** **Amazon Bedrock** (managed foundation models), **AWS Lambda**, **Amazon ECS**, **AWS IoT Core**, and **AWS KMS** are featured across our 5 technical tracks ([/tracks](/tracks)).
• **AWS Builder ID & Skill Builder:** Create your AWS Builder ID during Step 2 on [/register](/register) to access AWS Cloud Quest and hands-on workshops.
• **Official Pitch Deck Template:** Download **KAIROS_2027_Pitch_Template.pptx** from [/rules](/rules) to prepare your 6-slide presentation.`;
  }

  if ((q.includes('velocity') || q.includes('best practice')) && (q.includes('48-hour') || q.includes('hackathon') || q.includes('code'))) {
    return `### Managing 48-Hour Sprint Velocity at KAIROS 2027

• **Checkpoint Pacing:** Align your build to the three on-campus checkpoints on Jan 22–24, 2027 — **Checkpoint 1** (Friday: Architecture & Feasibility), **Checkpoint 2** (Saturday: Code Velocity & APIs), and **Checkpoint 3** (Sunday: Grand Finale Live Demos after the 12:15 PM IST code freeze).
• **Evaluation Tip:** Keep steady GitHub commits from the clock start (Jan 22, 12:15 PM IST) through the freeze rather than pushing a pre-built codebase.`;
  }

  if (q.includes('zero knowledge') || /\bzk\b/i.test(q)) {
    return `### Zero-Knowledge (ZK) Proofs in KAIROS 2027 Track 04

Under **Track 04: FinTech, Trust & Cryptographic Security** ([/tracks/fintech-trust](/tracks/fintech-trust)), builders can apply **ZK proofs** and Decentralized Identifiers (DIDs) for privacy-preserving KYC/document verification and fraud risk engines alongside AWS KMS and Amazon Cognito.`;
  }

  // 0.45 Schedule, Updates & Key Public Pages
  if (q.includes('leaderboard') || q.includes('stage') || q.includes('dashboard') || q.includes('login') || q.includes('password') || q.includes('csat') || q.includes('webhook')) {
    return `### KAIROS 2027 Verified Public Pages

• **Register Interest & WhatsApp ([/register](/register)):** Register your interest, complete Meetup & AWS Builder ID setup, and join the WhatsApp group in Step 3 to receive further updates and instructions.
• **Rules & Evaluation Rubric ([/rules](/rules)):** Full eligibility policy, 100% IP charter, and 200-point Z-score evaluation breakdown.
• **48-Hour Schedule ([/schedule](/schedule)):** Full Jan 22–24 timetable and calendar (.ics) export.
• **Updates & Milestones ([/updates](/updates)):** Latest milestones, Dec 31 problem drops, and Top 75 timeline.
• **Venue & Travel ([/venue](/venue)):** Sathyabama Indoor Stadium directions, chartered Chennai shuttles, and campus care.`;
  }

  // 0. Corporate Sponsorship Inquiry & Referral Policy
  if (q.includes('referral') || q.includes('rainmaker') || q.includes('commission') || (q.includes('sponsor') && (q.includes('earn') || q.includes('refer')))) {
    return `### Corporate Sponsorships & Partnerships

• **Sponsorship Inquiries:** KAIROS 2027 collaborates directly with industry leaders across Title Presenting, Co-Powered, Associate/Gold, and Track partnerships.
• **Referral Commissions:** KAIROS 2027 does not offer referral commissions or finder percentages for sponsorships. All corporate partnerships are coordinated directly through our official institutional desk.
• **Partnership Dossier:** Visit **/sponsors** or contact **sistawscc@gmail.com** to connect with our sponsorship team.`;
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

  // Edge Case: Station / Airport Pickup, Transit & Long-Distance Travel Reimbursement
  if (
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
    hasWholeTerm(q, 'train')
  ) {
    return `**What I can confirm:**
For qualified on-campus finalist teams (Jan 22–24, 2027), Sathyabama operates **complimentary chartered university shuttle buses** connecting **Chennai Central Railway Station**, **Tambaram Station**, **Chennai International Airport**, and **CMBT Koyambedu** directly to Sathyabama Indoor Stadium, plus return bus dispersal on Jan 24 at 05:00 PM IST. Outstation flight/train tickets are self-arranged.

**What needs confirmation:**
Individual personal pickups from specific stations or exact shuttle boarding points and pickup timings are not published yet.

**Next step:**
Once shortlisted for the on-campus finale, contact **sistawscc@gmail.com** (or check the official KAIROS 2027 WhatsApp group closer to Jan 22) for shuttle boarding details.`;
  }

  // 0.31 Unverified / Missing Policy: Team Roster Modification handled above -> Keep anchor clear for edge cases

  // 0. Dec 31st Problem Statements & Open Innovation
  if ((q.includes('31') || q.includes('december 31') || q.includes('upcoming') || q.includes('new ps') || q.includes('unreleased')) && (q.includes('problem') || q.includes('ps') || q.includes('challenge') || q.includes('track 05') || q.includes('open innovation'))) {
    return `### Track 05: Open Innovation & December 31st Problem Statements

• **Special Problem Statements:** Additional Problem Statements for Track 05 will be officially introduced on **December 31st**, carrying special evaluation value.
• **Fairness & Competitive Integrity:** In accordance with KAIROS 2027 rules, no advance previews, leaks, or unreleased briefs can be provided prior to the official drop on December 31st.
• **Current Published Challenges:** Builders can inspect the existing 15 challenges across all 5 technical tracks on the portal.`;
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
    !q.includes('track 0') &&
    !q.includes('what are the 5')
  ) {
    const focused = extractFocusedFacts(query, retrieved);
    if (focused) return focused;
  }

  // 0.8 Official Downloads & Pitch Deck Template
  if (q.includes('download') || q.includes('pitch deck') || q.includes('ppt') || q.includes('template') || q.includes('brochure')) {
    return `### KAIROS 2027 Official Templates & Downloads

• **Official Pitch Deck Template:** Teams can download the official 6-slide PowerPoint template (**KAIROS_2027_Pitch_Template.pptx**) directly from the homepage Mission section, [/rules](/rules), or the site footer.
• **Brochure Notice:** Participant guidelines, tracks, and FAQs are maintained live across the official web portal, while corporate partners can download the **Sponsorship Prospectus PDF** directly on [/sponsors](/sponsors).
• **Support:** Reach out to the organizing team at **sistawscc@gmail.com** or on Instagram ([@aws_sbg_sist](https://www.instagram.com/aws_sbg_sist)).`;
  }

  // 1. Awards & Honors (No Cash / No Cloud Credits / Blurred Rewards Unlock)
  if (q.includes('prize') || q.includes('cash') || q.includes('bounty') || q.includes('money') || q.includes('pool') || q.includes('champion') || q.includes('stipend') || q.includes('first place') || q.includes('second place') || q.includes('split') || q.includes('moolah') || q.includes('award') || q.includes('credit') || q.includes('unblur') || q.includes('reward')) {
    return `### KAIROS 2027 Awards & Accolades

• **Awards Policy:** KAIROS 2027 focuses on technical excellence, institutional recognition, and career mentorship. There is **no monetary cash prize pool** and **no cloud promotional credits**.
• **Rewards Portal:** Accolades on the portal officially unlock once Online Round evaluations conclude.
• **Podium Accolades:**
  - **Grand Champion (1st Place):** Gold Championship Trophy, Gold Medals, Winner Citation, and VC/Angel Incubation Fast-Track.
  - **1st Runner-Up (2nd Place):** Silver Championship Trophy, Silver Medals, and Sponsor Mentorship.
  - **2nd Runner-Up (3rd Place):** Bronze Championship Trophy, Bronze Medals, and Cloud Architecture Portfolio Feature.
  - **5 Track Champions:** Domain Excellence Trophies and Innovation Citations across the 5 technical tracks.
• **All Finalists:** Receive official physical Certificates of Excellence, smart NFC builder badges, and dedicated mentorship.`;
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
• **Complimentary Transit:** Chartered Sathyabama shuttle buses connect Chennai Central, Tambaram Station, Chennai Airport, and CMBT Koyambedu directly to the venue.`;
  }

  // 3. 5 Technical Tracks
  if (q.includes('track') || q.includes('theme') || q.includes('topic') || q.includes('problem')) {
    return `### The 5 Grand Enterprise Technical Tracks

KAIROS 2027 features 5 core technical tracks:

1. **Track 01: Agentic AI & Generative Intelligence**
   • Focus: Multi-agent autonomous swarms, self-healing CI/CD agents, production hybrid RAG, multimodal intelligence.
   • Stack: Amazon Bedrock, Claude 3.5 Sonnet, AWS Lambda, Amazon OpenSearch, FastAPI.
2. **Track 02: Cloud-Native, High-Throughput & Distributed Systems**
   • Focus: Sub-millisecond event streaming, distributed state idempotency, microVMs (Firecracker), OpenTelemetry.
   • Stack: Amazon ECS/EKS, Amazon DynamoDB, AWS EventBridge, AWS Fargate, Go/Rust.
3. **Track 03: Autonomous Edge IoT & Sustainable Green Energy**
   • Focus: Microgrid demand balancing, municipal resource monitoring, precision agri-tech, microcontroller inference.
   • Stack: AWS IoT Core, AWS Greengrass, Amazon Timestream, ESP32/Raspberry Pi.
4. **Track 04: FinTech, Trust & Cryptographic Security**
   • Focus: Algorithmic fraud recognition, double-entry ledgers, privacy-preserving KYC with ZK proofs & DID.
   • Stack: AWS KMS, Amazon Cognito, AWS GuardDuty, Aurora Serverless.
5. **Track 05: Open Innovation**
   • Focus: Open-ended high-impact challenges, civic technology, and campus innovation. (Note: More problem statements will be introduced on December 31st carrying special evaluation value).
   • Stack: Amazon S3, Amazon Textract, Amazon SageMaker, Next.js.`;
  }

  // 4. Dates, Timetable, Deadlines & Hard Freeze
  if (q.includes('date') || q.includes('when') || q.includes('schedule') || q.includes('time') || q.includes('timeline') || q.includes('deadline') || q.includes('freeze')) {
    return `### KAIROS 2027 Key Dates & Timetable

• **Online Round Submissions Close:** January 04, 2027 at 06:00 PM IST (Abstract, architecture blueprint & working GitHub prototype)
• **Finalist Announcement (Top 75 Teams):** January 8–10, 2027
• **Offline 48hr Hackathon:** January 22–24, 2027 at **Sathyabama Indoor Stadium, Chennai**
• **Hackathon Clock Starts:** Friday, Jan 22, 2027 at 12:15 PM IST
• **Hard Code Freeze:** Sunday, Jan 24, 2027 at 12:15 PM IST (48 hours)
• **Grand Demos & Valedictory:** Sunday, Jan 24, 2027 (01:15 PM – 05:00 PM IST)`;
  }

  // 5. Registration & Selection Criteria (fallback for remaining fee/free queries)
  if (q.includes('participation') && (q.includes('cost') || q.includes('free') || q.includes('pay'))) {
    return `### Participation Fee & Selection Process

• **Participation Fee:** **₹0 (100% Free).** Participation carries no charges or paid tickets. Register your interest at [/register](/register) and join the WhatsApp group in **Step 3** to receive further updates and instructions.
• **Merit-Based Selection:** Teams of **3 to 5 builders** are evaluated purely on technical architecture, problem-solving, working code repositories, and live defense.`;
  }

  // 5b. How to Join / Updates / WhatsApp Invite Onboarding Guidance
  if (
    q.includes('whatsapp') ||
    q.includes('group link') ||
    q.includes('chat link') ||
    q.includes('how to join') ||
    q.includes('how do i join') ||
    q.includes('get updates') ||
    (q.includes('register') && !q.includes('close') && !q.includes('deadline'))
  ) {
    return `### Register Your Interest & Join Step 3 WhatsApp

To protect group integrity, the **KAIROS 2027 WhatsApp group invite link is not shared directly in chat**.

**How to join and receive further updates & instructions:**
1. Visit [/register](/register) and complete **Step 1** to register your interest.
2. Complete **Step 2** by joining our [AWS SBG SIST Meetup page](https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/) and creating your [AWS Builder ID](https://builder.aws.com?inviteId=7640a224-17f9-4f2d-92b3-0a03e16ab972).
3. Join the official WhatsApp group unlocked in **Step 3** to receive further updates and instructions!`;
  }

  // 6. Leadership, Organizers & Official Support Contacts (No personal names)
  if (hasWholeTerm(q, 'organizer') || hasWholeTerm(q, 'organizers') || hasWholeTerm(q, 'organizing') || hasWholeTerm(q, 'president') || /\bwho\s+(is|are)\s+(the\s+)?(organizers?|organizing|heading|head|president|lead|club|hosting)\b/i.test(q) || hasWholeTerm(q, 'heading') || hasWholeTerm(q, 'contact') || hasWholeTerm(q, 'email') || hasWholeTerm(q, 'faculty') || hasWholeTerm(q, 'helpdesk') || hasWholeTerm(q, 'social') || hasWholeTerm(q, 'instagram') || hasWholeTerm(q, 'linkedin') || hasWholeTerm(q, 'meetup')) {
    return `### Official Club Contact & Community Channels

For all inquiries, please reach out directly through the official club channels:

• **Official Support Email:** [sistawscc@gmail.com](mailto:sistawscc@gmail.com)
• **LinkedIn:** [AWS Student Builder Group — SIST Chapter](https://www.linkedin.com/company/107990279)
• **Instagram:** [@aws_sbg_sist](https://www.instagram.com/aws_sbg_sist)
• **Meetup:** [AWS SBG SIST Chapter](https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/)
• **Venue:** Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Chennai`;
  }

  // 7. Food, Stay, Travel & Logistics (No guaranteed resting bays or net speed)
  if (q.includes('food') || q.includes('meal') || q.includes('stay') || q.includes('accommodation') || q.includes('sleep') || q.includes('travel') || q.includes('bus') || q.includes('shuttle') || q.includes('wifi') || q.includes('internet') || q.includes('speed')) {
    return `### Food, Accommodation, Travel & Builder Logistics

• **Complimentary Meals:** 7 meal services across the 48 hours, filter coffee/tea counters, and 01:30 AM midnight energy snack drops.
• **Rest Facilities:** Resting spaces are arranged beside the main competition arena for builders to relax and recharge (shared adjoining areas, not dedicated private rooms).
• **Transit Bus Fleet:** Chartered Sathyabama buses connecting Chennai Central, Tambaram, Airport, and CMBT Koyambedu directly to Sathyabama Indoor Stadium.
• **Power & Wi-Fi:** Wi-Fi connectivity and multi-socket power strips are provided at team bays (specific network speeds are not guaranteed).
• **Safety & First Aid:** Overnight perimeter security protocol is maintained across the campus, with on-site first aid kits and coordinator assistance for nearby hospital coordination if specialized care is needed (standing hospital facilities on campus are not guaranteed).`;
  }

  // 9. Team Size, Eligibility & Solo Matching
  if (hasWholeTerm(q, 'team') || hasWholeTerm(q, 'teams') || hasWholeTerm(q, 'member') || hasWholeTerm(q, 'members') || hasWholeTerm(q, 'alone') || hasWholeTerm(q, 'solo') || hasWholeTerm(q, 'college') || hasWholeTerm(q, 'colleges') || hasWholeTerm(q, 'inter-college') || hasWholeTerm(q, 'cross-college') || hasWholeTerm(q, 'team size')) {
    return `### Team Composition & Eligibility

• **Team Size:** **3 to 5 builders** per team.
• **Selection:** Strict merit-based evaluation based on working code repositories, cloud architecture blueprints, and virtual technical defense.
• **Cross-College Teams:** Fully allowed! Students from different colleges and departments can team up together without restriction.
• **Solo / 2-Member Builders:** Individual builders and duos can register their interest and join the WhatsApp group in Step 3 to connect with teammates before the Online Round cutoff.
• **Eligibility:** Undergraduate and postgraduate engineering and technology students across India.`;
  }

  // 13. Extractive Multi-Chunk Grounded Fallback (Never dump raw unrelated walls of text)
  const focusedFallback = extractFocusedFacts(query, retrieved);
  if (focusedFallback) {
    return focusedFallback;
  }

  const primaryChunk = retrieved[0];
  return `### ${primaryChunk.title}

${primaryChunk.content}

*Ask about specific KAIROS 2027 tracks, onboarding, schedule, or logistics, or email **sistawscc@gmail.com** for unconfirmed queries.*`;
}
