export const KONFHUB_REGISTRATION_URL = 'https://konfhub.com/kairos-2027';

export const AUTHORITATIVE_PRIZE_DESCRIPTION =
  'KAIROS 2027 features a confirmed total prize value of ₹14 lakh, combining cash prizes, technology credits and sponsor rewards. The component-wise distribution will be announced during the event.';

export interface VerifiedMetric {
  id: string;
  name: string;
  value: string;
  type: 'confirmed' | 'expected' | 'actual' | 'proposed' | 'unavailable';
  source: string;
  verificationStatus: 'verified' | 'pending' | 'undecided' | 'not_published';
  lastVerifiedAt: string;
  publicVisible: boolean;
}

export const EVENT_LAST_UPDATED_ISO = '2026-12-19';

export const EVENT_CONFIG = {
  name: 'KAIROS 2027',
  officialName: 'KAIROS 2027 — Grand Edition',
  edition: 'Grand Edition',
  category: 'National Student Technical Hackathon',
  tagline: 'National 48-Hour Student Hackathon in Chennai, Tamil Nadu.',
  subtitle:
    'National student hackathon by AWS Student Builder Group, Sathyabama IST, Chennai — January 22–24, 2027 (teams of 3–5).',
  notificationBar:
    'OFFICIAL REGISTRATIONS OPEN EXCLUSIVELY ON KONFHUB (KONFHUB.COM/KAIROS-2027) • NATIONAL 48-HOUR STUDENT HACKATHON • SATHYABAMA IST, CHENNAI',
  registrationsOpen: true, // Managed via Official Registration Partner KonfHub
  individualRegistrationForcedOpen:
    process.env.NEXT_PUBLIC_FORCE_INDIVIDUAL_REG_OPEN === 'true' ||
    process.env.KAIROS_FORCE_INDIVIDUAL_REG_OPEN === 'true',
  lastUpdated: EVENT_LAST_UPDATED_ISO,
  organizer: {
    name: 'AWS Student Builder Group (AWS SBG)',
    chapter: 'AWS Student Builder Group, Sathyabama Institute of Science and Technology Chapter',
    shortChapter: 'AWS Student Builder Group — SIST Chapter',
    department: 'Department of Computer Science and Engineering, School of Computing',
    institution: 'Sathyabama Institute of Science and Technology',
    institutionUrl: 'https://www.sathyabama.ac.in',
    location: 'Chennai, Tamil Nadu, India',
    contactEmail: 'sistawscc@gmail.com',
    contactPhone: '+91 6381801640',
    leadOrganizer: 'AWS Student Builder Group — SIST Chapter',
    konfhubUrl: KONFHUB_REGISTRATION_URL,
    meetupUrl: 'https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/',
    awsBuilderInviteUrl: 'https://builder.aws.com?inviteId=7640a224-17f9-4f2d-92b3-0a03e16ab972',
    assetGeneratorUrl: 'https://aws-version-3--assets-generator.netlify.app/',
    targetDomain: process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL || 'https://www.kairos2027.in',
  },
  venue: {
    name: 'Sathyabama Indoor Stadium',
    campus: 'Sathyabama Institute of Science and Technology',
    streetAddress: 'Jeppiaar Nagar, Rajiv Gandhi Salai (OMR)',
    address: 'Jeppiaar Nagar, Rajiv Gandhi Salai (OMR), Chennai, Tamil Nadu 600119, India',
    city: 'Chennai',
    state: 'Tamil Nadu',
    postalCode: '600119',
    country: 'India',
    countryCode: 'IN',
    latitude: 12.8711842,
    longitude: 80.2206614,
    mapsUrl: 'https://www.google.com/maps/place/Sathyabama+University+Indoor+Stadium/@12.8711842,80.2206614,17z/data=!3m1!4b1!4m6!3m5!1s0x3a525bb5170ab319:0xb1bcf4856f487b01!8m2!3d12.8711842!4d80.2206614!16s%2Fg%2F11t7zhg2zt',
  },
  dates: {
    // Registration opened December 5, 2026 (Asia/Kolkata)
    individualRegistrationOpensAt:
      process.env.NEXT_PUBLIC_REGISTRATION_OPENS_AT ||
      process.env.KAIROS_REGISTRATION_OPENS_AT ||
      '2026-12-05T00:00:00+05:30',
    registrationOpenedDisplay: 'December 5, 2026',
    // Phase 1: Online Round (Open Innovation qualification)
    onlineRoundDeadline: '2027-01-05T23:59:00+05:30',
    onlineRoundDeadlineDisplay: 'January 5, 2027 at 11:59 PM IST',
    qualifierStartDate: '2026-12-05T00:00:00+05:30',
    qualifierEndDate: '2027-01-05T23:59:00+05:30',
    qualifierDisplay: 'December 5, 2026 – January 5, 2027, 11:59 PM IST (Online Round)',
    finalistRevealDisplay: 'January 8–10, 2027 (tentative)',
    // Phase 2: Offline Grand Finale (check-in, 48-hour competition clock, concluding activities)
    checkInDate: '2027-01-22T09:30:00+05:30',
    checkInDisplay: 'January 22, 2027 at 9:30 AM IST',
    startDate: '2027-01-22T12:15:00+05:30', // 48-Hour Competition Clock Start
    codeFreezeDate: '2027-01-24T12:15:00+05:30', // 48-Hour Competition Clock End (Hard Code Freeze)
    competitionWindowDisplay: 'January 22, 2027 (12:15 PM IST) – January 24, 2027 (12:15 PM IST)',
    demosStartDate: '2027-01-24T13:15:00+05:30', // Tentative post-clock stage demos
    valedictoryDate: '2027-01-24T16:00:00+05:30', // Tentative valedictory after competition clock
    endDate: '2027-01-24T17:00:00+05:30', // Tentative concluding dispersal
    concludingDisplay: 'January 24, 2027 after 12:15 PM IST (stage demos & valedictory ceremony, tentative through 5:00 PM IST)',
    timezone: 'Asia/Kolkata',
    displayRange: 'January 22–24, 2027 (check-in Jan 22, 9:30 AM IST; 48-hour clock 12:15 PM–12:15 PM IST; valedictory follows)',
    durationHours: 48,
  },
  competition: {
    stageCount: 2,
    onlineRound: {
      name: 'Phase 1 — Online Round',
      format: 'Open Innovation',
      description:
        'Open Innovation challenge open to original software, hardware, and hybrid ideas. Teams propose solutions and submit their work for qualification.',
    },
    offlineRound: {
      name: 'Phase 2 — Offline Grand Finale',
      format: 'Multiple Tracks & Problem Statements (Revealed In Person)',
      description:
        'The 75 selected finalist teams meet physically at Sathyabama Indoor Stadium, Chennai. The offline round features multiple tracks and problem statements that are revealed in person when the event starts.',
      tracksDisclosed: false,
    },
  },
  fees: {
    onlineRound: {
      amountInr: 400,
      currency: 'INR',
      unit: 'per team',
      display: '₹400 per team',
      summary: 'Online Round: ₹400 per team',
    },
    offlineRound: {
      amountInr: 400,
      currency: 'INR',
      unit: 'per person',
      display: '₹400 per person',
      summary: 'Offline Grand Finale: ₹400 per person',
    },
    combinedSummary: 'Online Round: ₹400 per team · Offline Grand Finale: ₹400 per person',
  },
  eligibility:
    'Undergraduate and postgraduate engineering and technology students across India, subject to official event eligibility rules.',
  awsPolicy:
    'AWS integration is strongly encouraged for participants, but it is NOT mandatory.',
  scale: {
    maxTeams: 75,
    teamSizeMin: 3,
    teamSizeMax: 5,
    teamSize: '3–5 members',
    finalistBuildersMin: 225,
    finalistBuildersMax: 375,
    estimatedBuilders: '225–375 expected finalist builders',
    onlineApplications: 'Nationwide Online Qualification',
    onCampusFinalists: '75 Finalist Teams',
    organizingCadre: 'Student Organizers & Volunteers',
    evaluationCriteria: 'Working Prototype, Architecture & Technical Defense',
    totalPrizeValueInr: 1400000,
    totalPrizePool: '₹14 lakh (₹14,00,000) combined total prize value',
    totalPrizesWithCredits: '₹14 lakh (₹14,00,000) combined total prize value',
    prizeDescription: AUTHORITATIVE_PRIZE_DESCRIPTION,
    mealsProvided: '7 Scheduled Meals, Midnight Coffee & Snacks, Shared Rest Areas',
    travelSupport: 'Participants reach the college by their own means of transport',
  },
  disclaimer: {
    aws: 'KAIROS 2027 is an independent student-organized event run by the AWS Student Builder Group at Sathyabama Institute of Science and Technology, associated with the AWS Student Builder Groups program. Amazon Web Services, Inc. is not a corporate sponsor, financial underwriter, owner, or prize guarantor of this event. Amazon Web Services, AWS, and the AWS logo are trademarks of Amazon.com, Inc. or its affiliates.',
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

export const VERIFIED_METRICS_REGISTRY: VerifiedMetric[] = [
  {
    id: 'finalist-teams',
    name: 'Finalist Teams (Offline Grand Finale)',
    value: '75',
    type: 'confirmed',
    source: 'Official KAIROS 2027 Organizer Specification',
    verificationStatus: 'verified',
    lastVerifiedAt: EVENT_LAST_UPDATED_ISO,
    publicVisible: true,
  },
  {
    id: 'finalist-builders',
    name: 'Expected Finalist Builders',
    value: '225–375',
    type: 'expected',
    source: 'Derived from 75 finalist teams × 3–5 members per team',
    verificationStatus: 'verified',
    lastVerifiedAt: EVENT_LAST_UPDATED_ISO,
    publicVisible: true,
  },
  {
    id: 'competition-clock',
    name: 'Continuous Competition Clock',
    value: '48 hours',
    type: 'confirmed',
    source: 'Jan 22, 2027 12:15 PM IST – Jan 24, 2027 12:15 PM IST',
    verificationStatus: 'verified',
    lastVerifiedAt: EVENT_LAST_UPDATED_ISO,
    publicVisible: true,
  },
  {
    id: 'total-prize-value',
    name: 'Combined Total Prize Value',
    value: '₹14,00,000 (₹14 lakh)',
    type: 'confirmed',
    source: 'Combined cash prizes, technology credits & sponsor rewards; cash component confidential',
    verificationStatus: 'verified',
    lastVerifiedAt: EVENT_LAST_UPDATED_ISO,
    publicVisible: true,
  },
  {
    id: 'expected-applicants',
    name: 'Expected Total Application Volume',
    value: 'Undecided',
    type: 'unavailable',
    source: 'Pending formal organizer confirmation',
    verificationStatus: 'undecided',
    lastVerifiedAt: EVENT_LAST_UPDATED_ISO,
    publicVisible: false,
  },
  {
    id: 'verified-registrations',
    name: 'Verified Registrations Received',
    value: 'Unavailable',
    type: 'actual',
    source: 'To be published after official verification',
    verificationStatus: 'not_published',
    lastVerifiedAt: EVENT_LAST_UPDATED_ISO,
    publicVisible: false,
  },
  {
    id: 'colleges-represented',
    name: 'Colleges & Institutions Represented',
    value: 'Unavailable',
    type: 'actual',
    source: 'Post-event verified attendance audit',
    verificationStatus: 'pending',
    lastVerifiedAt: EVENT_LAST_UPDATED_ISO,
    publicVisible: false,
  },
  {
    id: 'states-represented',
    name: 'States & UTs Represented',
    value: 'Unavailable',
    type: 'actual',
    source: 'Post-event verified attendance audit',
    verificationStatus: 'pending',
    lastVerifiedAt: EVENT_LAST_UPDATED_ISO,
    publicVisible: false,
  },
  {
    id: 'projects-submitted',
    name: 'Final Projects Submitted & Completed',
    value: 'Unavailable',
    type: 'actual',
    source: 'Post-event code freeze repository audit',
    verificationStatus: 'pending',
    lastVerifiedAt: EVENT_LAST_UPDATED_ISO,
    publicVisible: false,
  },
  {
    id: 'confirmed-sponsors',
    name: 'Confirmed Official Sponsors',
    value: '1 (ElevenLabs)',
    type: 'confirmed',
    source: 'Official Organizer Confirmation',
    verificationStatus: 'verified',
    lastVerifiedAt: EVENT_LAST_UPDATED_ISO,
    publicVisible: true,
  },
];

export const TECHNICAL_TRACKS = [
  {
    id: 'online-open-innovation',
    number: '01',
    title: 'Phase 1 (Online Round): Open Innovation — Software, Hardware & Hybrid',
    shortTitle: 'Open Innovation (Online)',
    shortDescription:
      'Qualification stage open to original software, hardware, and hybrid solutions addressing real-world problems.',
    longDescription:
      'During Phase 1 (Online Round), teams propose original software, hardware, or hybrid (hardware + software) solutions to qualify for the on-campus finale. AWS Cloud integration is strongly encouraged, though not mandatory. The Phase 2 Offline Grand Finale introduces multiple tracks and problem statements revealed in person when the event starts.',
    themes: [
      'Pure Software & AI Systems (Agents, Cloud, FinTech, Security, SaaS, Web/Mobile)',
      'Hardware & Hybrid Builds (Robotics, ESP32/Raspberry Pi, Edge IoT, Clean Energy + Cloud UI)',
      'Zero topic restrictions during Phase 1 qualification — submit any original real-world idea',
      'AWS integration strongly encouraged for architectural depth, but not mandatory'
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
    position: 'KAIROS 2027 Total Prize Value',
    totalPrizeValue: '₹14,00,000 (₹14 lakh)',
    perks: [
      AUTHORITATIVE_PRIZE_DESCRIPTION
    ],
    highlight: true,
    badge: '₹14 Lakh Combined Value'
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
    title: 'Online Round · Open Innovation',
    dates: 'Dec 5, 2026 – Jan 5, 2027 (11:59 PM IST)',
    scale: '₹400 per team · 3–5 members',
    description: 'Register exclusively on KonfHub (₹400 per team) and submit an original Software, Hardware, or Hybrid Open Innovation proposal to qualify for the on-campus finale.',
    badge: 'Open Innovation',
    status: 'ACTIVE_NOW'
  },
  {
    step: 'Phase 2',
    title: 'Offline Grand Finale (48-Hour Clock)',
    dates: 'Check-in Jan 22, 9:30 AM · Clock 12:15 PM – Jan 24, 12:15 PM IST',
    scale: '₹400 per person · 75 finalist teams',
    description: '75 selected finalist teams (225–375 expected builders) meet at Sathyabama Indoor Stadium, Chennai. Multiple tracks and problem statements are revealed in person at event start, followed by 48 hours of building and valedictory.',
    badge: '75 Finalist Teams',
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
        desc: 'Table-side review with visiting engineers and evaluators checking architecture diagrams, stack choices, and scope.',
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
        title: 'Architecture Q&A Floor Walk',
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
        desc: 'Jury finalizes Offline Grand Finale results under 200-point Z-score normalization.',
        category: 'DELIBERATION'
      },
      {
        time: '04:00 PM – 05:00 PM',
        title: 'Valedictory Ceremony & Awards',
        desc: 'Concluding valedictory ceremony and awards presentation (₹14 lakh combined total prize value — cash prizes, technology credits and sponsor rewards) at Sathyabama Indoor Stadium.',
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
      'Opt-in resumes from shortlisted applicant teams'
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
    description: 'Sponsor a specialized category or bounty during KAIROS 2027.',
    highlights: [
      'Sponsored category or bounty aligned with your SDK, cloud, or hardware kit',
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
  totalValueNote: string;
}

export const ELEVENLABS_SPONSOR: ConfirmedSponsor = {
  id: 'elevenlabs',
  name: 'ElevenLabs',
  role: 'Official Sponsor · AI Voice & Audio Platform',
  badge: 'Confirmed Sponsor',
  headline: 'Official Sponsor of KAIROS 2027',
  summary:
    'ElevenLabs is the confirmed official sponsor of KAIROS 2027 (AI Voice & Audio Platform). ' + AUTHORITATIVE_PRIZE_DESCRIPTION,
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
  totalValueNote: AUTHORITATIVE_PRIZE_DESCRIPTION,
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
      title: 'Teams of 3–5 Members',
      description: 'Online Round: ₹400 per team (Open Innovation qualifier, cutoff Jan 5, 2027 at 11:59 PM IST).',
    },
    {
      id: 'finale',
      label: '03 // FINALE',
      title: '75 Finalist Teams in Chennai',
      description: 'Offline Grand Finale: ₹400 per person for selected finalists at Sathyabama Indoor Stadium, Jan 22–24, 2027.',
    },
  ],
};

export interface EcosystemPartner {
  id: string;
  name: string;
  role: string;
  badge: string;
  headline: string;
  summary: string;
  websiteUrl: string;
  assets: {
    wordmarkDarkPng: string;
    wordmarkLightPng: string;
    monogramPng: string;
  };
  highlights: Array<{
    id: string;
    label: string;
    title: string;
    description: string;
  }>;
}

export const PROXC_PARTNER: EcosystemPartner = {
  id: 'proxc',
  name: 'PROXC',
  role: 'Official Ecosystem Partner',
  badge: 'Ecosystem Partner',
  headline: 'Internship, Job & Startup Opportunities for Builders',
  summary:
    'PROXC is partnering with KAIROS 2027 as our Official Ecosystem Partner — providing internship and job opportunities for all participants based on their performance and connecting builders directly with startups.',
  websiteUrl: 'https://proxc.in/',
  assets: {
    wordmarkDarkPng: '/assets/partners/proxc-wordmark-dark.png',
    wordmarkLightPng: '/assets/partners/proxc-wordmark-light.png',
    monogramPng: '/assets/partners/proxc-monogram.png',
  },
  highlights: [
    {
      id: 'internships',
      label: '01 // INTERNSHIPS',
      title: 'Internship Opportunities',
      description: 'Internship opportunities open to all KAIROS 2027 participants, evaluated according to their hackathon performance.',
    },
    {
      id: 'jobs',
      label: '02 // CAREERS',
      title: 'Job Opportunities',
      description: 'Performance-based job pathways for participants showcasing verified proof of work and engineering execution.',
    },
    {
      id: 'startups',
      label: '03 // STARTUPS',
      title: 'Direct Startup Connections',
      description: 'Connecting KAIROS 2027 builders directly with startups across the PROXC ecosystem hiring from real builds.',
    },
  ],
};

export interface MediaPartner {
  id: string;
  name: string;
  role: string;
  badge: string;
  headline: string;
  summary: string;
  websiteUrl: string;
  brandGuidelinesUrl: string;
  assets: {
    wordmarkWhitePng: string;
    wordmarkBrandPng: string;
    wordmarkDarkPng: string;
    iconWhitePng: string;
    iconRoundedPng: string;
  };
  highlights: Array<{
    id: string;
    label: string;
    title: string;
    description: string;
  }>;
}

export const EVENTOPIA_PARTNER: MediaPartner = {
  id: 'eventopia',
  name: 'Eventopia.in',
  role: 'Official Media Partner',
  badge: 'Media Partner',
  headline: 'Connecting Students Across India With Campus Events',
  summary:
    'Eventopia.in has teamed up with KAIROS 2027 as our Official Media Partner — helping engineering students across India discover college fests, hackathons, tech events, and workshops in one place.',
  websiteUrl: 'https://eventopia.in/',
  brandGuidelinesUrl: 'https://eventopia.in/branding',
  assets: {
    wordmarkWhitePng: '/assets/partners/eventopia-wordmark-white.png',
    wordmarkBrandPng: '/assets/partners/eventopia-wordmark-brand.png',
    wordmarkDarkPng: '/assets/partners/eventopia-wordmark-dark.png',
    iconWhitePng: '/assets/partners/eventopia-icon-white.png',
    iconRoundedPng: '/assets/partners/eventopia-icon-rounded.png',
  },
  highlights: [
    {
      id: 'discovery',
      label: '01 // DISCOVERY',
      title: 'Nationwide Event Discovery',
      description: 'Brings hackathons, college fests, workshops, and tech competitions into one searchable index so students never miss an opening.',
    },
    {
      id: 'reach',
      label: '02 // CAMPUS REACH',
      title: '75K+ Students & 170+ Campuses',
      description: 'Connects student organizers and builders across 600+ listed events and 18+ states & UTs across India.',
    },
    {
      id: 'community',
      label: '03 // COMMUNITY',
      title: 'Always Free for Students',
      description: 'Free for students to explore campus opportunities and free for student organizers to list events.',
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
    q: 'What is KAIROS 2027?',
    a: 'KAIROS 2027 — Grand Edition is a national student technical hackathon organized by the AWS Student Builder Group at Sathyabama Institute of Science and Technology, Chennai. It uses a two-stage format: an Online Round (Open Innovation) followed by an on-campus Offline Grand Finale with a 48-hour continuous competition clock and ₹14 lakh combined total prize value.',
  },
  {
    q: 'What are the event dates for KAIROS 2027?',
    a: 'Registration opened on December 5, 2026. The Online Round cutoff is January 5, 2027 at 11:59 PM IST. For selected finalists, offline venue check-in opens January 22, 2027 at 9:30 AM IST, the 48-hour competition clock runs from January 22 at 12:15 PM IST to January 24 at 12:15 PM IST, and the valedictory and concluding activities take place after the clock finishes (Asia/Kolkata).',
  },
  {
    q: 'What is the registration fee?',
    a: 'KAIROS 2027 has stage-specific fees: Online Round registration is ₹400 per team, and Offline Grand Finale registration for selected finalists is ₹400 per person. All registrations run exclusively through KonfHub (https://konfhub.com/kairos-2027).',
  },
  {
    q: 'What happens in the online round vs. the offline round?',
    a: 'In Phase 1 (Online Round), teams enter an Open Innovation challenge welcoming original software, hardware, and hybrid solutions for qualification. In Phase 2 (Offline Grand Finale), the 75 selected finalist teams meet physically in Chennai to compete across multiple tracks and problem statements that are revealed in person when the event starts.',
  },
  {
    q: 'What is the team size and who is eligible?',
    a: 'Teams must have 3 to 5 members. KAIROS 2027 is open to undergraduate and postgraduate engineering and technology students across India, subject to official event eligibility rules. Cross-college and cross-department teams are permitted.',
  },
  {
    q: 'What is the total prize value — is the ₹14 lakh entirely cash?',
    a: AUTHORITATIVE_PRIZE_DESCRIPTION + ' No, ₹14 lakh is not entirely cash; the exact cash component is confidential and will be revealed during the event.',
  },
  {
    q: 'Who organizes KAIROS 2027?',
    a: 'KAIROS 2027 is organized by the AWS Student Builder Group (AWS SBG), Sathyabama Institute of Science and Technology Chapter, under the Department of Computer Science and Engineering, School of Computing, at Sathyabama Institute of Science and Technology in Chennai, Tamil Nadu, India.',
  },
  {
    q: 'Where is KAIROS 2027 held?',
    a: 'The Offline Grand Finale is held at Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Jeppiaar Nagar, Rajiv Gandhi Salai (OMR), Chennai, Tamil Nadu 600119, India.',
  },
  {
    q: 'When is the hackathon?',
    a: 'The on-campus Offline Grand Finale takes place January 22–24, 2027 (Asia/Kolkata), with check-in at 9:30 AM IST on January 22, the 48-hour coding clock from 12:15 PM IST on January 22 to 12:15 PM IST on January 24, and stage demos and valedictory concluding after the clock ends.',
  },
  {
    q: 'Is KAIROS 2027 a national-level event?',
    a: 'Yes. KAIROS 2027 is a national student technical hackathon open to undergraduate and postgraduate engineering and technology students across India.',
  },
  {
    q: 'How long is the competition?',
    a: 'The continuous coding competition clock is exactly 48 hours, starting January 22, 2027 at 12:15 PM IST and ending January 24, 2027 at 12:15 PM IST. Check-in (9:30 AM IST on Jan 22) and valedictory/concluding activities (after 12:15 PM IST on Jan 24) occur outside the 48-hour build clock.',
  },
  {
    q: 'What happens in the online round?',
    a: 'The Online Round is an Open Innovation qualification challenge (registration opened Dec 5, 2026; cutoff Jan 5, 2027 at 11:59 PM IST; ₹400 per team). Teams of 3–5 propose original software, hardware, or hybrid ideas and submit their work for evaluation to qualify for the Offline Grand Finale.',
  },
  {
    q: 'What happens in the offline round?',
    a: 'The 75 selected finalist teams (225–375 expected builders; ₹400 per person) gather at Sathyabama Indoor Stadium, Chennai for 48 hours of on-campus building, evaluation checkpoints, live stage demos, and the valedictory ceremony across multiple tracks and problem statements.',
  },
  {
    q: 'When are offline tracks announced?',
    a: 'The specific Offline Grand Finale tracks and problem statements are revealed in person at Sathyabama Indoor Stadium when the event starts on January 22, 2027. They are intentionally undisclosed before kickoff.',
  },
  {
    q: 'How many finalist teams are selected?',
    a: '75 finalist teams advance to the Offline Grand Finale in Chennai, representing 225–375 expected finalist builders (3–5 members per team). There is no 250-team semi-finalist category.',
  },
  {
    q: 'Is AWS mandatory?',
    a: 'No. AWS integration is strongly encouraged for participants to strengthen cloud architecture depth, but it is NOT mandatory. Non-AWS software, hardware, and hybrid stacks remain eligible.',
  },
  {
    q: 'Who is the official sponsor?',
    a: 'ElevenLabs is the confirmed official sponsor of KAIROS 2027 (AI Voice & Audio Platform).',
  },
  {
    q: 'Who is the registration partner?',
    a: 'KonfHub is the Official Registration Partner for KAIROS 2027 (not an event sponsor). All registrations run exclusively through https://konfhub.com/kairos-2027.',
  },
  {
    q: 'How are teams selected?',
    a: 'Selection for the 75 Offline Grand Finale spots is merit-based, evaluating submitted Open Innovation proposals, problem framing, architecture diagrams, and working prototype evidence during the Online Round.',
  },
  {
    q: 'How can participants reach the venue?',
    a: 'All participants must reach Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Jeppiaar Nagar, Rajiv Gandhi Salai (OMR), Chennai, Tamil Nadu 600119 by their own means of transport. No organizer buses, shuttles, or travel reimbursements are provided.',
  },
  {
    q: 'What facilities are available on campus?',
    a: 'Finalists receive 7 scheduled meal services, midnight coffee and snacks, Wi-Fi connectivity, power strips, shared rest spaces adjacent to the arena (not separate private rooms), overnight campus security protocol, and on-site first-aid supplies (standing hospital facilities on campus are not guaranteed).',
  },
  {
    q: 'Does AWS financially sponsor the event?',
    a: 'No. KAIROS 2027 is an independent student-organized event associated with the AWS Student Builder Groups program at Sathyabama. Amazon Web Services, Inc. is not a corporate event sponsor, financial underwriter, event owner, or guarantor of event prizes.',
  },
  {
    q: 'Who owns the intellectual property (IP)?',
    a: 'Participants retain 100% ownership of their code, blueprints, and intellectual property. Zero equity or IP claims are made by the organizers, university, or sponsors.',
  },
  {
    q: 'How can a company partner with KAIROS 2027?',
    a: 'Organizations interested in sponsorship, developer tool showcases, or jury participation can review partnership tiers, download the Sponsorship Prospectus PDF, and submit an inquiry at https://www.kairos2027.in/sponsors or email sistawscc@gmail.com.',
  },
];

export const JURY_AND_MENTORS_SHOWCASE = {
  facultyMentors: [],
  chapterMentors: [],
  externalPanelNote: {
    status: 'ANNOUNCING SOON',
    title: 'External Industry Jury & Technical Evaluators',
    description: 'Table-side checkpoints and final stage demos will be evaluated by an external panel of engineers and industry evaluators. Confirmed evaluator details will be announced ahead of the finale.'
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


