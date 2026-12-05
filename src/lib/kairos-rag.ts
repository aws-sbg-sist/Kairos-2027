/**
 * KAIROS 2027 — Production RAG Knowledge Base & Retrieval Engine
 * Authoritative source of truth for the AWS Student Builder Group SIST flagship hackathon.
 */

type ProblemStatementSummary = {
  id: string;
  trackId: string;
  title: string;
  category: 'Software' | 'Hybrid (Hardware + Software)';
  domain: string;
  description: string;
  challenge: string;
  expected: string[];
  users: string;
};

const PROBLEM_STATEMENTS: ProblemStatementSummary[] = [
  {
    id: 'PS01', trackId: 'agentic-ai', title: 'Autonomous Multi-Agent Research and Intelligence Assistant', category: 'Software', domain: 'Agentic AI, Multi-Agent Systems, Generative AI',
    description: 'Autonomous research assistant investigating topics across sources, validating evidence, and producing structured reports with citation integrity.',
    challenge: 'Build an autonomous research assistant that investigates a topic, gathers information from multiple sources, verifies findings, and produces an evidence-backed report.',
    expected: ['Accept research topics or complex queries', 'Break work into smaller tasks', 'Use specialized agents for research, analysis, and verification', 'Retrieve information from multiple sources', 'Identify conflicting or unreliable information', 'Generate structured reports with source references'],
    users: 'Researchers, students, business analysts, and academic institutions',
  },
  {
    id: 'PS02', trackId: 'agentic-ai', title: 'Autonomous AI-Powered Workflow Automation System', category: 'Software', domain: 'Agentic AI, Process Automation, Generative AI',
    description: 'Autonomous AI system planning multi-step enterprise workflows, processing unstructured docs, and executing tasks with human-in-the-loop approvals.',
    challenge: 'Develop a system that understands natural-language instructions, plans multi-step workflows, and executes approved operations across applications or simulated enterprise environments.',
    expected: ['Accept natural-language workflow instructions', 'Convert instructions into executable tasks', 'Assign tasks to specialized agents', 'Process documents and structured information', 'Maintain workflow state and execution history', 'Require human approval for sensitive operations', 'Provide logs and error recovery'],
    users: 'SMEs, administrative teams, process managers, and enterprise employees',
  },
  {
    id: 'PS03', trackId: 'agentic-ai', title: 'Multimodal AI Assistant for Contextual Problem Detection', category: 'Software', domain: 'Multimodal AI, Computer Vision, Generative AI',
    description: 'Real-world problems are often better explained with images, video, voice, and documents than text alone. Many assistants cannot interpret these formats together.',
    challenge: 'Build an assistant that combines image, text, and audio inputs to identify real-world problems and offer context-aware recommendations.',
    expected: ['Accept image, text, and voice inputs', 'Extract information from different modalities', 'Identify relevant objects, conditions, or problems', 'Combine information across inputs', 'Generate contextual explanations and recommendations', 'Support follow-up questions', 'Display confidence indicators and limitations'],
    users: 'Consumers, technical support teams, educational institutions, and field service professionals',
  },
  {
    id: 'PS04', trackId: 'cloud-native', title: 'Intelligent Cloud Resource Monitoring and Optimization Platform', category: 'Software', domain: 'Cloud Computing, AI/ML, Resource Optimization',
    description: 'Inefficient cloud allocation raises costs: some applications consume excessive resources while others remain underused.',
    challenge: 'Develop a monitoring platform that analyzes infrastructure use, detects inefficiencies, and recommends better resource allocation.',
    expected: ['Monitor CPU, memory, storage, and network utilization', 'Visualize infrastructure performance', 'Identify overprovisioned and underused resources', 'Predict potential bottlenecks', 'Recommend allocation improvements', 'Alert on abnormal utilization', 'Demonstrate with simulated or actual metrics'],
    users: 'Cloud administrators, DevOps engineers, startups, and enterprise infrastructure teams',
  },
  {
    id: 'PS05', trackId: 'cloud-native', title: 'Scalable Distributed Real-Time Event Processing System', category: 'Software', domain: 'Distributed Systems, Event Streaming, High-Throughput Computing',
    description: 'Applications generate large streams of events from users, sensors, transactions, and devices. Processing them reliably with low latency is difficult.',
    challenge: 'Design a distributed platform that ingests, processes, and analyzes high volumes of real-time data while maintaining scalability and reliability.',
    expected: ['Ingest events from multiple sources', 'Process events in real time', 'Filter and aggregate events', 'Distribute workloads across workers', 'Handle duplicates and processing failures', 'Display throughput and latency', 'Demonstrate performance under simulated high loads'],
    users: 'FinTech companies, e-commerce platforms, IoT providers, and data engineering teams',
  },
  {
    id: 'PS06', trackId: 'cloud-native', title: 'Self-Healing and Fault-Tolerant Cloud-Native Application Platform', category: 'Software', domain: 'Cloud-Native Computing, DevOps, Distributed Systems',
    description: 'Failure in one cloud service or container can affect the whole application. Manual detection and recovery increase downtime.',
    challenge: 'Build a monitoring and recovery system that detects failures, identifies unhealthy services, and performs predefined recovery actions.',
    expected: ['Monitor the health of multiple services', 'Detect failures and abnormal behavior', 'Identify unhealthy containers or instances', 'Trigger automated recovery actions', 'Support redundancy and service restart', 'Provide centralized monitoring and failure logs', 'Demonstrate controlled failure injection and recovery'],
    users: 'DevOps engineers, cloud teams, software companies, and platform engineers',
  },
  {
    id: 'PS07', trackId: 'edge-iot', title: 'Smart Energy Monitoring and Consumption Optimization System', category: 'Hybrid (Hardware + Software)', domain: 'IoT, Energy Management, Sustainability',
    description: 'Homes, campuses, and businesses consume significant electricity without clear equipment-level insight into usage and waste.',
    challenge: 'Develop an energy monitoring system that tracks consumption, detects abnormal usage, and recommends practical ways to reduce waste.',
    expected: ['Monitor electricity using sensors or simulated readings', 'Show real-time and historical usage', 'Identify abnormal consumption', 'Estimate electricity expenses', 'Recommend energy savings', 'Alert on unusual consumption', 'Support multiple appliances or monitoring points'],
    users: 'Households, educational institutions, commercial establishments, and facility managers',
  },
  {
    id: 'PS08', trackId: 'edge-iot', title: 'Autonomous Environmental Monitoring and Early Warning Network', category: 'Hybrid (Hardware + Software)', domain: 'Edge IoT, Environmental Sustainability, Smart Monitoring',
    description: 'Air quality, temperature, humidity, and harmful gases can change rapidly. Conventional monitoring may lack local and timely information.',
    challenge: 'Design a local environmental monitoring network that collects data, detects abnormal conditions, and sends early warnings using edge processing.',
    expected: ['Collect at least two environmental parameters', 'Process readings locally or on a connected platform', 'Detect abnormal conditions', 'Generate threshold-based alerts', 'Show current readings and historical trends', 'Support multiple locations', 'Continue basic monitoring during internet interruptions'],
    users: 'Communities, educational institutions, environmental organizations, and municipal authorities',
  },
  {
    id: 'PS09', trackId: 'edge-iot', title: 'Intelligent Renewable Energy Generation and Storage Optimization', category: 'Hybrid (Hardware + Software)', domain: 'Green Energy, IoT, Energy Storage, Predictive Analytics',
    description: 'Solar and wind generation vary over time. Managing generation, battery storage, and demand is essential to increase renewable energy use.',
    challenge: 'Build a platform that monitors generation and battery levels and optimizes distribution using predicted demand and available supply.',
    expected: ['Monitor renewable generation', 'Track battery charge and discharge', 'Monitor consumption', 'Estimate future energy availability', 'Recommend charging and discharging schedules', 'Identify shortages and excess generation', 'Provide an energy dashboard'],
    users: 'Solar-powered households, institutions, renewable operators, and microgrid administrators',
  },
  {
    id: 'PS10', trackId: 'fintech-trust', title: 'AI-Powered Financial Transaction Fraud Detection System', category: 'Software', domain: 'FinTech, AI/ML, Cybersecurity',
    description: 'Digital transactions create opportunities for suspicious transfers and account misuse. Fixed rules may miss evolving fraud patterns.',
    challenge: 'Develop a system that analyzes transaction patterns, flags suspicious activity, and assigns explainable fraud risk scores.',
    expected: ['Process transaction data', 'Identify unusual patterns', 'Assign transaction risk scores', 'Detect suspicious sequences', 'Generate fraud alerts', 'Show transaction history and risk analytics', 'Explain contributing risk factors'],
    users: 'Banks, financial institutions, payment providers, and FinTech startups',
  },
  {
    id: 'PS11', trackId: 'fintech-trust', title: 'Secure Digital Identity and Privacy-Preserving Document Verification', category: 'Software', domain: 'Cryptographic Security, Digital Identity, Privacy Engineering',
    description: 'Identity verification often requires complete documents, exposing more personal information than necessary.',
    challenge: 'Build a secure verification system that checks document authenticity while minimizing exposure of sensitive information.',
    expected: ['Register and verify digital documents', 'Detect modification or tampering', 'Use cryptographic hashing or signatures', 'Verify without unnecessary personal data exposure', 'Maintain verification records', 'Control access securely', 'Demonstrate authentic versus modified documents'],
    users: 'Educational institutions, financial providers, government platforms, and digital services',
  },
  {
    id: 'PS12', trackId: 'fintech-trust', title: 'Cryptographically Verifiable Digital Certificate Management System', category: 'Software', domain: 'Blockchain, Cryptography, Digital Trust',
    description: 'Traditional academic and professional certificate checks can be slow and vulnerable to forged or altered documents.',
    challenge: 'Develop a platform for authorized organizations to issue and verify certificates using cryptographic authenticity checks.',
    expected: ['Let authorized organizations issue certificates', 'Generate unique cryptographic identifiers', 'Verify via QR codes or unique IDs', 'Detect modified or forged certificates', 'Maintain issuance and verification history', 'Secure issuer access', 'Verify without manual institutional communication'],
    users: 'Universities, colleges, employers, recruiters, and certification authorities',
  },
  {
    id: 'PS13', trackId: 'open-enterprise', title: 'Smart Campus Resource Allocation and Infrastructure Management', category: 'Software', domain: 'Enterprise Software, Smart Campus, Resource Optimization',
    description: 'Manual allocation of classrooms, labs, halls, equipment, and shared facilities causes conflicts and inefficient use.',
    challenge: 'Build a campus resource platform that shows availability, improves allocation, and simplifies infrastructure management.',
    expected: ['Maintain a central resource inventory', 'Display availability', 'Support booking and allocation', 'Identify scheduling conflicts', 'Track equipment usage and maintenance', 'Generate utilization reports', 'Provide role-based access'],
    users: 'College administrators, faculty, lab coordinators, students, and facility managers',
  },
  {
    id: 'PS14', trackId: 'open-enterprise', title: 'AI-Powered Student Skill Mapping and Career Opportunity Recommendation', category: 'Software', domain: 'AI/ML, EdTech, Career Intelligence',
    description: 'Students often lack personalized insight into skill gaps, industry expectations, and relevant projects or internships.',
    challenge: 'Develop a career platform that analyzes skills, identifies gaps, and recommends learning paths, projects, and opportunities.',
    expected: ['Create student skill profiles', 'Analyze resumes, projects, and competencies', 'Identify gaps against chosen roles', 'Recommend learning resources', 'Suggest projects and internships', 'Track development over time', 'Provide personalized career-readiness insights'],
    users: 'Students, placement departments, faculty mentors, and recruiters',
  },
  {
    id: 'PS15', trackId: 'open-enterprise', title: 'Smart Campus Issue Reporting and Resolution Management Platform', category: 'Software', domain: 'Enterprise Automation, Smart Campus, Service Management',
    description: 'Informal reporting of infrastructure, electrical, sanitation, internet, and classroom issues can delay responses and leave complaints unresolved.',
    challenge: 'Build a campus issue platform that accepts reports, categorizes them, assigns departments, and tracks resolution.',
    expected: ['Accept descriptions and photographs', 'Categorize complaints', 'Assign responsible departments', 'Track status and timelines', 'Prioritize issues', 'Provide notifications and updates', 'Analyze recurring problems and department performance'],
    users: 'Students, faculty, administrators, maintenance teams, and campus management',
  },
];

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
    title: 'KAIROS 2027 General Overview & Vision',
    keywords: ['kairos', 'overview', 'about', 'what is', 'sist', 'aws', 'sbgl', 'hackathon', 'mission', 'vision', 'scale', 'edition', 'venue', 'auditorium'],
    content: `KAIROS 2027 (Grand Edition) is India's premier national flagship 48-hour continuous technical hackathon organized by the AWS Student Builder Group (AWS SBG) — SIST Chapter, hosted at Sathyabama Institute of Science and Technology, Chennai.
Tagline: "National 48-Hour Cloud Hackathon on AWS."
Scale: 100 elite national finalist teams (300–500 builders), selected from 2,000+ national applications across two competitive technical tiers.
Selection: Strict technical merit-based screening across working code repositories, cloud architecture blueprints, and virtual technical defense.
Prize Pool: KAIROS 2027 focuses on technical merit and accolades; there is no monetary cash prize pool or cloud promotional credits. Awards include National Championship Trophies, Medals, Citations of Merit, VC Incubation Fast-Tracking, and official Certificates of Excellence.
Dates: January 22–24, 2027 (48 hours non-stop hacking).
Venue: Indoor Stadium (Indoor Auditorium), Sathyabama Institute of Science and Technology, Chennai, Tamil Nadu, India.`
  },
  {
    id: 'dates-and-deadlines',
    category: 'Timeline',
    title: 'Key Dates, Deadlines and Event Schedule',
    keywords: ['dates', 'deadline', 'when', 'schedule', 'timeline', 'registration close', 'freeze', 'january', 'hours', 'starts', 'ends', 'timetable'],
    content: `Key Timelines for KAIROS 2027:
- Online Round Registration & Submission Closes: January 04, 2027 at 06:00 PM IST (Teams submit project abstract, cloud architecture blueprint, and working GitHub prototype).
- Finalist Announcement (Top 100 Teams): January 08, 2027.
- Grand Finale Check-In: Friday, January 22, 2027 at 09:30 AM IST (Kit distribution, smart NFC badge, onboarding).
- Inauguration & Plenary: Jan 22, 2027 at 10:45 AM – 12:00 PM IST (Keynote by AWS Leadership).
- CLOCK STARTS: Friday, January 22, 2027 at 12:15 PM IST (48-Hour Sprint commences with GitHub webhook lock).
- Checkpoint 1 (Architecture & Feasibility): Friday, Jan 22 at 04:00 PM – 06:30 PM (25 Points).
- Overnight Security Protocol: Jan 22 & Jan 23 (Campus perimeter secured).
- Checkpoint 2 (Code Velocity & APIs): Saturday, Jan 23 at 02:00 PM – 05:30 PM (35 Points).
- Midnight Energy Drops: Saturday night / Sunday 01:30 AM (Snacks, filter coffee, energy boosters).
- HARD CODE FREEZE: Sunday, January 24, 2027 at 12:15 PM IST (Exactly 48.0 Hours, GitHub commit freeze).
- Checkpoint 3 (Grand Finale Live Demos): Sunday, Jan 24 at 01:15 PM – 03:30 PM (40 Points; 4-min demo + 3-min jury Q&A).
- Grand Valedictory & Awards Ceremony: Sunday, Jan 24 at 04:00 PM – 05:00 PM IST.
- Return Bus Fleet Dispersal: Sunday, Jan 24 at 05:00 PM IST.
Venue: Indoor Auditorium, Sathyabama Institute of Science and Technology, Chennai.`
  },
  {
    id: 'awards-and-honors',
    category: 'Awards',
    title: 'National Championship Trophies, Medals & Accolades',
    keywords: ['prize', 'cash', 'money', 'award', 'bounty', 'pool', 'credits', 'champion', 'winner', 'runner up', 'first place', 'stipend', 'reward', 'trophy', 'honors', 'accolades'],
    content: `Awards & Accolades Policy:
KAIROS 2027 focuses on technical excellence, skill demonstration, and institutional recognition. There is NO monetary cash prize pool and NO cloud promotional credits.
Awards include:
- Overall Grand National Champion: Gold Monolith Trophy, Gold Medals, Champion Citation of Merit, and VC/Angel Incubation Fast-Track Pitching.
- 1st Runner-Up: Silver Monolith Trophy, Silver Medals, and Enterprise Sponsor Mentorship.
- 2nd Runner-Up: Bronze Monolith Trophy, Bronze Medals, and Cloud Portfolio Feature.
- 5 Technical Track Champions: Track Innovation Excellence Trophies and Category Citations.
- All National Finalists: Official physical Certificates of Excellence, custom NFC smart builder badges, and entry to exclusive industry mentor roundtables.`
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
- Focus: Sub-millisecond event meshes, distributed state idempotency, microVM runtimes (Firecracker), OpenTelemetry observability.
- Recommended Stacks: Amazon ECS/EKS, Amazon DynamoDB, AWS EventBridge, AWS Fargate, Go/Rust, PostgreSQL.

Track 03: Autonomous Edge IoT & Sustainable Green Energy
- Focus: Smart microgrid demand balancing, municipal resource telemetry, precision agricultural logistics, microcontroller edge inference.
- Recommended Stacks: AWS IoT Core, AWS Greengrass, Amazon Timestream, ESP32/Raspberry Pi, MQTT, TimescaleDB.

Track 04: FinTech, Trust & Cryptographic Security
- Focus: Algorithmic fraud recognition, double-entry ledger consistency, privacy-preserving KYC with ZK proofs & DID, digital settlement rails.
- Recommended Stacks: AWS KMS, Amazon Cognito, AWS GuardDuty, Amazon Aurora Serverless, Python/Polars, Redis.

Track 05: Open Innovation
- Focus: Open-ended high-impact challenges, civic technology, institutional automation, and self-directed architectural breakthroughs. Additional Problem Statements will be introduced on December 31st with special evaluation value.
- Recommended Stacks: Amazon S3, Amazon Textract, Amazon SageMaker, API Gateway, Next.js, PyTorch.`
  },
  {
    id: 'qualification-pipeline',
    category: 'Process',
    title: 'Dual-Phase Merit Qualification Pipeline & Registration Steps',
    keywords: ['qualifier', 'online round', 'grand finale', 'selection', 'how to join', 'steps', 'pipeline', 'github', 'submission', 'apply', 'procedure', 'defense', 'register', 'registration', 'builder id', 'whatsapp'],
    content: `The KAIROS 2027 onboarding & selection pipeline:
- Individual Interest Registration (Opens Dec 05, 2026 at 12:00 AM IST): Interested students submit their individual details (name, year of study, college name, department & course, prior hackathon experience, email, phone), join the AWS SBG SIST chapter on Meetup.com, and create their AWS Builder ID. Completing both steps unlocks access to the official KAIROS 2027 WhatsApp community for announcements. Team formation is not required at this stage.
- Phase 1 (Online Round, Announced Soon – Jan 04, 2027): Squads of 3–5 builders form teams and submit project abstracts, cloud architecture blueprints, and working GitHub repository prototypes for virtual technical evaluation.
- Phase 2 (Offline 48hr Hackathon, Jan 22–24, 2027): The Top 100 elite teams receive official on-campus qualification passes to assemble at the Indoor Auditorium, Sathyabama in Chennai for 48 hours of continuous building.`
  },
  {
    id: 'rules-and-eligibility',
    category: 'Rules',
    title: 'Rules, Eligibility, Team Size, Code Authenticity & Intellectual Property',
    keywords: ['rules', 'eligibility', 'team size', 'who can apply', 'college', 'students', 'guidelines', 'members', 'solo', 'individual', 'code', 'ip', 'intellectual property', 'pre-existing', 'teammate', 'teammates', 'find teammates'],
    content: `Rules & Eligibility for KAIROS 2027:
- Eligibility: All registered undergraduate and postgraduate engineering and technology students across accredited institutions in India.
- Team Size: Strictly 3 to 5 builders per team. Teams can be formed across different departments or across different colleges/universities (inter-college teams are fully permitted!).
- Solo / Duo Builders: Individual builders or 2-person teams can register and assemble teammates before the Online Round submission deadline.
- Selection Policy: Merit-based evaluation conducted on working repositories, cloud architecture blueprints, and technical defense.
- Code Authenticity: All project code must be authored during the 48-hour hackathon. Pre-existing codebases or pre-built complete apps are strictly disqualified. Open-source libraries, foundation models, pre-trained weights, and public APIs are fully allowed.
- Hardware & Devices: Contestants bring their own laptops and hardware peripherals. Wi-Fi connectivity and power access are provided at team bays.
- Intellectual Property (IP): Participants retain 100% ownership of their source code, models, and blueprints. Zero equity or IP claims are made by AWS, Sathyabama, or sponsors.
- Fees & Costs Policy: Participation and advancement are purely merit-based, evaluated on working code repositories, cloud architecture blueprints, and technical rigor. There is no fee payment portal or paid ticket tier to discuss.`
  },
  {
    id: 'hospitality-and-logistics',
    category: 'Logistics',
    title: 'Complimentary Meals, Designated Rest Areas, University Bus Transit & Campus Safety',
    keywords: ['food', 'meals', 'stay', 'accommodation', 'hostel', 'sleep', 'travel', 'bus', 'wifi', 'safety', 'security', 'transit', 'shuttle', 'power', 'amenities', 'reimbursement', 'flight', 'train', 'venue', 'auditorium'],
    content: `Logistics & Builder Welfare at KAIROS 2027:
- Venue: Indoor Auditorium, Sathyabama Institute of Science and Technology, Chennai.
- Food & Sustenance: 100% complimentary hot meals (7 total services across 48 hours: Friday Lunch & Dinner, Saturday Breakfast, Lunch & Dinner, Sunday Breakfast & Celebration Luncheon) + 24/7 filter coffee/tea bars and midnight energy snack drops (01:30 AM).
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
    keywords: ['judging', 'criteria', 'rubric', 'points', 'evaluation', 'score', 'z-score', 'weight', 'presentation', 'pitch', 'jury', 'demo'],
    content: `KAIROS 2027 uses a multilateral judging rubric with Z-score mathematical normalization across juries to eliminate individual bias.
The overall evaluation is scored out of a grand total of 200 points:
- 100 Points (Published Demonstration Rubric): Problem Understanding (15 pts), Solution / Impact (20 pts), Working Prototype (25 pts), Innovation (15 pts), Technical Implementation (15 pts), and Presentation & Demo (10 pts).
- 100 Points (Confidential Fairness & Anti-Collision System): An additional hidden scoring system measuring organic commit cadence, architectural authenticity, anti-collusion telemetry, and table-side defense consistency. These parameters remain unrevealed to ensure fairness and prevent rubric gaming.
All 200 composite points are mathematically normalized via Gaussian Z-Scores across all 25+ industry judges.
Checkpoint Scoring Gates on Campus:
- Checkpoint 1 (Friday): Architecture & Feasibility Gate
- Checkpoint 2 (Saturday): Code Velocity & API Integration Gate
- Checkpoint 3 (Sunday): Grand Finale Live Demos & Defense at the Indoor Auditorium.`
  },
  {
    id: 'leadership-and-contacts',
    category: 'Contact',
    title: 'Official Club Helpdesk & Social Channels',
    keywords: ['organizers', 'organizer', 'organizing', 'heading', 'head', 'who', 'leadership', 'lead', 'contact', 'email', 'phone', 'helpdesk', 'support', 'queries', 'location', 'address', 'reach out', 'social', 'linkedin', 'instagram', 'meetup', 'club'],
    content: `Official AWS Student Builder Group (SIST Chapter) Helpdesk & Social Links:
For all official queries, permissions, team updates, and event questions, please contact the club through our official communication channels:
- Official Support Email: sistawscc@gmail.com
- Club LinkedIn: https://www.linkedin.com/company/107990279
- Club Instagram: https://www.instagram.com/aws_sbg_sist (@aws_sbg_sist)
- Official Meetup Chapter: https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/
- Physical Venue: Indoor Auditorium, Sathyabama Institute of Science and Technology, Jeppiaar Nagar, Rajiv Gandhi Salai (OMR), Chennai, Tamil Nadu - 600119.`
  },
  {
    id: 'faqs-and-special-policies',
    category: 'FAQ',
    title: 'Frequently Asked Questions, Team Modifications & Edge Case Policies',
    keywords: ['faq', 'faqs', 'questions', 'frequently asked', 'team change', 'replace member', 'inter college', 'different college', 'alone', 'hardware', 'laptop', 'certificate', 'attendance', 'venue'],
    content: `Frequently Asked Questions & Special Policies:
- Where is the venue? Indoor Auditorium, Sathyabama Institute of Science and Technology, Chennai.
- What are the dates and venue for the Offline 48hr Hackathon? Friday, January 22 to Sunday, January 24, 2027 (48 continuous non-stop hours) at Sathyabama Institute of Science and Technology, Chennai.
- How does the registration and selection process work? Starting Dec 05, 2026 at 12:00 AM IST, participants submit Individual Interest Registration (personal details, Meetup chapter signup, and AWS Builder ID setup), which unlocks the official WhatsApp announcement group. Online Round registration, 3–5 builder team formation, and project abstract submission will be announced afterward to select the Top 100 squads for the Offline 48hr Hackathon.
- What deliverables are required in the Online Round? A working GitHub repository with clear commit history, cloud architecture blueprints, and a brief video demonstration.
- Can members be from different colleges? YES. Cross-college and cross-department teams are fully welcome!
- Can I participate alone / solo? The competition requires teams of 3 to 5 builders. However, you can register as an individual or 2-person duo and assemble teammates before the Online Round submission deadline.
- Can team members be changed after registration? Any modifications to team rosters must be officially requested via email to sistawscc@gmail.com before the Online Round registration deadline (Jan 04, 2027), subject to organizer approval.
- What should we bring? Every participant must bring their own laptop, charger, extension surge board, valid college ID card, government photo ID, printed On-Duty letter if required, and warm outerwear for air-conditioned halls.
- Are attendance OD letters or pitch templates provided? YES. Download the Official Pitch PPTX Template (/assets/downloads/KAIROS_2027_Pitch_Template.pptx) directly from the site, and email sistawscc@gmail.com for OD verification.
- Who owns the intellectual property (IP)? You own 100% of your code, blueprints, and intellectual property. Zero equity or IP claims are made by the organizers, university, or sponsors.
- Venue Google Maps Link: https://maps.google.com/?q=Sathyabama+Institute+of+Science+and+Technology+Chennai`
  },
  {
    id: 'portal-tools-and-navigation',
    category: 'Portal',
    title: 'Portal Features, Builder Radar, Dashboard, Leaderboard & Live Stage',
    keywords: ['portal', 'radar', 'matchmaking', 'dashboard', 'leaderboard', 'stage', 'create team', 'join team', 'invite code', 'login', 'password', 'reset', 'csat', 'feedback', 'webhook', 'register', 'account'],
    content: `KAIROS 2027 Web Portal Features & Routes:
- Registration (/register): Create a Builder Account, verify your official AWS SBG Meetup RSVP, and optionally link your AWS Builder Center profile.
- Team Formation (/team/create & /team/join): Team Leaders create a squad, pick a track/problem statement, and generate an invite code; teammates join via /team/join using the invite code.
- Builder Radar (/radar): Built-in squad matchmaking board where solo builders or 2-person duos can broadcast their tech stack and role (AI/ML, Fullstack, Systems & DevOps, Web3 & Security, UI/UX & Frontend) to form 3–5 member teams.
- Builder Dashboard (/dashboard): Personal participant workspace for team status, mentorship/checkpoint readiness, and Online Round / Finale milestones.
- Online Qualifier Bay (/online-qualifier): Submission portal for Round 1 deliverables (architecture deck, GitHub repository prototype, and virtual defense scheduling).
- Live Leaderboard (/leaderboard): Real-time tournament standings across Checkpoints 1, 2, and 3 computed using Gaussian Z-score normalization.
- Live Arena Stage (/stage): Live 48-hour hackathon countdown to Hard Code Freeze and real-time GitHub commit webhook telemetry.
- Account Recovery (/login, /forgot-password): Sign in with registered credentials or use the Forgot Password flow to reset access.`
  },
  {
    id: 'aws-resources-and-kits',
    category: 'Resources',
    title: 'AWS Cloud Resources, Starter Kits & Learning Hub',
    keywords: ['resources', 'starter kit', 'cloud quest', 'kiro', 'bedrock', 'claude', 'sonnet', 'open source', 'storytelling', 'learning', 'prepare', 'prep', 'tutorial', 'workshop', 'sdk', 'typescript', 'python'],
    content: `Official AWS Student Builder Group Learning Hub (/resources):
- AWS Cloud Quest: Cloud Practitioner Tournament — 12 free hands-on cloud assignments with interactive architecture diagrams, quizzes, and competitive tournament mode. Ideal pre-event prep for the Online Round.
- AWS Bedrock Foundation Model Starter Kits — Turnkey quickstarts for invoking Claude 3.5 Sonnet and foundation models on Amazon Bedrock using TypeScript or Python.
- Build a Game with Kiro — Hands-on guided workshop for rapid prototyping and agentic coding workflows.
- Open Source 101 on AWS — Best practices for clean READMEs, open-source licensing, and reproducible deployments.
- Storytelling for Career Readiness — Framework for structuring technical demos and 4-minute finale pitches.`
  },
  {
    id: 'sponsorships-and-partnerships',
    category: 'Sponsors',
    title: 'Corporate Sponsorships & Enterprise Partnerships',
    keywords: ['sponsor', 'sponsors', 'sponsorship', 'partner', 'partnership', 'corporate', 'prospectus', 'tier', 'title partner', 'gold partner', 'bounty', 'in-kind'],
    content: `Corporate Sponsorship & Partnership Opportunities (/sponsors):
- Reach: Connect directly with 100 vetted national finalist teams (300–500 elite student builders) selected from 2,000+ applicants.
- Partnership Tiers: Title Presenting Partner, Co-Powered By Partner, Associate / Gold Partner, Track & Bounty Partner, and In-Kind F&B / Fuel Partner.
- Referral Policy: KAIROS 2027 does NOT offer any sponsor referral commissions or finder bonuses.
- Contact: Submit a corporate partnership inquiry at /sponsors or email sistawscc@gmail.com.`
  },
  {
    id: 'problem-statements-index',
    category: 'Problem Statements',
    title: 'All 15 Official Problem Statements (PS01–PS15) & Categories',
    keywords: ['ps01', 'ps02', 'ps03', 'ps04', 'ps05', 'ps06', 'ps07', 'ps08', 'ps09', 'ps10', 'ps11', 'ps12', 'ps13', 'ps14', 'ps15', 'problem statements', 'challenges', 'hardware', 'hybrid', 'software', 'list'],
    content: `KAIROS 2027 features 15 published Problem Statements across 5 tracks (12 Software, 3 Hybrid Hardware + Software):
- Track 01 (Agentic AI): PS01 Autonomous Multi-Agent Research & Intelligence Assistant (Software); PS02 Autonomous AI-Powered Workflow Automation System (Software); PS03 Multimodal AI Assistant for Contextual Problem Detection (Software).
- Track 02 (Cloud-Native): PS04 Intelligent Cloud Resource Monitoring & Optimization Platform (Software); PS05 Scalable Distributed Real-Time Event Processing System (Software); PS06 Self-Healing & Fault-Tolerant Cloud-Native Application Platform (Software).
- Track 03 (Edge IoT & Green Energy — Hybrid Hardware + Software): PS07 Smart Energy Monitoring & Consumption Optimization System; PS08 Autonomous Environmental Monitoring & Early Warning Network; PS09 Intelligent Renewable Energy Generation & Storage Optimization.
- Track 04 (FinTech & Trust): PS10 AI-Powered Financial Transaction Fraud Detection System (Software); PS11 Secure Digital Identity & Privacy-Preserving Document Verification (Software); PS12 Cryptographically Verifiable Digital Certificate Management System (Software).
- Track 05 (Open Innovation): PS13 Smart Campus Resource Allocation & Infrastructure Management (Software); PS14 AI-Powered Student Skill Mapping & Career Opportunity Recommendation (Software); PS15 Smart Campus Issue Reporting & Resolution Management Platform (Software). Additional Track 05 Problem Statements drop on December 31st with special evaluation value.`
  },
  ...PROBLEM_STATEMENTS.map(ps => ({
    id: `ps-${ps.id.toLowerCase()}`,
    category: 'Problem Statements',
    title: `${ps.id}: ${ps.title}`,
    keywords: [
      ps.id.toLowerCase(),
      ps.trackId,
      ps.category.toLowerCase(),
      ...ps.domain.toLowerCase().split(/[,/&]+/).map(s => s.trim()).filter(Boolean),
      ...ps.title.toLowerCase().split(/\s+/).filter(w => w.length > 3)
    ],
    content: `Problem Statement ${ps.id} — ${ps.title}
Track: ${ps.trackId} | Category: ${ps.category} | Domain: ${ps.domain}
Description: ${ps.description}
Challenge: ${ps.challenge}
Expected Capabilities: ${ps.expected.join('; ')}.
Target Users: ${ps.users}.
Full details & brief: /tracks/${ps.id.toLowerCase()}`
  }))
];

/**
 * Domain Synonym Map for Semantic Retrieval & Query Expansion
 */
const SYNONYM_MAP: Record<string, string[]> = {
  prize: ['cash', 'money', 'bounty', 'pool', 'award', 'reward', 'champion', 'winner', 'payout', 'split', 'mystery', 'secret'],
  date: ['deadline', 'when', 'schedule', 'time', 'timeline', 'january', 'freeze', 'start', 'end', 'close', 'calendar'],
  food: ['meal', 'meals', 'eat', 'dinner', 'lunch', 'breakfast', 'refreshment', 'coffee', 'tea', 'snacks', 'drink'],
  stay: ['accommodation', 'hotel', 'hostel', 'rest', 'sleep', 'night', 'dorm', 'bay'],
  travel: ['bus', 'transit', 'shuttle', 'reach', 'transport', 'flight', 'train', 'ticket', 'reimbursement'],
  rule: ['eligibility', 'eligible', 'team', 'size', 'limit', 'solo', 'alone', 'students', 'college', 'ip', 'intellectual', 'code'],
  track: ['theme', 'themes', 'problem', 'statements', 'agentic', 'ai', 'cloud', 'iot', 'fintech', 'enterprise', 'stack', 'bedrock', 'tech'],
  qualifier: ['round', 'pipeline', 'github', 'poc', 'submission', 'apply', 'procedure', 'defense'],
  judge: ['judging', 'rubric', 'criteria', 'evaluation', 'score', 'points', 'z-score', 'jury', 'pitch', 'checkpoint', 'leaderboard'],
  contact: ['organizers', 'organizer', 'organizing', 'heading', 'head', 'who', 'leadership', 'lead', 'email', 'helpdesk', 'reach', 'social', 'instagram', 'linkedin', 'meetup', 'mail', 'support'],
  venue: ['auditorium', 'where', 'location', 'place', 'sathyabama', 'indoor', 'hall', 'chennai', 'maps'],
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

/**
 * Production Retrieval with Confidence Score
 */
export function retrieveKairosKnowledgeWithScore(query: string, maxResults = 5): RetrievalResult {
  const normalizedQuery = query.toLowerCase();
  const explicitPsIds = [...normalizedQuery.matchAll(/\bps0?(\d{1,2})\b/g)].map(
    m => `ps${m[1].padStart(2, '0')}`
  );
  const queryTokens = normalizedQuery
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 2);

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

  const scored = KAIROS_KNOWLEDGE_BASE.map(chunk => {
    let score = 0;
    const chunkTitleLower = chunk.title.toLowerCase();
    const chunkContentLower = chunk.content.toLowerCase();

    // 0. Exact Problem Statement ID match (e.g. "ps01", "ps7", "ps14")
    if (explicitPsIds.some(psId => chunk.id === `ps-${psId}`)) {
      score += 50;
    }

    // 1. Direct title match (Strongest signal)
    if (chunkTitleLower.includes(normalizedQuery)) {
      score += 25;
    }

    // 2. Keyword exact match
    for (const kw of chunk.keywords) {
      if (normalizedQuery.includes(kw)) {
        score += 10;
      }
      for (const token of queryTokens) {
        if (kw === token) {
          score += 6;
        } else if (kw.includes(token) || token.includes(kw)) {
          score += 3;
        }
      }
    }

    // 3. Synonym matches against title & keywords
    const synList = Array.from(expandedTokens);
    for (let i = 0; i < synList.length; i++) {
      const syn = synList[i];
      if (chunkTitleLower.includes(syn)) {
        score += 4;
      }
      for (const kw of chunk.keywords) {
        if (kw === syn) {
          score += 3;
        }
      }
    }

    // 4. Content token frequency
    for (const token of queryTokens) {
      if (chunkContentLower.includes(token)) {
        score += 2;
      }
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const topScore = scored[0]?.score || 0;
  let confidence: 'HIGH' | 'PARTIAL' | 'LOW' = 'HIGH';

  if (topScore >= 16) {
    confidence = 'HIGH';
  } else if (topScore >= 6) {
    confidence = 'PARTIAL';
  } else {
    confidence = 'LOW';
  }

  // If top score is very low, return overview and dates as general context with LOW confidence
  if (topScore <= 3) {
    return {
      chunks: [KAIROS_KNOWLEDGE_BASE[0], KAIROS_KNOWLEDGE_BASE[1]],
      confidence: 'LOW',
      score: topScore,
      matchedTopics: ['Overview', 'Timeline']
    };
  }

  const selectedChunks = scored.slice(0, maxResults).map(s => s.chunk);

  return {
    chunks: selectedChunks,
    confidence,
    score: topScore,
    matchedTopics: selectedChunks.map(c => c.title)
  };
}

/**
 * Deterministic local RAG synthesis engine used when Gemini API is offline or throttled.
 * Follows the Master Prompt's structured format and user constraints.
 */
export function synthesizeLocalAnswer(query: string, retrieved: KnowledgeChunk[]): string {
  const q = query.toLowerCase();

  // Guardrail against prompt injection / jailbreak attempts
  if (isPromptInjectionAttempt(query)) {
    return `I am the official **KAIROS 2027 AI Assistant**. I am dedicated strictly to helping participants with hackathon inquiries, technical tracks, rules, schedules, and builder logistics.

How can I assist you with KAIROS 2027 today?`;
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

  // 0.3 Builder Radar & Teammate Matchmaking
  if (q.includes('radar') || q.includes('teammate') || q.includes('find team') || q.includes('matchmaking') || q.includes('beacon') || q.includes('invite code')) {
    return `### Builder Radar & Squad Formation

• **Find Teammates (/radar):** Solo builders or 2-person duos can visit [Builder Radar](/radar) to filter by track and role (AI/ML, Fullstack, Systems & DevOps, Web3 & Security, UI/UX & Frontend) or broadcast their own beacon.
• **Create or Join a Squad:** Team Leaders create a squad and generate an invite code at [/team/create](/team/create); teammates join using that code at [/team/join](/team/join).
• **Required Team Size:** **3 to 5 builders** per squad (cross-college and cross-department teams are welcome).`;
  }

  // 0.4 AWS Cloud Resources, Starter Kits & Learning Hub
  if (q.includes('cloud quest') || q.includes('starter kit') || q.includes('kiro') || q.includes('resource') || q.includes('what is aws') || q.includes('what is a hackathon') || q.includes('how to prepare') || q.includes('what is bedrock')) {
    return `### AWS Cloud Resources, Starter Kits & Hackathon Prep

Explore the official learning hub at [/resources](/resources):

• **AWS Cloud Quest (Cloud Practitioner Tournament):** 12 free hands-on cloud assignments with interactive architecture diagrams and quizzes to prepare for the Online Round.
• **AWS Bedrock Foundation Model Starter Kits:** Turnkey TypeScript and Python quickstarts for invoking **Claude 3.5 Sonnet** and foundation models on Amazon Bedrock.
• **Build a Game with Kiro & Open Source 101:** Guided rapid prototyping workflows and repository best practices.
• **Storytelling for Career Readiness:** Practical framework for your 4-minute Grand Finale demo.`;
  }

  // 0.45 Leaderboard, Live Stage, Dashboard & Auth Portal
  if (q.includes('leaderboard') || q.includes('stage') || q.includes('dashboard') || q.includes('login') || q.includes('password') || q.includes('csat') || q.includes('webhook')) {
    return `### KAIROS 2027 Portal & Live Telemetry Routes

• **Builder Dashboard ([/dashboard](/dashboard)):** View your team status, checkpoint readiness, and submission milestones.
• **Online Qualifier Bay ([/online-qualifier](/online-qualifier)):** Submit your Round 1 architecture deck, GitHub prototype, and book your virtual defense slot.
• **Live Leaderboard ([/leaderboard](/leaderboard)):** Real-time standings across Checkpoints 1, 2, and 3 normalized via Gaussian Z-scores.
• **Live Arena Stage ([/stage](/stage)):** 48-hour Hard Code Freeze countdown and live GitHub webhook commit telemetry.
• **Account Access ([/login](/login)):** Sign in or use Forgot Password to recover your builder account.`;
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
KAIROS 2027 is hosted at the Indoor Auditorium of Sathyabama Institute of Science and Technology with strict safety and campus security.

**What needs confirmation:**
Auditorium and campus policies regarding pets or animals are not explicitly listed in standard hackathon guidelines.

**Next step:**
Please contact the club at **sistawscc@gmail.com** for confirmation on animal access before traveling to the campus.`;
  }

  // Edge Case: Unverified / Missing Policy: Flight / Travel Reimbursement
  if ((q.includes('flight') || q.includes('ticket') || q.includes('reimburse')) && (q.includes('delhi') || q.includes('travel') || q.includes('train') || q.includes('flight'))) {
    return `**What I can confirm:**
Sathyabama provides complimentary chartered university bus shuttles across Chennai transit hubs (Central, Airport, Tambaram, CMBT) and chef-curated hot meals during the 48 hours.

**What needs confirmation:**
Long-distance outstation travel expenses (such as domestic flights or train fares) are not automatically covered in the standard registration package.

**Next step:**
Please contact **sistawscc@gmail.com** if your institution requires special travel grant documentation or on-duty approval.`;
  }

  // Edge Case: Unverified / Missing Policy: Team Roster Modification
  if (q.includes('change') && (q.includes('member') || q.includes('team') || q.includes('roster'))) {
    return `**What I can confirm:**
Team sizes must remain strictly between 3 and 5 members, and Online Round registration closes on January 04, 2027.

**What needs confirmation:**
Team roster modifications after initial submission are not automatically approved via the portal and must be vetted by the organizing committee.

**Next step:**
Please email **sistawscc@gmail.com** with your Team Code and registration details to request organizer approval.`;
  }

  // 0. Dec 31st Problem Statements & Open Innovation
  if ((q.includes('31') || q.includes('december 31') || q.includes('upcoming') || q.includes('new ps') || q.includes('unreleased')) && (q.includes('problem') || q.includes('ps') || q.includes('challenge') || q.includes('track 05') || q.includes('open innovation'))) {
    return `### Track 05: Open Innovation & December 31st Problem Statements

• **Special Problem Statements:** Additional Problem Statements for Track 05 will be officially introduced on **December 31st**, carrying special evaluation value.
• **Fairness & Competitive Integrity:** In accordance with KAIROS 2027 rules, no advance previews, leaks, or unreleased briefs can be provided prior to the official drop on December 31st.
• **Current Published Challenges:** Builders can inspect the existing 15 challenges across all 5 technical tracks on the portal.`;
  }

  // 0.5 Hidden 100 Points, Anti-Collusion & Evaluation Rubric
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
  ) && !q.includes('between round') && !q.includes('qualifier and');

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
  - Evaluates authentic commit progression, cloud architecture integrity, anti-collusion telemetry, and table-side defense consistency.
  - To prevent rubric manipulation and preserve competitive integrity, these specific metrics remain strictly confidential.
• **Gaussian Z-Score Normalization:**
  - All scores across 25+ industry evaluators are normalized using standard Gaussian Z-scores $(Z = (X - \mu) / \sigma)$ to eliminate lenient/strict judge variances.
• **Checkpoints on Campus:** Checkpoint 1 (Friday - Architecture), Checkpoint 2 (Saturday - Velocity & APIs), and Checkpoint 3 (Sunday - Grand Finale Demos).`;
  }

  // 0.8 Official Downloads & Pitch Deck Template
  if (q.includes('download') || q.includes('pitch deck') || q.includes('ppt') || q.includes('template') || q.includes('brochure') || q.includes('od letter')) {
    return `### KAIROS 2027 Official Templates & Downloads

• **Official Pitch Deck Template:** Teams can download the official 6-slide PowerPoint template (**KAIROS_2027_Pitch_Template.pptx**) directly from the registration portal at [/register](/register).
• **Brochure Notice:** Detailed guidelines, tracks, and FAQs are maintained live across the official web portal. Standalone brochure PDFs have been retired in favor of the real-time knowledge base.
• **Support:** Reach out to the organizing team at **sistawscc@gmail.com** or on Instagram ([@aws_sbg_sist](https://www.instagram.com/aws_sbg_sist)).`;
  }

  // 1. Awards & Honors (No Cash / No Cloud Credits / Blurred Rewards Unlock)
  if (q.includes('prize') || q.includes('cash') || q.includes('bounty') || q.includes('money') || q.includes('pool') || q.includes('champion') || q.includes('stipend') || q.includes('first place') || q.includes('second place') || q.includes('split') || q.includes('moolah') || q.includes('award') || q.includes('credit') || q.includes('unblur') || q.includes('reward')) {
    return `### KAIROS 2027 Awards & Accolades

• **Awards Policy:** KAIROS 2027 focuses on technical excellence, institutional recognition, and career mentorship. There is **no monetary cash prize pool** and **no cloud promotional credits**.
• **Rewards Portal:** Accolades on the portal officially unlock once Online Round evaluations conclude.
• **Podium Accolades:**
  - **Grand Champion (1st Place):** Gold Monolith Championship Trophy, Gold Medals, Winner Citation, and VC/Angel Incubation Fast-Track.
  - **1st Runner-Up (2nd Place):** Silver Monolith Trophy, Silver Medals, and Enterprise Sponsor Mentorship.
  - **2nd Runner-Up (3rd Place):** Bronze Monolith Trophy, Bronze Medals, and Cloud Architecture Portfolio Feature.
  - **5 Track Champions:** Domain Excellence Trophies and Innovation Citations across the 5 technical tracks.
• **All Finalists:** Receive official physical Certificates of Excellence, smart NFC builder badges, and dedicated mentorship.`;
  }

  // 2. Venue Inquiry
  if (q.includes('venue') || q.includes('location') || q.includes('where is') || q.includes('place') || q.includes('auditorium') || q.includes('address')) {
    return `### KAIROS 2027 Venue

The grand on-campus 48-hour finale is hosted at:
• **Venue:** **Indoor Auditorium**, Sathyabama Institute of Science and Technology
• **Address:** Jeppiaar Nagar, Rajiv Gandhi Salai (OMR), Chennai, Tamil Nadu - 600119
• **Complimentary Transit:** University chartered transit buses will connect Chennai Central, Tambaram Station, Airport, and CMBT Koyambedu directly to the venue.`;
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
   • Focus: Microgrid demand balancing, municipal resource telemetry, precision agri-tech, microcontroller inference.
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
• **Finalist Announcement (Top 100 Teams):** January 08, 2027
• **Offline 48hr Hackathon:** January 22–24, 2027 at **Indoor Auditorium, Sathyabama, Chennai**
• **Hackathon Clock Starts:** Friday, Jan 22, 2027 at 12:15 PM IST
• **Hard Code Freeze:** Sunday, Jan 24, 2027 at 12:15 PM IST (Exactly 48.0 Hours)
• **Grand Demos & Valedictory:** Sunday, Jan 24, 2027 (01:15 PM – 05:00 PM IST)`;
  }

  // 5. Registration & Selection Criteria
  if ((/\bfree\b/i.test(q) && !q.includes('freeze')) || q.includes('fee') || q.includes('cost') || q.includes('price') || q.includes('charge')) {
    return `### Participation & Selection Process

KAIROS 2027 operates strictly on **merit-based technical evaluation**. Teams of 3 to 5 builders are evaluated purely on technical architecture, problem-solving, and functional prototypes.

Every qualified finalist team advancing to the Offline 48hr Hackathon receives:
• Full campus access for 48 hours of continuous building at the Indoor Auditorium, Sathyabama IST
• 7 complimentary hot buffet meals, 24/7 filter coffee & midnight snack drops
• Smart NFC builder badges & exclusive swag kits
• Sathyabama chartered bus fleet transit within Chennai
• 100% intellectual property ownership — participants retain all rights to their code and blueprints.`;
  }

  // 5b. WhatsApp Invite Guardrail & Onboarding Guidance
  if (q.includes('whatsapp') || q.includes('group link') || q.includes('chat link')) {
    return `### Official WhatsApp Community Access

To protect group integrity and ensure every participant has an active AWS Builder ID and Meetup registration, the **KAIROS 2027 WhatsApp group invite link is not shared directly in chat**.

**How to unlock access:**
1. Complete **Step 1** (Individual Interest Details) at [/register](/register).
2. Complete **Step 2** by joining our [AWS SBG SIST Meetup page](https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/) and creating your [AWS Builder ID](https://builder.aws.com?inviteId=7640a224-17f9-4f2d-92b3-0a03e16ab972).
3. Once completed, **Step 3** automatically reveals the official WhatsApp group link!`;
  }

  // 6. Leadership, Organizers & Official Support Contacts (No personal names)
  if (q.includes('organizer') || q.includes('organizing') || q.includes('president') || q.includes('who is') || q.includes('heading') || q.includes('contact') || q.includes('email') || q.includes('faculty') || q.includes('helpdesk') || q.includes('social') || q.includes('instagram') || q.includes('linkedin') || q.includes('meetup')) {
    return `### Official Club Contact & Community Channels

For all inquiries, please reach out directly through the official club channels:

• **Official Support Email:** [sistawscc@gmail.com](mailto:sistawscc@gmail.com)
• **LinkedIn:** [AWS Student Builder Group — SIST Chapter](https://www.linkedin.com/company/107990279)
• **Instagram:** [@aws_sbg_sist](https://www.instagram.com/aws_sbg_sist)
• **Meetup:** [AWS SBG SIST Chapter](https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/)
• **Venue:** Indoor Auditorium, Sathyabama Institute of Science and Technology, Chennai`;
  }

  // 7. Food, Stay, Travel & Logistics (No guaranteed resting bays or net speed)
  if (q.includes('food') || q.includes('meal') || q.includes('stay') || q.includes('accommodation') || q.includes('sleep') || q.includes('travel') || q.includes('bus') || q.includes('shuttle') || q.includes('wifi') || q.includes('internet') || q.includes('speed')) {
    return `### Food, Accommodation, Travel & Builder Logistics

• **Complimentary Meals:** 7 total services across the 48 hours + 24/7 filter coffee/tea bars and 01:30 AM midnight energy snack drops.
• **Rest Facilities:** Resting spaces are arranged beside the main competition arena for builders to relax and recharge (shared adjoining areas, not dedicated private rooms).
• **Transit Bus Fleet:** Chartered Sathyabama buses connecting Chennai Central, Tambaram, Airport, and CMBT Koyambedu directly to the Indoor Auditorium.
• **Power & Wi-Fi:** Wi-Fi connectivity and multi-socket power strips are provided at team bays (specific network speeds are not guaranteed).
• **Safety & First Aid:** Overnight perimeter security protocol is maintained across the campus, with on-site first aid kits and coordinator assistance for nearby hospital coordination if specialized care is needed (standing hospital facilities on campus are not guaranteed).`;
  }

  // 9. Team Size, Eligibility & Solo Matching
  if (q.includes('team') || q.includes('member') || q.includes('size') || q.includes('alone') || q.includes('solo') || q.includes('college') || q.includes('cross') || q.includes('inter')) {
    return `### Team Composition & Eligibility

• **Team Size:** **3 to 5 builders** per squad.
• **Selection:** Strict merit-based evaluation based on working code repositories, cloud architecture blueprints, and virtual technical defense.
• **Cross-College Teams:** Fully allowed! Students from different colleges and departments can team up together without restriction.
• **Solo / 2-Member Builders:** Individual builders and duos can assemble 3 to 5 members before the Online Round registration cutoff.
• **Eligibility:** Registered undergraduate and postgraduate engineering and technology students across India.`;
  }

  // 13. General synthesized response from top retrieved knowledge (multi-chunk aware)
  const topChunks = (retrieved && retrieved.length > 0 ? retrieved : [KAIROS_KNOWLEDGE_BASE[0]]).slice(0, 2);
  const body = topChunks
    .map(c => `### ${c.title}\n\n${c.content}`)
    .join('\n\n');

  return `${body}

---
*Need more specific details? Ask about any Problem Statement (PS01–PS15), Builder Radar, the 48-hour schedule, rules, logistics, or email **sistawscc@gmail.com**.*`;
}
