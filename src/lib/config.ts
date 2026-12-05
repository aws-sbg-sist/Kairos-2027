import type { OrganizerAccount } from '@/types';

export const EVENT_CONFIG = {
  name: 'KAIROS 2027',
  edition: 'Grand Edition',
  tagline: 'Upcoming 48-Hour National Mega Hackathon in Chennai, Tamil Nadu (Jan 22–24, 2027).',
  subtitle: '48 Hours of Non-Stop AWS Cloud & AI Engineering at Sathyabama IST, Chennai — Teams of 3–5 Builders.',
  notificationBar: 'INDIVIDUAL REGISTRATIONS OPENING TONIGHT AT 12:00 AM IST • 48-HOUR AWS CLOUD HACKATHON • SATHYABAMA CHENNAI',
  registrationsOpen: false, // Team/Squad Portal remains locked until Online Round opens
  individualRegistrationForcedOpen:
    process.env.NEXT_PUBLIC_FORCE_INDIVIDUAL_REG_OPEN === 'true' ||
    process.env.KAIROS_FORCE_INDIVIDUAL_REG_OPEN === 'true',
  organizer: {
    name: 'AWS Student Builder Group (AWS SBG)',
    chapter: 'AWS Student Builder Group — SIST Chapter',
    department: 'Department of Computer Science & Engineering, School of Computing',
    institution: 'Sathyabama Institute of Science and Technology',
    location: 'OMR, Chennai, Tamil Nadu, India',
    contactEmail: 'sistawscc@gmail.com',
    leadOrganizer: 'AWS Student Builder Group Directorate, SIST',
    meetupUrl: 'https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/',
    awsBuilderInviteUrl: 'https://builder.aws.com?inviteId=7640a224-17f9-4f2d-92b3-0a03e16ab972',
    assetGeneratorUrl: 'https://aws-version-3--assets-generator.netlify.app/',
    targetDomain: process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL || 'https://www.kairos2027.in',
  },
  venue: {
    name: 'Indoor Stadium (Indoor Auditorium)',
    campus: 'Sathyabama Institute of Science and Technology',
    address: 'Jeppiaar Nagar, Rajiv Gandhi Salai (OMR), Chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    country: 'India',
    mapsUrl: 'https://maps.google.com/?q=Sathyabama+Institute+of+Science+and+Technology+Chennai',
  },
  dates: {
    // Individual Interest Registration opens at Midnight IST (12:00 AM, Dec 5, 2026)
    individualRegistrationOpensAt:
      process.env.NEXT_PUBLIC_REGISTRATION_OPENS_AT ||
      process.env.KAIROS_REGISTRATION_OPENS_AT ||
      '2026-12-05T00:00:00+05:30',
    // Online Round (Abstract, Architecture & Technical Qualifier)
    onlineRoundDeadline: '2027-01-04T18:00:00+05:30',
    qualifierStartDate: '2027-01-02T10:00:00+05:30',
    qualifierEndDate: '2027-01-04T18:00:00+05:30',
    qualifierDisplay: 'December 2026 – January 04, 2027 (Online Round)',
    // Phase 2: Offline 48hr Hackathon
    checkInDate: '2027-01-22T09:30:00+05:30',
    startDate: '2027-01-22T12:15:00+05:30', // 48-Hour Sprint Commences (Clock Start)
    codeFreezeDate: '2027-01-24T12:15:00+05:30', // Hard Code Freeze (Clock Stop - Exactly 48.0 Hours)
    endDate: '2027-01-24T17:00:00+05:30', // Bus Dispersal
    valedictoryDate: '2027-01-24T16:00:00+05:30',
    timezone: 'Asia/Kolkata',
    displayRange: 'January 22–24, 2027 (Offline 48hr Hackathon)',
    durationHours: 48,
  },
  scale: {
    maxTeams: 100,
    teamSize: '3 to 5 Builders',
    estimatedBuilders: '300–500 Contestants',
    onlineApplications: '2,000+ Online Applications',
    onlineSemiFinalists: '250 Online Semi-Finalists (Top 250 Teams)',
    onCampusFinalists: '100 Elite On-Campus Teams',
    organizingCadre: '106 Student Organizers, Leads & Volunteers',
    evaluationCriteria: 'Strict Technical Merit & Working Prototype Evaluation',
    cashPrizePool: 'National Trophies & Honors',
    totalPrizesWithCredits: 'National Championship Trophies, Medals & Citations of Merit',
    mealsProvided: '100% Complimentary Meals, Midnight Sustenance, Swag & Campus Stay',
    travelSupport: 'Chartered Sathyabama Bus Fleet across Chennai Hubs + Campus EV Buggies',
  },
  disclaimer: {
    aws: 'AWS Student Builder Group Sathyabama is an independent student organization supported by the AWS Student Builder Groups program. Amazon Web Services, AWS, and the AWS logo are trademarks of Amazon.com, Inc. or its affiliates.',
    proposals: 'All sponsor packages, speaking slots, and corporate engagements follow official AWS Student Builder Group Leader guidelines and institutional agreements.',
    ip: 'Participants retain 100% ownership of their code, blueprints, and intellectual property. Zero equity or IP claims are made by the organizers, college, or sponsors.',
  },
  hashtags: [
    '#AWSsbgl',
    '#StudentsAtAWS',
    '#StudentsBuildAWS',
    '#AWSStudentBuilderGroupLeader',
    '#StudentsBuildOn',
    '#WomenInStudentBuilderGroups'
  ],
  socialHandles: {
    linkedin: 'AWS Student Builder Group — SIST',
    linkedinUrl: 'https://www.linkedin.com/company/107990279',
    instagram: '@aws_sbg_sist',
    instagramUrl: 'https://www.instagram.com/aws_sbg_sist',
    meetup: 'https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/',
  },
  downloads: {
    pitchTemplatePptx: '/assets/downloads/KAIROS_2027_Pitch_Template.pptx',
  }
};

export const TECHNICAL_TRACKS = [
  {
    id: 'agentic-ai',
    number: '01',
    title: 'Agentic AI & Generative Intelligence',
    shortTitle: 'Agentic AI & GenAI',
    shortDescription: 'Build research agents, natural-language workflow automation, or a multimodal assistant that understands text, images, and audio.',
    longDescription: 'Go beyond single prompt-response interfaces. Construct coordinated autonomous agent squads that interact with external tools, APIs, and real-time data environments to automate end-to-end multi-step reasoning while maintaining verifiable truthfulness and deterministic bounds.',
    themes: [
      'Multi-agent collaborative workflows & task routing',
      'Production-grade hybrid RAG with reranking & provenance',
      'Autonomous self-healing DevOps & CI/CD agents',
      'Multimodal intelligence (vision, spatial audio, and sensory streams)'
    ],
    recommendedStacks: ['Amazon Bedrock', 'AWS Lambda', 'Amazon OpenSearch', 'LangChain / LlamaIndex', 'Claude 3.5 Sonnet', 'FastAPI'],
    iconName: 'Cpu'
  },
  {
    id: 'cloud-native',
    number: '02',
    title: 'Cloud-Native, High-Throughput & Distributed Systems',
    shortTitle: 'Cloud-Native & Distributed',
    shortDescription: 'Tackle cloud resource optimization, distributed real-time event processing, or automated recovery from service failures.',
    longDescription: 'Architect resilient backend systems built to withstand extreme traffic, network partitions, and cascading failures. Focus on serverless durability, low-latency stream processing, distributed transaction orchestration, and observable telemetry.',
    themes: [
      'Ultra-low-latency event architectures (EventBridge, SQS, Kafka)',
      'High-concurrency distributed state management & idempotency',
      'Edge compute orchestration & microVM runtimes (Firecracker)',
      'Full-stack OpenTelemetry observability, SLO tracking & distributed tracing'
    ],
    recommendedStacks: ['Amazon ECS / EKS', 'Amazon DynamoDB', 'Amazon EventBridge', 'AWS Fargate', 'Go / Rust', 'PostgreSQL'],
    iconName: 'Server'
  },
  {
    id: 'edge-iot',
    number: '03',
    title: 'Autonomous Edge IoT & Sustainable Green Energy',
    shortTitle: 'Edge IoT & Clean Energy',
    shortDescription: 'Create energy monitoring, local environmental early warnings, or renewable generation and battery optimization systems.',
    longDescription: 'Solve urgent physical-world challenges through resilient software engineering and IoT telemetry integration. Tackle resource distribution, renewable energy microgrid balancing, environmental monitoring, and intelligent community utilities.',
    themes: [
      'Smart grid balancing & renewable energy demand response',
      'Real-time municipal resource monitoring (water, waste, transit)',
      'Decentralized precision agricultural logistics & soil telemetry',
      'Autonomous edge inference on microcontrollers (ESP32/Raspberry Pi)'
    ],
    recommendedStacks: ['AWS IoT Core', 'AWS Greengrass', 'Amazon Timestream', 'ESP32 / Raspberry Pi', 'MQTT', 'TimescaleDB'],
    iconName: 'Leaf'
  },
  {
    id: 'fintech-trust',
    number: '04',
    title: 'FinTech, Trust & Cryptographic Security',
    shortTitle: 'FinTech & Cryptography',
    shortDescription: 'Explore explainable fraud detection, privacy-preserving document verification, or cryptographically verifiable certificates.',
    longDescription: 'Re-engineer digital financial rails with mathematical integrity. Build high-volume transaction verification, instant anomaly and synthetic identity fraud detection, and automated audit trails while upholding privacy and regulatory compliance.',
    themes: [
      'Sub-millisecond fraud pattern recognition using graph neural networks',
      'Automated double-entry reconciliation & ledger consistency',
      'Privacy-preserving financial KYC through zero-knowledge proofs & DID',
      'Cross-border digital settlement protocols with FX hedging'
    ],
    recommendedStacks: ['AWS KMS', 'Amazon Cognito', 'AWS GuardDuty', 'Amazon Aurora Serverless', 'Python / Polars', 'Redis'],
    iconName: 'ShieldCheck'
  },
  {
    id: 'open-enterprise',
    number: '05',
    title: 'Open Innovation',
    shortTitle: 'Open Innovation',
    shortDescription: 'Tackle open-ended high-impact challenges, civic tech, or breakthrough innovations. More PS dropping on Dec 31st.',
    longDescription: 'Engineer high-impact open solutions, civic technologies, campus innovation, or self-directed architectural breakthroughs. Build scalable software, AI systems, or automated platforms that solve pressing modern challenges.',
    themes: [
      'Open-ended high-impact problem solving & civic innovation',
      'Institutional document automation & intelligent OCR pipelines',
      'Intelligent student lifecycle & university logistics automation',
      'Accessible multilingual civic tech platforms'
    ],
    recommendedStacks: ['Amazon S3', 'Amazon Textract', 'Amazon SageMaker', 'API Gateway', 'Next.js', 'PyTorch'],
    iconName: 'Sparkles'
  }
];

export const PRIZE_POOL_CARDS = [
  {
    position: '1st Place — Overall Grand Champion',
    cashPrize: 'National Grand Champion Trophy',
    perks: [
      'Grand Kairos Acrylic & Brass Champion Trophy',
      'VC Angel Incubation Fast-Track Pitching',
      'Direct Tier-1 Tech Interview Fast-Track',
      'Official Winner Citations & Gold Medals',
      'Signature Streetwear Swag Kit & Winner Certificates'
    ],
    highlight: true,
    badge: 'National Grand Champion'
  },
  {
    position: '2nd Place — First Runner-Up',
    cashPrize: 'First Runner-Up Trophy & Honors',
    perks: [
      '1st Runner-Up Acrylic Trophy',
      'Priority Interview Opportunities with Enterprise Sponsors',
      'Official Citations of Merit & Silver Medals',
      'Streetwear Swag Kit & Runner-Up Certificates'
    ],
    highlight: false,
    badge: 'First Runner-Up'
  },
  {
    position: '3rd Place — Second Runner-Up',
    cashPrize: 'Second Runner-Up Trophy & Honors',
    perks: [
      '2nd Runner-Up Acrylic Trophy',
      'Official Citations of Merit & Bronze Medals',
      'Streetwear Swag Kit & Honors Certificates'
    ],
    highlight: false,
    badge: 'Second Runner-Up'
  }
];

export const JUDGING_CRITERIA = [
  {
    category: 'Technical Architecture, Reliability & Scalability',
    points: 30,
    percentage: '30%',
    description: 'System modularity, cloud architecture selection (Bedrock, ECS, Lambda, Aurora), clean code practices, security considerations, IAM hardening, error resilience, and enterprise scale readiness.'
  },
  {
    category: 'Originality & Quality of Problem-Solving',
    points: 25,
    percentage: '25%',
    description: 'Depth of domain understanding, freshness of perspective, non-trivial engineering insights, and avoidance of shallow prompt wrappers or trivial clone projects.'
  },
  {
    category: 'Working Prototype & User Experience',
    points: 25,
    percentage: '25%',
    description: 'A functional live implementation demonstrated during checkpoints and stage finals; intuitive interface, responsive polish, and verified workflows.'
  },
  {
    category: 'Practical Value & Pitch Defense',
    points: 20,
    percentage: '20%',
    description: 'Viability in real-world deployment, clarity of the 48-hour presentation, technical rigor in answering tough jury questions, and collaborative team defense.'
  }
];

export const DUAL_PHASE_PIPELINE = [
  {
    step: 'Phase 1',
    title: 'Online Round',
    dates: 'Dec 2026 – 04 Jan 2027',
    scale: '2,000+ Applicant Teams',
    description: 'Teams of 3–5 register with their Meetup RSVP and AWS Builder Center profile. Submit project abstract, cloud architecture blueprint, and working GitHub POC for virtual technical evaluation.',
    badge: 'National Online Screening',
    status: 'ACTIVE_NOW'
  },
  {
    step: 'Phase 2',
    title: 'Offline 48hr Hackathon',
    dates: '22 – 24 Jan 2027',
    scale: 'Top 100 Elite National Teams',
    description: 'The Top 100 teams assemble at Sathyabama Indoor Auditorium, Chennai for 48 hours of continuous hacking, 3 evaluation checkpoints, and national podium honors.',
    badge: 'Top 100 Physical Stage',
    status: 'UPCOMING'
  }
];

export const EVENT_SCHEDULE = [
  {
    day: 1,
    dayName: 'Day 1: Friday, January 22, 2027',
    title: 'Kickoff, Architecture & The Starting Bell',
    tag: 'GENESIS & SPRINT',
    events: [
      {
        time: '09:30 AM – 10:45 AM',
        title: 'Grand Red-Carpet Check-In & Builder Kit Distribution',
        desc: 'Report to Campus Foyer at Sathyabama Institute of Science and Technology. Photo ID verification, receive official builder kit (T-shirt, smart NFC badge, stickers), hack bay allocation & high-speed Wi-Fi onboarding.',
        category: 'CHECK-IN'
      },
      {
        time: '10:45 AM – 12:00 PM',
        title: 'Grand Inauguration & Keynote Plenary',
        desc: 'Welcome & institutional address by University Leadership. 20-minute Keynote Address by Title Sponsor Executive (AWS) (11:15 AM). 10-minute Technical Briefing by Co-Powered Partner (11:35 AM). Official release of the 5 Grand Enterprise Innovation Tracks & Rules.',
        category: 'CEREMONY'
      },
      {
        time: '12:00 PM – 12:15 PM',
        title: 'Team Relocation to Hacking Bays',
        desc: 'Move to designated team bay with spike-protected power drops. Connect workstations, peripheral devices, and test cloud environments.',
        category: 'SETUP'
      },
      {
        time: '12:15 PM',
        title: 'CLOCK STARTS: 48-HOUR SPRINT COMMENCES',
        desc: 'Official GitHub repository initialization with Kairos webhook listener. The 48-hour continuous countdown begins.',
        category: 'HACK LIVE',
        highlight: true
      },
      {
        time: '01:00 PM – 02:30 PM',
        title: 'Complimentary Builder Lunch Buffet',
        desc: 'Wholesome hot lunch served at campus dining halls. 24/7 Filter Coffee & Tea bar opens.',
        category: 'MEALS'
      },
      {
        time: '04:00 PM – 06:30 PM',
        title: 'CHECKPOINT 1: Architecture & Cloud Feasibility Gate',
        desc: 'Table-side review with Senior AWS Solutions Architects & Industry Evaluators. Architecture blueprint, cloud service selection, and IAM security check (25 Pts).',
        category: 'EVALUATION',
        highlight: true
      },
      {
        time: '08:30 PM – 10:00 PM',
        title: 'Complimentary Builder Dinner Buffet',
        desc: 'Energizing hot dinner served via segregated dining corridors.',
        category: 'MEALS'
      },
      {
        time: '10:00 PM',
        title: 'Campus Night Lock-In Activated',
        desc: 'Campus perimeter doors secured for total builder safety. 24/7 Campus EV shuttles operating continuous loops across rest facilities and hostels.',
        category: 'SECURITY'
      }
    ]
  },
  {
    day: 2,
    dayName: 'Day 2: Saturday, January 23, 2027',
    title: 'Deep Sprint, Velocity & Cloud Mastery',
    tag: 'CODE VELOCITY',
    events: [
      {
        time: '07:30 AM – 09:00 AM',
        title: 'Breakfast & Refreshments',
        desc: 'Energizing hot breakfast and continuous filter coffee to start Day 2.',
        category: 'MEALS'
      },
      {
        time: '09:30 AM – 11:30 AM',
        title: 'AWS Cloud Architecture Walkabout',
        desc: 'AWS Solutions Architects walk through hacking bays offering optional tips on model latency, database caching, and cloud deployment efficiency.',
        category: 'TECH CLINIC'
      },
      {
        time: '01:00 PM – 02:30 PM',
        title: 'Executive Lunch Buffet',
        desc: 'High-protein lunch buffet served to keep builders fueled.',
        category: 'MEALS'
      },
      {
        time: '02:00 PM – 05:30 PM',
        title: 'CHECKPOINT 2: Code Velocity, API Integration & Authenticity Gate',
        desc: 'Table-side review by Startup CTOs & Staff Engineers. Live testing of running frontend/backend endpoints, database schemas, and external APIs. Automated commit history verification (35 Pts).',
        category: 'EVALUATION',
        highlight: true
      },
      {
        time: '08:30 PM – 10:00 PM',
        title: 'Dinner Buffet & Refreshments',
        desc: 'Nourishing hot dinner buffet.',
        category: 'MEALS'
      },
      {
        time: '10:00 PM',
        title: 'Night Lock-In Enforced',
        desc: 'Night access protocols in place; quiet rest zones available.',
        category: 'SECURITY'
      },
      {
        time: '01:30 AM',
        title: 'Night Fuel Booster',
        desc: 'Midnight hot coffee/tea and energy snack drops across all hacking halls.',
        category: 'ENERGY DROP'
      },
      {
        time: '02:30 AM – 06:30 AM',
        title: 'The Final Sprint ("Kairos Hours")',
        desc: 'Polish UI/UX, containerize builds, run end-to-end integration tests, and finalize pitch decks.',
        category: 'SPRINT',
        highlight: true
      }
    ]
  },
  {
    day: 3,
    dayName: 'Day 3: Sunday, January 24, 2027',
    title: 'Demos, Valedictory & Celebrations',
    tag: 'GRAND FINALE',
    events: [
      {
        time: '08:00 AM – 09:00 AM',
        title: 'Breakfast & Energy Boosters',
        desc: 'Energizing hot South Indian breakfast, fruit bowls, and continuous filter coffee for the home stretch.',
        category: 'MEALS'
      },
      {
        time: '09:00 AM – 12:15 PM',
        title: 'Final Architecture Sprint & Pitch Preparation',
        desc: 'Final 3 hours 15 minutes of uninterrupted hacking, integration tests, demo video recording, and slide deck upload.',
        category: 'HACKING'
      },
      {
        time: '12:15 PM',
        title: 'HARD CODE FREEZE & GITHUB SUBMISSION LOCK',
        desc: 'The 48-Hour Hackathon clock officially expires! Automated GitHub commit freeze via webhook lock. Final repository SHA hash and live demo link recorded. Exactly 48.0 Hours.',
        category: 'DEADLINE',
        highlight: true
      },
      {
        time: '12:15 PM – 01:15 PM',
        title: 'Grand Celebration Luncheon & Bay Setup',
        desc: 'Full celebratory buffet luncheon for all 100 squads, mentors, organizers, and jury members. Table-side prototype display setup.',
        category: 'MEALS'
      },
      {
        time: '01:15 PM – 03:30 PM',
        title: 'CHECKPOINT 3: Grand Finale Live Demonstrations & Top 10 Pitches',
        desc: 'Concurrent stage & bay jury evaluations. 7-minute live presentation: 4 minutes working software demo + 3 minutes architectural defense with VC Partners, Startup CTOs, and AWS Leaders (40 Pts). Real-time Z-score normalization.',
        category: 'EVALUATION',
        highlight: true
      },
      {
        time: '03:30 PM – 04:00 PM',
        title: 'Grand Jury Deliberation & Final Tabulation',
        desc: 'Evaluator committee convenes behind closed doors to finalize track winners, innovation honors, and podium finish.',
        category: 'DELIBERATION'
      },
      {
        time: '04:00 PM – 05:00 PM',
        title: 'Grand Valedictory, Award Ceremony & National Honors',
        desc: 'Addresses by University Leadership & Industry Dignitaries. Presentation of Track Honors, Category Citations, and Grand Champion Trophies.',
        category: 'CEREMONY',
        highlight: true
      },
      {
        time: '05:00 PM',
        title: 'Formal Campus Dispersal via Sathyabama Bus Fleet',
        desc: 'Complimentary return transit buses depart campus for Chennai Central (MAS), Tambaram (TBM), Airport (MAA), and Koyambedu (CMBT).',
        category: 'DEPARTURE'
      }
    ]
  }
];

export const PROPOSED_SPONSOR_TIERS = [
  {
    id: 'title',
    name: 'Title Presenting Partner',
    amount: '₹2,00,000',
    statusBadge: 'Premier Flagship',
    description: 'Prime headline association. Maximum brand prominence across every digital, stage, and physical touchpoint.',
    highlights: [
      'Naming rights: "KAIROS 2027 Presented by [Your Brand]"',
      'Prime 20-minute keynote address at inaugural plenary (11:15 AM)',
      'Exclusive 10x10 ft demo booth in Indoor Auditorium foyer',
      'Prime branding on chest of 106 organizer shirts & all 500 builder lanyards',
      '2 Grand Jury seats for final stage evaluation & awards conferral',
      'Access to opt-in developer database (2,000+ national applicants)',
      '4 Dedicated social media spotlights tagged to @awsdevelopers'
    ],
    recommendedFor: 'Leading Cloud, AI, and Tech Enterprises establishing top-of-mind leadership.'
  },
  {
    id: 'powered_by',
    name: 'Co-Powered By Partner',
    amount: '₹1,00,000',
    statusBadge: 'Platform Partner',
    description: 'Platform-tier brand presence. Demo your tools live on stage and drive direct API/SDK adoption among shortlisted builders.',
    highlights: [
      'Co-branding: "KAIROS 2027 Powered by [Your Brand]"',
      '10-minute technical masterclass on main stage (11:35 AM)',
      'Dedicated 6x6 ft booth in innovation foyer',
      '1 Grand Jury seat for final stage evaluation',
      'Prominent branding on stage backdrop & lanyards',
      'Co-branded technical track or dedicated innovation challenge',
      'Access to opt-in resumes of Top 250 semi-finalist builders'
    ],
    recommendedFor: 'Developer tool, platform, and infrastructure companies targeting rapid builder adoption.'
  },
  {
    id: 'gold',
    name: 'Associate / Gold Partner',
    amount: '₹50,000',
    statusBadge: 'Ecosystem Partner',
    description: 'Strong presence and recruitment access at a highly accessible investment level.',
    highlights: [
      '5-minute address to contestants during briefing',
      'Dedicated company track with customized evaluation criteria',
      'Physical standee placement across venue corridor & entrance',
      '1 Track evaluator slot during Saturday checkpoints',
      'Logo feature on stage backdrop and website sponsor strip',
      'Access to opt-in resumes of Top 100 finalist builders'
    ],
    recommendedFor: 'Growing tech startups, scale-ups, and specialized recruitment partners.'
  },
  {
    id: 'track',
    name: 'Technical Track Partner',
    amount: '₹25,000',
    statusBadge: 'Track Sponsor',
    description: 'Associate your brand directly with one of our five core engineering tracks.',
    highlights: [
      'Official naming sponsor of 1 specific technical track',
      'Direct challenge definition aligned with your API or product',
      'Recognition during inaugural briefing and track awards',
      'Logo on track banners, digital screen cards, and website',
      'Access to opt-in resumes of finalists competing in that track'
    ],
    recommendedFor: 'Domain-focused tools, API providers, and specialized developer communities.'
  },
  {
    id: 'in_kind',
    name: 'In-Kind F&B / Swag Partner',
    amount: 'Energy Drinks / Snacks / Swag',
    statusBadge: 'Fuel Partner',
    description: 'Provide developer software tools, snacks, merchandise, or energy beverages.',
    highlights: [
      'Official Tool, Merchandise, or Refreshment Partner designation',
      'Distribution of developer tools, merchandise, or trial licenses to builders',
      'Logo placement on website partners grid and event digital screens',
      'Collaborative social media welcome post',
      'Product sampling or activation opportunity on-ground'
    ],
    recommendedFor: 'SaaS tools, developer platforms, hardware labs, and beverage/energy brands.'
  }
];

export const SPONSOR_TIERS = PROPOSED_SPONSOR_TIERS;

export const ORGANIZING_ROSTER: OrganizerAccount[] = [];

export const SPONSOR_REFERRAL_TIERS: any[] = [];

export const HIGHER_MANAGEMENT: any = {};

export const AWS_RESOURCE_LIBRARY = [
  {
    id: 'cloud-quest',
    title: 'AWS Cloud Quest: Cloud Practitioner Tournament',
    badge: 'Hands-on Gamified Tournament',
    category: 'Cloud Architecture & Fundamentals',
    description: '12 hands-on assignments with interactive architecture diagrams, quizzes, and live competitive tournament mode. Ideal pre-event training for Online Round participants.',
    features: ['12 Hands-on Cloud Labs', 'Live Interactive Tournament', 'Solutions Architecture Quizzes', 'Earn Digital Badges'],
    source: 'AWS SBG Leader Library / Skill Builder',
    externalUrl: 'https://aws.amazon.com/training/digital/aws-cloud-quest/'
  },
  {
    id: 'career-storytelling',
    title: 'Storytelling for Career Readiness',
    badge: 'Interview & Pitch Masterclass',
    category: 'Career & Pitch Acceleration',
    description: '2-hour interactive module helping students articulate cloud hackathon projects in technical job interviews, portfolio presentations, and VC pitches.',
    features: ['STAR Framework for Cloud Architecture', 'Articulating Tradeoffs to Staff Engineers', 'Downloadable Interview Slide Decks', 'Portfolio Case-Study Templates'],
    source: 'AWS SBG Leader Event Toolkit',
    downloadable: true
  },
  {
    id: 'kiro-game',
    title: 'Build a Game with Kiro',
    badge: 'Turnkey Serverless Prototype',
    category: 'Serverless Prototyping',
    description: 'Turnkey GitHub repository and workshop deck for rapid serverless game prototyping on AWS using Lambda, API Gateway, DynamoDB, and WebSockets.',
    features: ['Serverless WebSocket Architecture', 'Stateful Multiplayer Synchronization', 'Fast Deploy CDK Scripts', 'Frontend Canvas Assets'],
    source: 'AWS SBG Leader Library',
    repoUrl: 'https://github.com/aws-samples'
  },
  {
    id: 'open-source-101',
    title: 'Open Source 101 on AWS',
    badge: 'Core Architectural Patterns',
    category: 'Open Source Engineering',
    description: 'Core architectural patterns for contributing to open-source software, cloud container deployments, license compliance, and CI/CD pipelines.',
    features: ['GitHub Actions to AWS Deployments', 'Container Hardening Best Practices', 'Semantic Versioning & Releases', 'Community RFCs & Governance'],
    source: 'AWS SBG Leader Event Toolkit'
  },
  {
    id: 'bedrock-starter',
    title: 'AWS Bedrock Foundation Model Starter Kits',
    badge: 'Python & TypeScript Starters',
    category: 'Generative AI & Agentic Swarms',
    description: 'Custom starter repositories connecting to Claude 3.5 Sonnet, Amazon Titan, and Llama 3 on AWS Bedrock with hybrid vector embeddings on OpenSearch Serverless.',
    features: ['Claude 3.5 Sonnet Multi-Turn Streaming', 'Amazon OpenSearch Serverless Vector DB', 'LangChain & LlamaIndex Integrations', 'Deterministic Hallucination Guardrails'],
    source: 'AWS SBGL SIST Cloud Engineering Team',
    downloadable: true
  }
];

export const FAQS = [
  {
    q: 'Who can participate and what is the required team size?',
    a: 'KAIROS 2027 is open to all undergraduate and postgraduate engineering and technology students across Tamil Nadu and India. Teams must comprise 3 to 5 builders. Cross-college, cross-department, and cross-year teams are fully permitted.'
  },
  {
    q: 'How does the registration and selection process work?',
    a: 'Interested students submit individual interest registration at kairos2027.in/register, join the official AWS SBG SIST Meetup chapter, and create an AWS Builder ID. Online Round timelines, 3–5 member team formation, and project submissions will follow to shortlist the Top 100 squads for the January 2027 48-hour Chennai hackathon.'
  },
  {
    q: 'What deliverables are required in the Online Round?',
    a: 'Registered squads submit a working GitHub repository with clear commit telemetry, architecture blueprints, and a brief walkthrough demo. Evaluators assess architectural clarity, service boundaries, and prototype functionality to decide qualification for the Offline 48hr Hackathon.'
  },
  {
    q: 'What are the dates and venue for the January 2027 48-hour Chennai hackathon?',
    a: 'The Offline 48-hour mega hackathon runs Friday, January 22 to Sunday, January 24, 2027 (48 continuous non-stop hours) at Sathyabama Institute of Science and Technology Indoor Stadium, OMR, Chennai, Tamil Nadu.'
  },
  {
    q: 'Who owns the intellectual property (IP)?',
    a: 'You own 100% of your code, blueprints, and intellectual property. Zero equity or IP claims are made by the organizers, university, or sponsors.'
  },
  {
    q: 'Do outstation builders get On-Duty (OD) letters, meals & campus travel?',
    a: 'Yes. Seven principal meal services, midnight snacks, and chartered Sathyabama pickup buses from Chennai Central, Tambaram, Airport, and CMBT are arranged for finalists. Use your registered Team Code alongside official confirmation for college OD requests, or email sistawscc@gmail.com for verification.'
  },
  {
    q: 'What is KAIROS 2027 and which upcoming Tamil Nadu hackathon tracks are featured?',
    a: 'KAIROS 2027 is a national 48-hour AWS Cloud mega hackathon in Chennai, Tamil Nadu taking place January 22–24, 2027 across 5 engineering tracks and 15 official problem statements: Agentic AI & Generative Intelligence, Cloud-Native & Distributed Systems, Autonomous Edge IoT & Green Energy, FinTech & Cryptography, and Open Innovation.'
  },
  {
    q: 'Is the KAIROS 2027 48-hour hackathon free to enter?',
    a: 'Yes. Individual interest registration and Phase 1 Online Round technical qualification are 100% free (zero entry fee) for engineering and technology students across India.'
  }
];

export const PRE_HACK_CLINICS = [
  {
    id: 'clinic-01',
    timing: 'Dec 2026 · Virtual Session',
    title: 'Online Round Pitch & Architecture Clinic',
    host: 'AWS SBG SIST Engineering Cadre',
    summary: 'Live walkthrough of the 6-slide pitch template, problem-statement selection across PS01–PS15, and cloud system boundary diagrams.',
    ctaLabel: 'Download PPT Template',
    ctaHref: '/assets/downloads/KAIROS_2027_Pitch_Template.pptx',
    isDownload: true
  },
  {
    id: 'clinic-02',
    timing: 'Dec 2026 – Jan 2027 · Hands-On Lab',
    title: 'Amazon Bedrock, Lambda & Hybrid RAG Lab',
    host: 'AWS SBGL Cloud Leads & Mentors',
    summary: 'Turnkey foundation model starter kits, AWS Cloud Quest tournaments, and serverless prototyping patterns before online evaluation begins.',
    ctaLabel: 'Explore 5 Technical Tracks',
    ctaHref: '/tracks',
    isDownload: false
  },
  {
    id: 'clinic-03',
    timing: 'Jan 01, 2027 · Pre-Qualifier Brief',
    title: 'Online Round GitHub POC & Evaluation Prep',
    host: 'Faculty Coordinators & Evaluation Committee',
    summary: 'Rubric breakdown, repo commit hygiene standards, and pitching tradeoffs clearly ahead of the online evaluation window.',
    ctaLabel: 'Review Rules & Rubric',
    ctaHref: '/rules',
    isDownload: false
  }
];

export const JURY_AND_MENTORS_SHOWCASE = {
  facultyMentors: [],
  chapterMentors: [],
  externalPanelNote: {
    status: 'RELEASING DEC 2026',
    title: 'External Industry Jury & AWS Solutions Architects',
    description: 'Table-side checkpoints and the Z-Score Grand Finale panel bring together visiting AWS Solutions Architects, senior cloud engineers from Chennai tech firms, and VC incubation leads.'
  }
};

export const ECOSYSTEM_LOCKUPS = [
  {
    name: 'Sathyabama IST',
    sub: 'NAAC A++ · Category-1 University (UGC)',
    type: 'Host Institution'
  },
  {
    name: 'AWS Student Builder Group',
    sub: 'SIST Chapter · Cloud Builder Community',
    type: 'Organizing Chapter'
  },
  {
    name: 'School of Computing (CSE)',
    sub: 'NBA · NIRF · ABET Accredited Faculty',
    type: 'Academic Convenor'
  }
];

/**
 * Returns whether the midnight Individual Interest Registration gate is open.
 * Automatically unlocks at 2026-12-05T00:00:00+05:30 (12:00 AM IST).
 */
export function isIndividualRegistrationOpen(nowMs: number = Date.now()): boolean {
  const runtimeEnv = typeof process !== 'undefined' ? process.env : undefined;
  if (runtimeEnv?.['KAIROS_INDIVIDUAL_REG_CLOSED'] === 'true') return false;
  if (
    EVENT_CONFIG.individualRegistrationForcedOpen ||
    runtimeEnv?.['KAIROS_FORCE_INDIVIDUAL_REG_OPEN'] === 'true'
  ) {
    return true;
  }
  const rawOpensAt =
    runtimeEnv?.['KAIROS_REGISTRATION_OPENS_AT'] ||
    EVENT_CONFIG.dates.individualRegistrationOpensAt;
  const opensAtMs = new Date(rawOpensAt).getTime();
  if (isNaN(opensAtMs)) return true;
  return nowMs >= opensAtMs;
}

export function getIndividualRegistrationStatus(nowMs: number = Date.now()) {
  const runtimeEnv = typeof process !== 'undefined' ? process.env : undefined;
  const opensAt =
    runtimeEnv?.['KAIROS_REGISTRATION_OPENS_AT'] ||
    EVENT_CONFIG.dates.individualRegistrationOpensAt;
  const opensAtMs = new Date(opensAt).getTime();
  const isOpen = isIndividualRegistrationOpen(nowMs);
  const remainingMs = isOpen || isNaN(opensAtMs) ? 0 : Math.max(0, opensAtMs - nowMs);
  return {
    isOpen,
    opensAt,
    opensAtMs,
    remainingMs,
    serverNowMs: nowMs,
  };
}


