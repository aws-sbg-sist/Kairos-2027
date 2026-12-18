export const KONFHUB_REGISTRATION_URL = 'https://konfhub.com/kairos-2027';

export const EVENT_CONFIG = {
  name: 'KAIROS 2027',
  edition: 'Grand Edition',
  tagline: '48-Hour AWS Student Hackathon in Chennai, Tamil Nadu (Jan 22–24, 2027).',
  subtitle: '48 Hours of AWS Cloud & AI Engineering at Sathyabama IST, Chennai (Teams of 3-5).',
  notificationBar: 'OFFICIAL REGISTRATIONS OPEN EXCLUSIVELY ON KONFHUB (KONFHUB.COM/KAIROS-2027) • 48-HOUR AWS CLOUD HACKATHON • SATHYABAMA CHENNAI',
  registrationsOpen: true, // Managed via Official Registration Partner KonfHub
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
    konfhubUrl: KONFHUB_REGISTRATION_URL,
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
    endDate: '2027-01-24T17:00:00+05:30', // Valedictory & Dispersal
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
    totalPrizePool: '₹14 Lakhs Total Prize Pool',
    totalPrizesWithCredits: '₹14 Lakhs (₹14,00,000) Total Prize Pool',
    mealsProvided: '7 Meals, Midnight Coffee & Snacks, Swag & Rest Areas',
    travelSupport: 'Participants reach the college by their own means of transport',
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
    id: 'open-innovation',
    number: '01',
    title: 'Open Innovation — Software & Hardware',
    shortTitle: 'Open Innovation',
    shortDescription:
      'One unified problem statement welcoming any and all unique, original Software, Hardware, or Hybrid ideas solving real-world problems.',
    longDescription:
      'Build any Software, Hardware, or Hybrid (Hardware + Software) solution to a real-world problem — from Agentic AI, Cloud-Native Systems, FinTech, and Cyber Defense to Robotics, Edge IoT, Clean Energy, HealthTech, and Civic Tools. The more unique, original, and impactful the idea, the better. AWS Cloud integration is strongly encouraged, though not strictly mandatory.',
    themes: [
      'Pure Software & AI Systems (Agents, Cloud, FinTech, Security, SaaS, Web/Mobile)',
      'Hardware & Hybrid Builds (Robotics, ESP32/Raspberry Pi, Edge IoT, Clean Energy + Cloud UI)',
      'Zero topic limits — express any unique, original real-world technical solution',
      'AWS integration strongly encouraged for architectural depth (Bedrock, Lambda, ECS, IoT Core)'
    ],
    recommendedStacks: [
      'Amazon Bedrock',
      'AWS Lambda / ECS',
      'AWS IoT Core',
      'DynamoDB / PostgreSQL',
      'ESP32 / Raspberry Pi',
      'Next.js / FastAPI'
    ],
    iconName: 'Layers'
  }
];

export const PRIZE_POOL_CARDS = [
  {
    position: 'KAIROS 2027 Total Prize Pool',
    cashPrize: '₹14,00,000 (₹14 Lakhs)',
    perks: [
      '₹14,00,000 (₹14 Lakhs) Total Prize Pool for KAIROS 2027 Open Innovation (Software & Hardware)'
    ],
    highlight: true,
    badge: '₹14 Lakhs Total Prize Pool'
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
    description: 'Clear framing of the real bottleneck, target users, edge cases, and constraints of your problem.'
  },
  {
    category: 'Innovation',
    points: 15,
    percentage: '15%',
    description: 'Original, unique engineering ideas and sound technical judgment rather than thin prompt wrappers or boilerplate clones.'
  },
  {
    category: 'Technical Implementation',
    points: 15,
    percentage: '15%',
    description: 'Clean Software or Hardware + Software architecture (AWS services like Bedrock, ECS, Lambda, DynamoDB, or IoT Core strongly encouraged), code quality, error handling, and security basics.'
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
    dates: 'Register via KonfHub · Cutoff Jan 4',
    scale: '2,000+ Expected Applicants',
    description: 'Register exclusively through KonfHub (konfhub.com/kairos-2027) for teams of 3–5 builders to enter the Online Round qualifier screening.',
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
        title: 'Lunch',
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
        title: 'Dinner',
        desc: 'Hot dinner served at campus dining halls.',
        category: 'MEALS'
      },
      {
        time: '10:00 PM',
        title: 'Campus Overnight Protocol',
        desc: 'Campus gates and hall perimeter secured for overnight participant safety. Shared rest spaces remain open next to the arena.',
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
        title: 'Lunch',
        desc: 'Hot lunch served at campus dining halls.',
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
        title: 'Dinner',
        desc: 'Hot dinner served at campus dining halls.',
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
        desc: 'Jury finalizes Open Innovation results under 200-point Z-score normalization.',
        category: 'DELIBERATION'
      },
      {
        time: '04:00 PM – 05:00 PM',
        title: 'Closing Ceremony & Awards',
        desc: 'Closing ceremony and ₹14 Lakhs total prize pool awards presentation at Sathyabama Indoor Stadium.',
        category: 'CEREMONY',
        highlight: true
      },
      {
        time: '05:00 PM',
        title: 'Closing Ceremony Concludes & Dispersal',
        desc: 'Event wraps up cleanly at Sathyabama Indoor Stadium; participants depart via their own travel arrangements.',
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
      'Custom domain or API challenge bounty option',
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
      'Custom challenge bounty inside Open Innovation',
      'Standee placement at venue entrance and corridors',
      '1 evaluator slot during Saturday Checkpoint 2',
      'Logo on stage backdrop and website sponsors page',
      'Opt-in resumes from Top 75 finalist teams'
    ],
    recommendedFor: 'Growing startups, SaaS teams, and engineering hiring groups.'
  },
  {
    id: 'track',
    name: 'Innovation Category Partner',
    amount: '₹5,000',
    statusBadge: 'Category Sponsor',
    description: 'Sponsor a specialized Software or Hardware bounty inside KAIROS 2027 Open Innovation.',
    highlights: [
      'Sponsored Software or Hardware bounty category inside Open Innovation',
      'Align a special prize prompt with your SDK, cloud, or hardware kit',
      'Recognition during opening ceremony and category awards',
      'Logo on event banners and website challenge & sponsors pages',
      'Opt-in finalist resumes aligned with your sponsored category'
    ],
    recommendedFor: 'Domain API providers, hardware dev-kit brands, and developer communities.'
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

export interface SponsorRewardTier {
  id: string;
  category: string;
  tier: string;
  duration: string;
  value: string;
  credits: string;
  highlight?: boolean;
}

export interface ConfirmedSponsor {
  id: string;
  name: string;
  role: string;
  badge: string;
  headline: string;
  summary: string;
  websiteUrl: string;
  brandGuidelinesUrl: string;
  assets: {
    logoWhiteSvg: string;
    logoWhitePng: string;
    logoBlackSvg: string;
    logoBlackPng: string;
    symbolSvg: string;
    symbolPng: string;
  };
  rewards: SponsorRewardTier[];
  totalValueNote: string;
}

export const ELEVENLABS_SPONSOR: ConfirmedSponsor = {
  id: 'elevenlabs',
  name: 'ElevenLabs',
  role: 'Official Sponsor · AI Voice & Audio Platform',
  badge: 'Confirmed Sponsor',
  headline: 'Rewards Worth $22 to $897 per Person',
  summary:
    'ElevenLabs is supporting KAIROS 2027 participants with free Creator Tier subscription access for all builders, plus extended Pro Tier and Scale Tier awards for overall winners and the Best Project Built with ElevenLabs.',
  websiteUrl: 'https://elevenlabs.io',
  brandGuidelinesUrl: 'https://elevenlabs.io/brand',
  assets: {
    logoWhiteSvg: '/assets/sponsors/elevenlabs-logo-white.svg',
    logoWhitePng: '/assets/sponsors/elevenlabs-logo-white.png',
    logoBlackSvg: '/assets/sponsors/elevenlabs-logo-black.svg',
    logoBlackPng: '/assets/sponsors/elevenlabs-logo-black.png',
    symbolSvg: '/assets/sponsors/elevenlabs-symbol.svg',
    symbolPng: '/assets/sponsors/elevenlabs-symbol.png',
  },
  rewards: [
    {
      id: 'creator',
      category: 'All Participants',
      tier: 'Creator Tier',
      duration: '1 month free',
      value: '$22 per participant',
      credits: '131k credits',
      highlight: false,
    },
    {
      id: 'pro',
      category: 'Overall Winning Team',
      tier: 'Pro Tier',
      duration: '3 months',
      value: '$297 per team member',
      credits: '600k credits / month',
      highlight: false,
    },
    {
      id: 'scale',
      category: 'Best Project Built with ElevenLabs',
      tier: 'Scale Tier',
      duration: '3 months',
      value: '$897 per team member',
      credits: '1.8M credits / month',
      highlight: true,
    },
  ],
  totalValueNote:
    'Total sponsorship value scales with participant and winning team count: $22 per participant, plus $297 per overall winner and $897 per best-project winner.',
};

export const CONFIRMED_SPONSORS: ConfirmedSponsor[] = [ELEVENLABS_SPONSOR];

export interface RegistrationPartner {
  id: string;
  name: string;
  role: string;
  badge: string;
  headline: string;
  summary: string;
  websiteUrl: string;
  registrationUrl: string;
  assets: {
    logoWhiteSvg: string;
    logoBrandSvg: string;
    logoBluePng: string;
    poweredByBluePng: string;
  };
  highlights: Array<{
    id: string;
    label: string;
    title: string;
    description: string;
  }>;
}

export const KONFHUB_PARTNER: RegistrationPartner = {
  id: 'konfhub',
  name: 'KonfHub',
  role: 'Official Registration Partner',
  badge: 'Registration Partner',
  headline: 'Exclusive Registration Portal for KAIROS 2027',
  summary:
    'KonfHub is partnering with KAIROS 2027 as our Official Registration Partner. All event registrations run exclusively through the official KonfHub portal at konfhub.com/kairos-2027.',
  websiteUrl: 'https://konfhub.com/',
  registrationUrl: KONFHUB_REGISTRATION_URL,
  assets: {
    logoWhiteSvg: '/assets/partners/konfhub-logo-white.svg',
    logoBrandSvg: '/assets/partners/konfhub-logo-brand.svg',
    logoBluePng: '/assets/partners/konfhub-logo-blue.png',
    poweredByBluePng: '/assets/partners/konfhub-powered-by-blue.png',
  },
  highlights: [
    {
      id: 'exclusive',
      label: '01 // PORTAL',
      title: 'Single Official Destination',
      description: 'Every KAIROS 2027 registration goes directly through KonfHub—no multi-step on-site forms or separate gateways.',
    },
    {
      id: 'teams',
      label: '02 // SQUADS',
      title: 'Teams of 3–5 Builders',
      description: 'Built for cross-college and inter-department engineering teams entering Phase 1 Online Qualifier screening.',
    },
    {
      id: 'finale',
      label: '03 // FINALE',
      title: 'Path to Top 75 Chennai',
      description: 'Verified KonfHub registrations enter screening for the Jan 22–24, 2027 48-hour hackathon at Sathyabama IST.',
    },
  ],
};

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
    q: 'How do I register and participate?',
    a: 'Register exclusively through KonfHub, our Official Registration Partner, at https://konfhub.com/kairos-2027. Teams of 3 to 5 builders enter Phase 1 Online Round screening for a spot among the Top 75 Chennai finalists.'
  },
  {
    q: 'What deliverables are required in the Online Round?',
    a: 'Participating teams submit a working GitHub repository with clear commit history, cloud architecture diagrams, and a brief demo walkthrough. Evaluators review system clarity, architecture choices, and working prototypes to select the Top 75 finalists.'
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
    q: 'Do participants get On-Duty (OD) letters, meals, and how do we reach the college?',
    a: 'All participants should reach Sathyabama Institute of Science and Technology by their own means of transport. Seven meal services, midnight snacks, and shared rest spaces are provided during the event. Email sistawscc@gmail.com for OD verification.'
  },
  {
    q: 'What is KAIROS 2027 and what can we build?',
    a: 'KAIROS 2027 is a 48-hour AWS Student Builder Group hackathon in Chennai, Tamil Nadu running January 22–24, 2027 under one unified problem statement: Open Innovation (both Software & Hardware). Teams are welcome to express any and all kinds of unique, original ideas solving real-world problems — AWS Cloud integration is strongly encouraged though not mandatory.'
  },
  {
    q: 'What should finalists bring to Sathyabama Indoor Stadium?',
    a: 'Every finalist must bring their own laptop, charger, extension surge board, valid college ID card, government photo ID, printed On-Duty letter if required, and warm outerwear for air-conditioned halls. Arena Wi-Fi and power strips are provided.'
  },
  {
    q: 'What sponsor perks and rewards does ElevenLabs provide for KAIROS 2027?',
    a: 'Official sponsor ElevenLabs provides rewards worth $22 to $897 per person: every participant receives 1 month free of Creator Tier ($22 value, 131k credits), the Overall Winning Team receives 3 months of Pro Tier ($297 per team member, 600k credits/month), and the Best Project Built with ElevenLabs wins 3 months of Scale Tier ($897 per team member, 1.8M credits/month). Participant credits and winner awards are coordinated directly with verified participants by the KAIROS 2027 organizing team.'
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


