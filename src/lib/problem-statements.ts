export type BuildModeId = 'software' | 'hardware';

export interface ArchitectureStep {
  step: string;
  label: string;
  detail: string;
  tech: string;
}

export interface OpenInnovationMode {
  id: BuildModeId;
  badge: string;
  shortLabel: string;
  title: string;
  tagline: string;
  summary: string;
  ideaDirections: {
    area: string;
    examples: string;
  }[];
  buildExpectations: string[];
  recommendedStacks: string[];
  architectureFlow: ArchitectureStep[];
}

export interface PhaseDeliverable {
  phase: string;
  badge: string;
  title: string;
  window: string;
  summary: string;
  checklist: string[];
}

export const OPEN_INNOVATION_BRIEF = {
  id: 'OPEN_INNOVATION',
  badge: 'Phase 1 · Online Round Qualification Challenge',
  title: 'Open Innovation',
  subHeadline: 'Software, Hardware & Hybrid — Phase 1 Online Qualification',
  coreMandate:
    'During Phase 1 (Online Round), teams propose original Software, Hardware, or Hybrid (Hardware + Software) solutions to real-world problems for qualification. The Phase 2 Offline Grand Finale introduces multiple tracks and problem statements that are revealed in person when the event starts.',
  heroSummary:
    'KAIROS 2027 uses a two-stage competition format: Phase 1 (Online Round) is an Open Innovation challenge open to software, hardware, and hybrid ideas, while Phase 2 (Offline Grand Finale) features multiple tracks and problem statements revealed in person in Chennai.',
  awsPolicy:
    'AWS Cloud integration (such as Amazon Bedrock, AWS Lambda, ECS, DynamoDB, S3, or AWS IoT Core) is strongly encouraged for architecture depth, though NOT mandatory.',
  offlineTracksNote:
    'The Offline Grand Finale (75 selected finalist teams at Sathyabama Indoor Stadium, Chennai) features multiple tracks and problem statements. Specific offline track names and problem statements are undisclosed and will be revealed in person when the event starts on January 22, 2027.',
  freedomHighlights: [
    {
      title: 'Zero Artificial Domain Locks',
      detail:
        'AI agents, distributed cloud systems, embedded hardware, robotics, cybersecurity, FinTech, healthcare, climate, or civic tools — any real problem is in bounds.'
    },
    {
      title: 'Originality Over Boilerplate',
      detail:
        'Judges reward genuine engineering depth, novel system design, and real problem-solution fit over thin API wrappers or off-the-shelf templates.'
    },
    {
      title: 'Software, Hardware, or Both',
      detail:
        'Ship a cloud/web/mobile platform, wire up a physical microcontroller prototype, or combine edge sensors with real-time cloud dashboards.'
    },
    {
      title: 'AWS Strongly Encouraged',
      detail:
        'Teams leveraging AWS services for inference, compute, storage, or telemetry earn stronger technical implementation consideration, while non-AWS stacks remain eligible.'
    }
  ],
  inspirationDomains: [
    'Agentic & Multimodal AI',
    'Cloud-Native & Distributed Systems',
    'Robotics & Embedded IoT',
    'Clean Energy & Sustainability',
    'FinTech & Cyber Defense',
    'HealthTech & Assistive Tech',
    'Civic Tech & Campus Infrastructure',
    'Developer Tooling & Automation'
  ],
  starterPrompts: [
    'Build something you would genuinely use or deploy after Sunday demo day.',
    'Start from a measurable pain point — who suffers today, and how is your system 10x better?',
    'For Software: prove real workflows with live APIs, real state, and failure recovery.',
    'For Hardware: pair physical sensors/actuation with a clean real-time telemetry or control dashboard.'
  ]
};

export const OPEN_INNOVATION_MODES: OpenInnovationMode[] = [
  {
    id: 'software',
    badge: 'Build Mode 01 · Software',
    shortLabel: 'Software Systems',
    title: 'Software, AI & Cloud Systems',
    tagline:
      'Build intelligent software platforms, AI workflows, developer tools, distributed backends, cybersecurity products, or domain SaaS apps.',
    summary:
      'Ideal for teams building pure digital products — from multi-agent AI assistants and full-stack web/mobile applications to high-throughput cloud engines and privacy-first systems.',
    ideaDirections: [
      {
        area: 'Agentic & Multimodal AI',
        examples: 'Tool-using research agents, domain copilots, vision/voice troubleshooting, citation-backed RAG pipelines'
      },
      {
        area: 'Cloud-Native & Developer Infrastructure',
        examples: 'Self-healing CI/CD monitors, FinOps cost analyzers, event-driven stream engines, observability suites'
      },
      {
        area: 'FinTech, Privacy & Cybersecurity',
        examples: 'Explainable fraud detection, cryptographic credential vaults, phishing/vulnerability scanners, compliant audit trails'
      },
      {
        area: 'Health, Education, Civic & Creative Tech',
        examples: 'Accessible vernacular utilities, adaptive skill/learning engines, campus logistics, assistive communication software'
      }
    ],
    buildExpectations: [
      'Working live product, API pipeline, or web/mobile app demoed in real time — never static slideware.',
      'Real backend logic, data persistence, clean error handling, and verifiable Git commits written inside the 48-hour coding window.',
      'Transparent explanation of trade-offs, latency, security hygiene, and edge cases during table-side checkpoints.',
      'AWS integration (Bedrock, Lambda, ECS, DynamoDB, API Gateway, S3) strongly encouraged for production readiness.'
    ],
    recommendedStacks: [
      'Amazon Bedrock',
      'ElevenLabs API / ElevenAgents',
      'AWS Lambda / ECS',
      'DynamoDB / PostgreSQL',
      'Next.js / FastAPI',
      'Python / TypeScript / Go',
      'OpenTelemetry'
    ],
    architectureFlow: [
      {
        step: '01',
        label: 'User & Event Ingress',
        detail: 'Responsive Web/Mobile App, CLI, or Webhook Producer',
        tech: 'Next.js · REST / WebSockets · API Gateway'
      },
      {
        step: '02',
        label: 'Core Compute & Intelligence',
        detail: 'Deterministic Logic, Agent Workflows, or Inference Engine',
        tech: 'Lambda / ECS · Amazon Bedrock (Encouraged) · FastAPI'
      },
      {
        step: '03',
        label: 'State, Security & Proof',
        detail: 'Persistent Storage, Guardrails, Observability & Live UI Demo',
        tech: 'DynamoDB / RDS · KMS · CloudWatch'
      }
    ]
  },
  {
    id: 'hardware',
    badge: 'Build Mode 02 · Hardware + Software',
    shortLabel: 'Hardware & Hybrid',
    title: 'Hardware, Embedded & Hybrid Systems',
    tagline:
      'Build physical electronics, robotics, edge-AI sensor nodes, energy controllers, or wearables bridged with live software dashboards.',
    summary:
      'Ideal for builders working with microcontrollers, sensors, actuators, and embedded compute paired with companion mobile, web, or cloud telemetry software.',
    ideaDirections: [
      {
        area: 'Robotics, Mechatronics & Automation',
        examples: 'Autonomous navigation rovers, assistive robotic grippers, smart sorting rigs, computer-vision actuator loops'
      },
      {
        area: 'Edge AI & Smart Sensing Nodes',
        examples: 'Offline TinyML vision/acoustic anomaly detectors, real-time safety monitors, edge speech/gesture controllers'
      },
      {
        area: 'Clean Energy & Smart Microgrids',
        examples: 'Solar power tracking/forecasting, smart building load automation, battery health telemetry & cutoff relays'
      },
      {
        area: 'Assistive Devices, Wearables & AgriTech',
        examples: 'Low-cost health vitals wearables, haptic navigation aids, offline LoRa/BLE soil & weather mesh networks'
      }
    ],
    buildExpectations: [
      'Working physical hardware prototype demonstrated live on table power alongside a functional software or telemetry interface.',
      'Bring your own dev kits & components (ESP32, Raspberry Pi, Arduino, STM32, sensors, wiring, soldering-free breadboards).',
      'Venue supplies arena power strips and Wi-Fi; hardware must be standard low-voltage educational electronics safe for indoor use.',
      'Cloud telemetry or remote actuation via AWS IoT Core, MQTT, Timestream, or Lambda strongly encouraged.'
    ],
    recommendedStacks: [
      'ESP32 / Raspberry Pi / Arduino',
      'MQTT / LoRa / BLE',
      'AWS IoT Core / Greengrass',
      'ElevenLabs Voice / TTS',
      'Amazon Timestream',
      'Edge ML / OpenCV',
      'Companion Web/Mobile UI'
    ],
    architectureFlow: [
      {
        step: '01',
        label: 'Physical Edge & Sensing',
        detail: 'Microcontrollers, Environmental/Biometric Sensors & Actuators',
        tech: 'ESP32 / Raspberry Pi / STM32 · GPIO / I2C / SPI'
      },
      {
        step: '02',
        label: 'Edge Processing & Bridge',
        detail: 'Local Filtering, Offline Failover & Telemetry Transport',
        tech: 'TinyML · MQTT / BLE / LoRa · AWS IoT Core (Encouraged)'
      },
      {
        step: '03',
        label: 'Cloud Twins & Live Control',
        detail: 'Real-Time Operator Dashboard, Alerts & Physical Response',
        tech: 'Timestream / Lambda · React UI · Live Hardware Rig'
      }
    ]
  }
];

export const OPEN_INNOVATION_PHASES: PhaseDeliverable[] = [
  {
    phase: 'Phase 01',
    badge: 'Online Round · ₹400/team · Cutoff Jan 5, 2027 (11:59 PM IST)',
    title: 'Open Innovation Qualification (Software, Hardware & Hybrid)',
    window: 'Dec 5, 2026 – Jan 5, 2027 (11:59 PM IST)',
    summary:
      'Form a team of 3–5 eligible engineering and technology students across India, register exclusively on KonfHub (₹400 per team), and submit an original Open Innovation proposal (software, hardware, or hybrid) to qualify among the 75 finalist teams.',
    checklist: [
      'Register your team exclusively via KonfHub (https://konfhub.com/kairos-2027) — Online Round fee: ₹400 per team.',
      'Submit clear problem statement framing, target users, and originality of your Software, Hardware, or Hybrid solution.',
      'Share system architecture (Software stack or Hardware bill-of-materials + companion software flow).',
      'Include early prototype evidence (GitHub repo, working PoC, or schematic/video walkthrough).'
    ]
  },
  {
    phase: 'Phase 02',
    badge: 'Offline Grand Finale · ₹400/person · Jan 22–24, 2027',
    title: 'Multiple Tracks (Revealed In Person), 48-Hour Clock & Stage Defense',
    window: 'Check-in Jan 22 (9:30 AM) · 48h Clock Jan 22 (12:15 PM) – Jan 24 (12:15 PM) IST',
    summary:
      'The 75 selected finalist teams (225–375 expected builders; Offline Round fee: ₹400 per person) meet at Sathyabama Indoor Stadium, Chennai. Multiple tracks and problem statements are revealed in person when the event starts, followed by 48 continuous hours of building and valedictory activities after the clock ends.',
    checklist: [
      'Complete on-campus check-in starting Jan 22, 2027 at 9:30 AM IST (Offline fee: ₹400 per person for selected finalists).',
      'Receive the undisclosed Offline Grand Finale tracks and problem statements in person at event kickoff.',
      'Write fresh project code inside the 48-hour competition clock (Jan 22, 12:15 PM – Jan 24, 12:15 PM IST) with GitHub commit tracking.',
      'Clear Checkpoints 1–3 and present a live demo + Q&A; valedictory & awards follow after the 48-hour clock finishes.'
    ]
  }
];

export const EVALUATION_CRITERIA = [
  { label: 'Problem Understanding', points: 15 },
  { label: 'Solution / Impact', points: 20 },
  { label: 'Working Prototype', points: 25 },
  { label: 'Innovation', points: 15 },
  { label: 'Technical Implementation', points: 15 },
  { label: 'Presentation & Demo', points: 10 }
];
