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
  badge: 'Single Unified Problem Statement',
  title: 'Open Innovation',
  subHeadline: 'Software & Hardware — Build Any Original Technical Solution',
  coreMandate:
    'Welcome any and all kinds of technical ideas and solutions to real-world problems. Build pure Software, Physical Hardware, or Hybrid (Hardware + Software) systems — the more unique, original, and impactful your idea is, the better.',
  heroSummary:
    'KAIROS 2027 features one unified challenge track: Open Innovation. Pick any pressing real-world bottleneck and engineer a working prototype in 48 hours without rigid domain restrictions.',
  awsPolicy:
    'AWS Cloud integration (such as Amazon Bedrock, AWS Lambda, ECS, DynamoDB, S3, or AWS IoT Core) is strongly encouraged for architecture depth and evaluation impact, though not strictly mandatory.',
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
    badge: 'Online Qualifier · Cutoff Jan 4, 2027',
    title: 'Idea Abstract & Early Prototype Screening',
    window: 'Until January 4, 2027',
    summary:
      'Form a team of 3–5 college builders, pitch your Open Innovation idea (Software or Hardware/Hybrid), and submit an early technical breakdown to qualify among the Top 75 Chennai finalists.',
    checklist: [
      'Register your team exclusively via KonfHub (https://konfhub.com/kairos-2027) to enter Online Round screening.',
      'Submit clear problem statement framing, target users, and uniqueness of your Open Innovation solution.',
      'Share system architecture (Software stack or Hardware bill-of-materials + companion software flow).',
      'Include early prototype evidence (GitHub repo, working PoC, or schematic/video walkthrough).'
    ]
  },
  {
    phase: 'Phase 02',
    badge: 'Chennai 48-Hour Finale · Jan 22–24, 2027',
    title: 'On-Campus Build, Checkpoints & Stage Defense',
    window: 'Jan 22 (12:15 PM) – Jan 24 (12:15 PM) IST',
    summary:
      'Build live inside Sathyabama Indoor Stadium across 48 nonstop hours, pass three technical checkpoints, and demo your finished project before the Grand Jury.',
    checklist: [
      'Write fresh project code inside the 48-hour sprint with active GitHub commit tracking.',
      'Clear Checkpoint 1 (Architecture Feasibility), Checkpoint 2 (Build Velocity & Integration), and Checkpoint 3 (Live Demo).',
      'Hardware teams: set up low-voltage bench hardware cleanly using venue AC power & Wi-Fi.',
      'Deliver a crisp 4-minute live product demo followed by 3 minutes of jury Q&A.'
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
