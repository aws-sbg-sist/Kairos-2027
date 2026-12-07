export const EVENT_CONFIG = {
  name: 'KAIROS 2027',
  edition: 'Grand Edition',
  tagline: '48-Hour AWS Student Hackathon in Chennai, Tamil Nadu (Jan 22–24, 2027).',
  subtitle: '48 Hours of AWS Cloud & AI Engineering at Sathyabama IST, Chennai (Teams of 3-5).',
  notificationBar: 'INDIVIDUAL INTEREST REGISTRATIONS OPEN NOW • 48-HOUR AWS CLOUD HACKATHON • SATHYABAMA CHENNAI',
  registrationsOpen: false, // Team Portal remains locked until Online Round opens
  individualRegistrationForcedOpen:
    process.env.NEXT_PUBLIC_FORCE_INDIVIDUAL_REG_OPEN === 'true' ||
    process.env.KAIROS_FORCE_INDIVIDUAL_REG_OPEN === 'true',
  organizer: {
    name: 'AWS Student Builder Group (AWS SBG)',
    chapter: 'AWS Student Builder Group, SIST Chapter',
    department: 'Department of Computer Science & Engineering, School of Computing',
    institution: 'Sathyabama Institute of Science and Technology',
    location: 'OMR, Chennai, Tamil Nadu, India',
    contactEmail: 'sistawscc@gmail.com',
    leadOrganizer: 'AWS Student Builder Group, SIST Chapter',
    meetupUrl: 'https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/',
    awsBuilderInviteUrl: 'https://builder.aws.com?inviteId=7640a224-17f9-4f2d-92b3-0a03e16ab972',
    assetGeneratorUrl: 'https://aws-version-3--assets-generator.netlify.app/',
    targetDomain: process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL || 'https://www.kairos2027.in',
  },
  venue: {
    name: 'Sathyabama Indoor Stadium',
    campus: 'Sathyabama Institute of Science and Technology',
    address: 'Jeppiaar Nagar, Rajiv Gandhi Salai (OMR), Chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    country: 'India',
    mapsUrl: 'https://www.google.com/maps/place/Sathyabama+University+Indoor+Stadium/@12.8711842,80.2206614,17z/data=!3m1!4b1!4m6!3m5!1s0x3a525bb5170ab319:0xb1bcf4856f487b01!8m2!3d12.8711842!4d80.2206614!16s%2Fg%2F11t7zhg2zt',
  },
  dates: {
    // Individual Interest Registration opens at Midnight IST (12:00 AM, Dec 5, 2026)
    individualRegistrationOpensAt:
      process.env.NEXT_PUBLIC_REGISTRATION_OPENS_AT ||
      process.env.KAIROS_REGISTRATION_OPENS_AT ||
      '2026-12-05T00:00:00+05:30',
    // Online Round (Abstract, Architecture & Technical Qualifier)
    onlineRoundDeadline: '2027-01-04T18:00:00+05:30',
    qualifierStartDate: '2026-12-05T00:00:00+05:30',
    qualifierEndDate: '2027-01-04T18:00:00+05:30',
    qualifierDisplay: 'December 2026 – January 04, 2027 (Online Round)',
    // Phase 2: Offline 48hr Hackathon
    checkInDate: '2027-01-22T09:30:00+05:30',
    startDate: '2027-01-22T12:15:00+05:30', // 48-Hour Sprint Commences (Clock Start)
    codeFreezeDate: '2027-01-24T12:15:00+05:30', // Hard Code Freeze (48 Hours)
    endDate: '2027-01-24T17:00:00+05:30', // Bus Dispersal
    valedictoryDate: '2027-01-24T16:00:00+05:30',
    timezone: 'Asia/Kolkata',
    displayRange: 'January 22–24, 2027 (Offline 48hr Hackathon)',
    durationHours: 48,
  },
  scale: {
    maxTeams: 75,
    teamSize: '3 to 5 Builders',
    estimatedBuilders: '225–375 Finalists',
    onlineApplications: '2,000+ Expected Applicants',
    onlineSemiFinalists: '250 Semi-Finalist Teams',
    onCampusFinalists: 'Top 75 On-Campus Finalist Teams',
    organizingCadre: 'Student Organizers & Volunteers',
    evaluationCriteria: 'Working Code, Cloud Architecture & Technical Defense',
    cashPrizePool: 'Championship Trophies & Honors',
    totalPrizesWithCredits: 'Championship Trophies, Medals & Citations of Merit',
    mealsProvided: '7 Meals, Midnight Coffee & Snacks, Swag & Rest Areas',
    travelSupport: 'Chartered Chennai Shuttle Buses & Campus EV Shuttles',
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
    linkedin: 'AWS Student Builder Group, SIST',
    linkedinUrl: 'https://www.linkedin.com/company/107990279',
    instagram: '@aws_sbg_sist',
    instagramUrl: 'https://www.instagram.com/aws_sbg_sist',
    meetup: 'https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/',
  },
  downloads: {
    pitchTemplatePptx: '/assets/downloads/KAIROS_2027_Pitch_Template.pptx',
    sponsorshipProspectusPdf: '/api/prospectus',
    sponsorshipProspectusStatic: '/assets/downloads/KAIROS_2027_Sponsorship_Prospectus.pdf',
  }
};

export const TECHNICAL_TRACKS = [
  {
    id: 'agentic-ai',
    number: '01',
    title: 'Agentic AI & Generative Intelligence',
    shortTitle: 'Agentic AI & GenAI',
    shortDescription: 'Build research agents, natural-language workflow automation, or a multimodal assistant that understands text, images, and audio.',
    longDescription: 'Go beyond single prompt-response interfaces. Build coordinated multi-agent systems that interact with external tools, APIs, and live data environments to automate end-to-end workflows while maintaining reliable grounding and clear operational limits.',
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
    longDescription: 'Build resilient backend systems that withstand high traffic, network partitions, and cascading failures. Focus on serverless durability, low-latency stream processing, distributed transactions, and system observability.',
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
    longDescription: 'Solve practical infrastructure and civic challenges through reliable software and IoT integration. Tackle resource distribution, renewable microgrid balancing, environmental monitoring, and community utilities.',
    themes: [
      'Smart grid balancing & renewable energy demand response',
      'Real-time municipal resource monitoring (water, waste, transit)',
      'Precision agricultural logistics and soil sensor monitoring',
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
    longDescription: 'Build reliable payment verification, explainable anomaly detection, and tamper-evident audit trails with strict data privacy.',
    themes: [
      'Explainable fraud pattern recognition using graph and behavioral analysis',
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
    shortDescription: 'Tackle civic tech, campus tools, and open software challenges. More PS release on Dec 31.',
    longDescription: 'Build practical civic software, campus tools, and open solutions that streamline everyday student, administrative, or community workflows.',
    themes: [
      'Open-ended high-impact problem solving & civic innovation',
      'Institutional document automation & intelligent OCR pipelines',
      'Intelligent student lifecycle & university logistics automation',
      'Accessible multilingual civic tech platforms'
    ],
    recommendedStacks: ['Amazon S3', 'Amazon Textract', 'Amazon SageMaker', 'API Gateway', 'Next.js', 'PyTorch'],
    iconName: 'Layers'
  }
];

export const PRIZE_POOL_CARDS = [
  {
    position: '1st Place: Overall Champion',
    cashPrize: 'Overall Champion Trophy',
    perks: [
      'KAIROS Acrylic & Brass Champion Trophy',
      'VC / Angel Incubation Fast-Track Pitching',
      'Direct Tech Interview Fast-Track',
      'Winner Citations & Gold Medals',
      'Swag Kit & Winner Certificates'
    ],
    highlight: true,
    badge: 'Grand Champion'
  },
  {
    position: '2nd Place: First Runner-Up',
    cashPrize: 'First Runner-Up Trophy & Honors',
    perks: [
      '1st Runner-Up Acrylic Trophy',
      'Priority Sponsor Interview Opportunities',
      'Citations of Merit & Silver Medals',
      'Swag Kit & Runner-Up Certificates'
    ],
    highlight: false,
    badge: 'First Runner-Up'
  },
  {
    position: '3rd Place: Second Runner-Up',
    cashPrize: 'Second Runner-Up Trophy & Honors',
    perks: [
      '2nd Runner-Up Acrylic Trophy',
      'Citations of Merit & Bronze Medals',
      'Swag Kit & Honors Certificates'
    ],
    highlight: false,
    badge: 'Second Runner-Up'
  }
];

export const JUDGING_CRITERIA = [
  {
    category: 'Working Prototype',
    points: 25,
    percentage: '25%',
    description: 'A live working build demonstrated during checkpoints and stage finals, with reliable core workflows.'
  },
  {
    category: 'Solution / Impact',
    points: 20,
    percentage: '20%',
    description: 'Practical usefulness for target users, measurable improvement over existing workflows, and clear deployment path.'
  },
  {
    category: 'Problem Understanding',
    points: 15,
    percentage: '15%',
    description: 'Clear framing of the real bottleneck, edge cases, and constraints of the chosen problem statement.'
  },
  {
    category: 'Innovation',
    points: 15,
    percentage: '15%',
    description: 'Original engineering ideas and sound technical judgment rather than thin prompt wrappers or boilerplate clones.'
  },
  {
    category: 'Technical Implementation',
    points: 15,
    percentage: '15%',
    description: 'Clean architecture on AWS services (Bedrock, ECS, Lambda, DynamoDB), code quality, error handling, and security basics.'
  },
  {
    category: 'Presentation & Demo',
    points: 10,
    percentage: '10%',
    description: 'Clear walkthrough of architecture, live feature demo, and honest answers during jury Q&A.'
  }
];

export const DUAL_PHASE_PIPELINE = [
  {
    step: 'Phase 1',
    title: 'Online Round',
    dates: 'Interest Live · Opens Soon',
    scale: '2,000+ Expected Applicants',
    description: 'Individual interest registration is live now on /register. Next, teams of 3–5 submit their abstract, cloud architecture diagram, and working GitHub prototype for screening.',
    badge: 'Online Screening',
    status: 'ACTIVE_NOW'
  },
  {
    step: 'Phase 2',
    title: 'Offline 48hr Hackathon',
    dates: '22 – 24 Jan 2027',
    scale: 'Top 75 Finalist Teams',
    description: 'Top 75 finalist teams gather at Sathyabama Indoor Stadium, Chennai for 48 hours of continuous hacking, three review checkpoints, and stage demos.',
    badge: 'Top 75 On-Campus',
    status: 'UPCOMING'
  }
];

export const EVENT_SCHEDULE = [
  {
    day: 1,
    dayName: 'Day 1: Friday, January 22, 2027',
    title: 'Check-In, Kickoff & Opening Build',
    tag: 'DAY 01',
    events: [
      {
        time: '09:30 AM – 10:45 AM',
        title: 'Check-In & Builder Kit Distribution',
        desc: 'Report to Sathyabama Indoor Stadium. Photo ID verification, NFC badge & T-shirt pickup, table assignment, and Wi-Fi setup.',
        category: 'CHECK-IN'
      },
      {
        time: '10:45 AM – 12:00 PM',
        title: 'Opening Ceremony & Keynotes',
        desc: 'Welcome address, 20-minute Title Partner Keynote (11:15 AM), 10-minute Co-Powered briefing (11:35 AM), and track rules overview.',
        category: 'CEREMONY'
      },
      {
        time: '12:00 PM – 12:15 PM',
        title: 'Move to Hacking Bays',
        desc: 'Set up laptops, surge protectors, hardware kits, and cloud environments at assigned team tables.',
        category: 'SETUP'
      },
      {
        time: '12:15 PM',
        title: 'CLOCK STARTS: 48-HOUR HACKATHON BEGINS',
        desc: 'Initialize your GitHub repository with the KAIROS webhook. The 48-hour coding clock starts.',
        category: 'HACK LIVE',
        highlight: true
      },
      {
        time: '01:00 PM – 02:30 PM',
        title: 'Lunch Buffet',
        desc: 'Hot lunch served at campus dining halls. Filter coffee and tea counter opens.',
        category: 'MEALS'
      },
      {
        time: '04:00 PM – 06:30 PM',
        title: 'CHECKPOINT 1: Architecture & Cloud Review',
        desc: 'Table-side review with AWS Solutions Architects and engineers checking architecture diagrams, cloud stack choices, and scope.',
        category: 'EVALUATION',
        highlight: true
      },
      {
        time: '08:30 PM – 10:00 PM',
        title: 'Dinner Buffet',
        desc: 'Hot dinner buffet served at campus dining halls.',
        category: 'MEALS'
      },
      {
        time: '10:00 PM',
        title: 'Campus Overnight Protocol',
        desc: 'Campus gates and hall perimeter secured for overnight participant safety. Campus EV shuttles run to rest areas.',
        category: 'SECURITY'
      }
    ]
  },
  {
    day: 2,
    dayName: 'Day 2: Saturday, January 23, 2027',
    title: 'Core Build, API Integration & Midnight Sprint',
    tag: 'DAY 02',
    events: [
      {
        time: '07:30 AM – 09:00 AM',
        title: 'Breakfast & Coffee',
        desc: 'Hot breakfast and fresh coffee/tea.',
        category: 'MEALS'
      },
      {
        time: '09:30 AM – 11:30 AM',
        title: 'AWS Architecture Q&A Floor Walk',
        desc: 'Visiting engineers walk the floor to answer questions on deployment, latency, and database design.',
        category: 'FLOOR Q&A'
      },
      {
        time: '01:00 PM – 02:30 PM',
        title: 'Lunch Buffet',
        desc: 'Hot lunch buffet at campus dining halls.',
        category: 'MEALS'
      },
      {
        time: '02:00 PM – 05:30 PM',
        title: 'CHECKPOINT 2: Code Progress & API Check',
        desc: 'Table-side inspection of working endpoints, database schemas, external APIs, and Git commit history.',
        category: 'EVALUATION',
        highlight: true
      },
      {
        time: '08:30 PM – 10:00 PM',
        title: 'Dinner Buffet',
        desc: 'Hot dinner buffet.',
        category: 'MEALS'
      },
      {
        time: '10:00 PM',
        title: 'Overnight Perimeter Secured',
        desc: 'Overnight entry checks stay active; shared rest spaces remain open next to the stadium floor.',
        category: 'SECURITY'
      },
      {
        time: '01:30 AM',
        title: 'Midnight Coffee & Snacks',
        desc: 'Hot coffee, tea, and snacks served across the hackathon hall.',
        category: 'REFRESHMENTS'
      },
      {
        time: '02:30 AM – 06:30 AM',
        title: 'Final Stretch Building',
        desc: 'Polish UI, run end-to-end tests, and prepare pitch slides.',
        category: 'SPRINT',
        highlight: true
      }
    ]
  },
  {
    day: 3,
    dayName: 'Day 3: Sunday, January 24, 2027',
    title: 'Code Freeze, Stage Demos & Awards',
    tag: 'FINALS',
    events: [
      {
        time: '08:00 AM – 09:00 AM',
        title: 'Breakfast',
        desc: 'South Indian breakfast, fruit, and coffee/tea.',
        category: 'MEALS'
      },
      {
        time: '09:00 AM – 12:15 PM',
        title: 'Final Testing & Pitch Prep',
        desc: 'Final 3 hours 15 minutes for bug fixes, demo checks, and slide upload.',
        category: 'HACKING'
      },
      {
        time: '12:15 PM',
        title: 'HARD CODE FREEZE & GITHUB LOCK',
        desc: 'The 48-hour hackathon clock ends. GitHub webhooks lock final commit SHAs.',
        category: 'DEADLINE',
        highlight: true
      },
      {
        time: '12:15 PM – 01:15 PM',
        title: 'Closing Lunch & Demo Setup',
        desc: 'Lunch for all 75 teams, judges, and volunteers before final demos.',
        category: 'MEALS'
      },
      {
        time: '01:15 PM – 03:30 PM',
        title: 'CHECKPOINT 3: Stage Demos & Top 10 Pitches',
        desc: 'Live jury evaluation: 4-minute software demo plus 3 minutes of jury Q&A with Z-score normalization across panels.',
        category: 'EVALUATION',
        highlight: true
      },
      {
        time: '03:30 PM – 04:00 PM',
        title: 'Jury Deliberation & Final Tabulation',
        desc: 'Jury finalizes podium and track awards under 200-point Z-score normalization.',
        category: 'DELIBERATION'
      },
      {
        time: '04:00 PM – 05:00 PM',
        title: 'Closing Ceremony & Awards',
        desc: 'University leadership remarks and presentation of track citations and champion trophies.',
        category: 'CEREMONY',
        highlight: true
      },
      {
        time: '05:00 PM',
        title: 'Return Shuttle Buses Depart',
        desc: 'Chartered buses depart for Chennai Central (MAS), Tambaram (TBM), Chennai Airport (MAA), and Koyambedu (CMBT).',
        category: 'DEPARTURE'
      }
    ]
  }
];

export const PROPOSED_SPONSOR_TIERS = [
  {
    id: 'title',
    name: 'Title Presenting Partner',
    amount: '₹50,000',
    statusBadge: 'Title Tier',
    description: 'Lead event co-branding across digital pages, stage backdrop, kit items, and opening keynote.',
    highlights: [
      'Naming rights: "KAIROS 2027 Presented by [Your Brand]"',
      '20-minute opening keynote on Jan 22 (11:15 AM)',
      '10x10 ft demo booth in Sathyabama Indoor Stadium foyer',
      'Logo on organizer shirts and finalist lanyards',
      '2 Grand Jury seats for final stage evaluation and awards',
      'Opt-in developer resume access from shortlisted applicants',
      '4 social spotlights from club channels'
    ],
    recommendedFor: 'Cloud, AI, and engineering organizations hiring or engaging college developers.'
  },
  {
    id: 'powered_by',
    name: 'Co-Powered By Partner',
    amount: '₹25,000',
    statusBadge: 'Platform Partner',
    description: 'Co-branding with a technical demo slot on stage to drive hands-on API or SDK adoption.',
    highlights: [
      'Co-branding: "KAIROS 2027 Powered by [Your Brand]"',
      '10-minute technical session on stage (11:35 AM)',
      '6x6 ft demo booth in the venue foyer',
      '1 Grand Jury seat for final evaluation',
      'Branding on stage backdrop and lanyards',
      'Custom track or API challenge bounty option',
      'Opt-in resumes from Top 250 semi-finalist teams'
    ],
    recommendedFor: 'Developer tools, database, and infrastructure companies driving API adoption.'
  },
  {
    id: 'gold',
    name: 'Associate / Gold Partner',
    amount: '₹10,000',
    statusBadge: 'Gold Partner',
    description: 'Campus visibility, evaluation participation, and direct finalist resume access.',
    highlights: [
      '5-minute briefing slot for participating teams',
      'Custom challenge prompt within a track',
      'Standee placement at venue entrance and corridors',
      '1 evaluator slot during Saturday Checkpoint 2',
      'Logo on stage backdrop and website sponsors page',
      'Opt-in resumes from Top 75 finalist teams'
    ],
    recommendedFor: 'Growing startups, SaaS teams, and engineering hiring groups.'
  },
  {
    id: 'track',
    name: 'Technical Track Partner',
    amount: '₹5,000',
    statusBadge: 'Track Sponsor',
    description: 'Sponsor one of the five KAIROS 2027 engineering tracks.',
    highlights: [
      'Track naming sponsor for 1 of 5 technical tracks',
      'Align problem statements with your SDK or API',
      'Recognition during opening ceremony and track awards',
      'Logo on track banners and website track pages',
      'Opt-in finalist resumes within your sponsored track'
    ],
    recommendedFor: 'Domain API providers, SaaS tools, and developer communities.'
  },
  {
    id: 'in_kind',
    name: 'In-Kind F&B / Swag Partner',
    amount: 'Energy Drinks / Snacks / Swag',
    statusBadge: 'In-Kind Partner',
    description: 'Supply snacks, beverages, trial licenses, or builder merchandise on campus.',
    highlights: [
      'Designated Software Tool, Swag, or Refreshment Partner',
      'Direct distribution of snacks, merch, or developer credits',
      'Logo placement on website and venue screens',
      'Joint social welcome post',
      'Product sampling booth on campus'
    ],
    recommendedFor: 'Developer software vendors, snack/beverage brands, and merch partners.'
  }
];

export const SPONSOR_TIERS = PROPOSED_SPONSOR_TIERS;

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
    features: ['Claude 3.5 Sonnet Multi-Turn Streaming', 'Amazon OpenSearch Serverless Vector DB', 'LangChain & LlamaIndex Integrations', 'Prompt Injection & Safety Checks'],
    source: 'AWS SBGL SIST Cloud Engineering Team',
    downloadable: true
  }
];

export const FAQS = [
  {
    q: 'Who can participate and what is the required team size?',
    a: 'KAIROS 2027 is open to all undergraduate and postgraduate engineering and technology students across Tamil Nadu and India. Teams must have 3 to 5 members. Cross-college, cross-department, and cross-year teams are welcome.'
  },
  {
    q: 'How does the registration and selection process work?',
    a: 'Interested students submit individual interest registration at kairos2027.in/register, join the official AWS SBG SIST Meetup chapter, and create an AWS Builder ID. Online Round timelines, 3–5 member team formation, and project submissions follow to shortlist the Top 75 teams for the January 2027 48-hour Chennai hackathon.'
  },
  {
    q: 'What deliverables are required in the Online Round?',
    a: 'Registered teams submit a working GitHub repository with clear commit history, cloud architecture diagrams, and a brief demo walkthrough. Evaluators review system clarity, architecture choices, and working prototypes to select the Top 75 finalists.'
  },
  {
    q: 'What are the dates and venue for the January 2027 48-hour Chennai hackathon?',
    a: 'The Offline 48-hour hackathon runs Friday, January 22 to Sunday, January 24, 2027 (48 continuous hours) at Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, OMR, Chennai, Tamil Nadu.'
  },
  {
    q: 'Who owns the intellectual property (IP)?',
    a: 'You own 100% of your code, blueprints, and intellectual property. Zero equity or IP claims are made by the organizers, university, or sponsors.'
  },
  {
    q: 'Do outstation students get On-Duty (OD) letters, meals & campus travel?',
    a: 'Yes. Seven buffet meal services, midnight snacks, and chartered Sathyabama pickup buses from Chennai Central, Tambaram, Airport, and CMBT are arranged for finalists. Email sistawscc@gmail.com for OD verification.'
  },
  {
    q: 'What is KAIROS 2027 and which hackathon tracks are featured?',
    a: 'KAIROS 2027 is a 48-hour AWS Cloud hackathon in Chennai, Tamil Nadu running January 22–24, 2027 across 5 engineering tracks and 15 problem statements: Agentic AI & GenAI, Cloud-Native & Distributed Systems, Edge IoT & Clean Energy, FinTech & Cryptography, and Open Innovation.'
  },
  {
    q: 'Is KAIROS 2027 free to enter?',
    a: 'Yes. Individual interest registration and Phase 1 Online Round entry are 100% free (zero entry fee) for engineering and technology students across India.'
  }
];

export const JURY_AND_MENTORS_SHOWCASE = {
  facultyMentors: [],
  chapterMentors: [],
  externalPanelNote: {
    status: 'CAMPUS SESSIONS',
    title: 'External Industry Jury & AWS Solutions Architects',
    description: 'Table-side checkpoints and final stage demos bring together visiting AWS Solutions Architects, senior cloud engineers, and venture partners.'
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


