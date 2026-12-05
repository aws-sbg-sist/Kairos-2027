export type ProblemStatement = {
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

export const PROBLEM_STATEMENTS: ProblemStatement[] = [
  {
    id: 'PS01', trackId: 'agentic-ai', title: 'Multi-Agent Research & Citation Assistant', category: 'Software', domain: 'Agentic AI, Multi-Agent Systems, Generative AI',
    description: 'Reviewing dense research across fragmented sources takes hours, and single-prompt LLM summaries frequently fabricate claims or drop provenance.',
    challenge: 'Build an autonomous research assistant that investigates a topic, gathers information from multiple sources, verifies findings, and produces an evidence-backed report.',
    expected: ['Accept research topics or complex queries', 'Break work into smaller tasks', 'Use specialized agents for research, analysis, and verification', 'Retrieve information from multiple sources', 'Identify conflicting or unreliable claims', 'Generate structured reports with source citations'],
    users: 'Researchers, students, business analysts, and academic institutions',
  },
  {
    id: 'PS02', trackId: 'agentic-ai', title: 'Natural-Language Workflow Automation Engine', category: 'Software', domain: 'Agentic AI, Process Automation, Generative AI',
    description: 'Manual approvals, spreadsheet handoffs, and unstructured PDFs stall routine operations across teams that lack dedicated scripting.',
    challenge: 'Develop a system that understands natural-language instructions, plans multi-step workflows, and executes approved operations across applications or simulated environments.',
    expected: ['Accept natural-language workflow instructions', 'Convert instructions into executable tasks', 'Assign tasks to specialized agents', 'Extract fields from documents and forms', 'Maintain execution state and step history', 'Require human sign-off for sensitive operations'],
    users: 'SMEs, administrative teams, operations leads, and university staff',
  },
  {
    id: 'PS03', trackId: 'agentic-ai', title: 'Multimodal Assistant for Field Troubleshooting', category: 'Software', domain: 'Multimodal AI, Computer Vision, Generative AI',
    description: 'Real-world equipment and learning issues are easier to explain with photos, video, voice, and manuals than typed queries alone.',
    challenge: 'Build an assistant that combines image, text, and audio inputs to identify real-world problems and offer context-aware guidance.',
    expected: ['Accept image, text, and voice inputs', 'Extract signals across each modality', 'Identify relevant objects, errors, or conditions', 'Combine evidence across inputs', 'Generate contextual troubleshooting steps', 'Support follow-up questions with confidence indicators'],
    users: 'Students, technical support teams, educators, and field service technicians',
  },
  {
    id: 'PS04', trackId: 'cloud-native', title: 'Cloud Cost & Resource Optimization Monitor', category: 'Software', domain: 'Cloud Computing, AI/ML, Resource Optimization',
    description: 'Static cloud provisioning drives waste: idle instances keep billing while burst workloads hit memory and CPU bottlenecks.',
    challenge: 'Develop a monitoring platform that analyzes infrastructure utilization, flags inefficiencies, and recommends right-sized resource allocation.',
    expected: ['Track CPU, memory, storage, and network usage', 'Visualize service-level infrastructure load', 'Detect overprovisioned and underused instances', 'Forecast traffic or resource bottlenecks', 'Recommend concrete sizing or scaling changes', 'Alert on abnormal consumption spikes'],
    users: 'Cloud administrators, DevOps engineers, startups, and infrastructure teams',
  },
  {
    id: 'PS05', trackId: 'cloud-native', title: 'High-Throughput Real-Time Event Pipeline', category: 'Software', domain: 'Distributed Systems, Event Streaming, High-Throughput Computing',
    description: 'Applications generate bursts of events from sensors, clicks, and payments that drop or lag when processed synchronously.',
    challenge: 'Design a distributed platform that ingests, processes, and aggregates high volumes of real-time events reliably at low latency.',
    expected: ['Ingest concurrent event streams from multiple sources', 'Process and enrich events in real time', 'Filter and window-aggregate incoming records', 'Scale consumer workloads across workers', 'Handle duplicate events and retry failures cleanly', 'Surface throughput and p95 latency metrics under load'],
    users: 'FinTech teams, e-commerce platforms, IoT operators, and data engineers',
  },
  {
    id: 'PS06', trackId: 'cloud-native', title: 'Self-Healing Microservices Recovery Platform', category: 'Software', domain: 'Cloud-Native Computing, DevOps, Distributed Systems',
    description: 'When one container or dependency degrades silently, cascading timeouts take down the application before an engineer can intervene.',
    challenge: 'Build a health-monitoring and automated recovery system that detects unhealthy services and triggers safe remediation.',
    expected: ['Monitor health across distributed services', 'Detect latency spikes, crashes, and failing probes', 'Isolate degraded containers or instances', 'Trigger automated restarts or traffic shifts', 'Record central incident timelines and failure logs', 'Demonstrate fault injection and automatic recovery'],
    users: 'DevOps engineers, site reliability engineers, and platform teams',
  },
  {
    id: 'PS07', trackId: 'edge-iot', title: 'Building Energy Metering & Waste Detector', category: 'Hybrid (Hardware + Software)', domain: 'IoT, Energy Management, Sustainability',
    description: 'Homes, campuses, and labs draw heavy loads without appliance-level visibility into standby waste or peak tariff surges.',
    challenge: 'Develop an energy monitoring system using sensors or simulated feeds to track consumption, catch anomalies, and recommend cuts in waste.',
    expected: ['Read electricity usage via sensors or simulated streams', 'Display live and historical load profiles', 'Flag abnormal power draws and phantom loads', 'Estimate electricity costs by zone', 'Suggest actionable conservation schedules', 'Trigger alerts across multiple metering points'],
    users: 'Households, college campuses, labs, and facility managers',
  },
  {
    id: 'PS08', trackId: 'edge-iot', title: 'Offline-Resilient Air & Environmental Warning Mesh', category: 'Hybrid (Hardware + Software)', domain: 'Edge IoT, Environmental Sustainability, Edge Compute',
    description: 'Air quality, smoke, gas leaks, and heat stress shift rapidly, leaving cloud-only dashboards blind whenever local Wi-Fi drops.',
    challenge: 'Design a local environmental monitoring network that analyzes sensor data on the edge and issues early warnings even offline.',
    expected: ['Collect at least two environmental sensor parameters', 'Run threshold evaluation locally at the edge', 'Detect sudden hazardous condition shifts', 'Dispatch immediate local and remote alerts', 'Plot current readings and multi-day trends', 'Buffer readings safely during internet outages'],
    users: 'Neighborhoods, university campuses, safety officers, and municipal bodies',
  },
  {
    id: 'PS09', trackId: 'edge-iot', title: 'Solar Generation & Battery Dispatch Optimizer', category: 'Hybrid (Hardware + Software)', domain: 'Green Energy, IoT, Energy Storage, Forecasting',
    description: 'Solar and wind output fluctuates throughout the day; uncoordinated battery charge and discharge wastes surplus clean power.',
    challenge: 'Build a platform that tracks generation and battery state of charge to schedule storage and load dispatch around demand forecasts.',
    expected: ['Track live solar/wind output and load demand', 'Monitor battery charge and health levels', 'Forecast short-term generation and consumption', 'Generate automated charge/discharge schedules', 'Flag supply deficits and excess feed-in windows', 'Provide an operator overview dashboard'],
    users: 'Solar-powered homes, campuses, microgrid operators, and clean-tech teams',
  },
  {
    id: 'PS10', trackId: 'fintech-trust', title: 'Explainable Payment Fraud Risk Engine', category: 'Software', domain: 'FinTech, AI/ML, Cybersecurity',
    description: 'Static fraud rules block legitimate student and retail payments while missing coordinated account-takeover transfer sequences.',
    challenge: 'Develop a scoring engine that flags suspicious transaction chains in real time and explains which signals drove each alert.',
    expected: ['Process structured transaction streams', 'Detect velocity, device, and sequence anomalies', 'Assign risk scores per transfer', 'Raise actionable investigator alerts', 'Explain contributing factors for every flag', 'Display case history and risk analytics'],
    users: 'Banks, payment processors, compliance analysts, and FinTech startups',
  },
  {
    id: 'PS11', trackId: 'fintech-trust', title: 'Selective-Disclosure Identity Verification Vault', category: 'Software', domain: 'Cryptographic Security, Digital Identity, Privacy Engineering',
    description: 'Routine verification often forces users to upload full government IDs, exposing sensitive numbers when only eligibility needs proving.',
    challenge: 'Build a privacy-preserving verification flow that confirms document authenticity and claims without exposing raw personal files.',
    expected: ['Register and verify signed digital credentials', 'Detect any document tampering immediately', 'Use cryptographic hashes, signatures, or ZK proofs', 'Verify claims such as student status selectively', 'Maintain tamper-evident verification audit trails', 'Contrast verified versus modified records live'],
    users: 'Universities, KYC teams, student portals, and public digital platforms',
  },
  {
    id: 'PS12', trackId: 'fintech-trust', title: 'Tamper-Proof Academic Credential Issuer & Verifier', category: 'Software', domain: 'Cryptography, Digital Trust, Verification',
    description: 'Background checks for degrees and hackathon certificates still rely on manual emails and are exposed to edited PDFs.',
    challenge: 'Develop an issuance and instant verification portal allowing organizations to validate certificates via cryptographic proofs.',
    expected: ['Let verified issuers mint signed certificates', 'Attach unique QR codes and cryptographic hashes', 'Verify authenticity in seconds via QR or ID', 'Catch altered names, dates, or grades cleanly', 'Store immutable issuance and revocation logs', 'Enforce strict issuer authentication controls'],
    users: 'Colleges, hiring teams, exam boards, and student organizations',
  },
  {
    id: 'PS13', trackId: 'open-enterprise', title: 'Campus Labs & Shared Equipment Scheduler', category: 'Software', domain: 'Campus Software, Resource Allocation, Operations',
    description: 'Spreadsheet and paper bookings for seminar halls, GPUs, and lab kits lead to double-bookings and idle expensive gear.',
    challenge: 'Build a campus scheduling platform that displays live availability, prevents clashes, and tracks equipment checkouts.',
    expected: ['Maintain a searchable room and equipment inventory', 'Show real-time availability calendars', 'Support conflict-free booking requests and approvals', 'Log equipment condition and maintenance schedules', 'Visualize utilization patterns across departments', 'Enforce role permissions for students and faculty'],
    users: 'University departments, lab coordinators, clubs, and facility managers',
  },
  {
    id: 'PS14', trackId: 'open-enterprise', title: 'Student Skill-Gap Mapper & Role Coach', category: 'Software', domain: 'AI/ML, EdTech, Career Readiness',
    description: 'Students prepare blindly from generic roadmaps without knowing how their actual GitHub repos and coursework match target engineering roles.',
    challenge: 'Develop a career tool that audits a student profile against target roles, highlights specific skill gaps, and recommends projects.',
    expected: ['Parse resumes, portfolios, and skills cleanly', 'Compare competencies against concrete engineering roles', 'Rank missing technical prerequisites accurately', 'Recommend targeted hands-on projects and practice paths', 'Track verified milestone progress over time', 'Generate role-specific interview prep checklists'],
    users: 'Engineering students, placement cells, faculty mentors, and hiring clubs',
  },
  {
    id: 'PS15', trackId: 'open-enterprise', title: 'Campus Maintenance & Issue Resolution Tracker', category: 'Software', domain: 'Civic Tech, Campus Operations, Workflow Tracking',
    description: 'Hostel, classroom Wi-Fi, electrical, and sanitation complaints sent over informal chats get lost without clear ownership or ETAs.',
    challenge: 'Build an issue-reporting portal that routes photo-backed tickets to the right department and tracks turnaround until verified closure.',
    expected: ['Accept location tags, descriptions, and photos', 'Classify tickets and prioritize urgent faults', 'Route tasks to electrical, IT, or housekeeping teams', 'Show live status updates from open to resolved', 'Require photo/requester confirmation on closure', 'Highlight recurring hotspots across campus buildings'],
    users: 'Students, hostel wardens, maintenance staff, and campus administrators',
  },
];

export const EVALUATION_CRITERIA = [
  { label: 'Problem Understanding', points: 15 },
  { label: 'Solution / Impact', points: 20 },
  { label: 'Working Prototype', points: 25 },
  { label: 'Innovation', points: 15 },
  { label: 'Technical Implementation', points: 15 },
  { label: 'Presentation & Demo', points: 10 },
];
