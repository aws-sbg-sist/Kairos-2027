export type AdminTab =
  | 'analytics'
  | 'teams'
  | 'abstracts'
  | 'submissions'
  | 'judges'
  | 'checkin'
  | 'waitlist'
  | 'sponsors'
  | 'flags'
  | 'audit';

export interface AdminLead {
  id: string;
  name: string;
  role: string;
  department: string;
  pipelineName: string;
  pipelineDescription: string;
  allowedTabs: AdminTab[];
  envVarName: string;
  badgeColor: string;
}

export const ADMIN_LEADS: AdminLead[] = [
  {
    id: 'org-thenappan',
    name: 'Apex Directorate (Executive Lead)',
    role: 'Tournament Governance & Executive Directorate',
    department: 'Department of Computer Science & Engineering, SIST',
    pipelineName: 'Apex Directorate & Macro Governance',
    pipelineDescription: 'Complete administrative oversight across all tournament pipelines, evaluations, and infrastructure.',
    allowedTabs: ['analytics', 'teams', 'abstracts', 'submissions', 'judges', 'checkin', 'waitlist', 'sponsors', 'flags', 'audit'],
    envVarName: 'LEAD_PASSKEY_THENAPPAN',
    badgeColor: 'border-amber-500/40 text-amber-300 bg-amber-950/40'
  },
  {
    id: 'org-nikki',
    name: 'Partnerships & Finance Desk',
    role: 'Corporate Relations & Sponsor Allocations',
    department: 'Department of Computer Science & Engineering, SIST',
    pipelineName: 'Corporate Sponsorships, Finance & Partner Grants',
    pipelineDescription: 'Enterprise partner intake, tier commitments, sponsorship deliverables, and corporate communication.',
    allowedTabs: ['sponsors', 'analytics', 'waitlist', 'audit'],
    envVarName: 'LEAD_PASSKEY_NIKKI',
    badgeColor: 'border-emerald-500/40 text-emerald-300 bg-emerald-950/40'
  },
  {
    id: 'org-shanmuga',
    name: 'Technical & Infrastructure Desk',
    role: 'Cloud Systems, Telemetry & Evaluation Pipelines',
    department: 'Department of Computer Science & Engineering, SIST',
    pipelineName: 'Technical Architecture, Git Telemetry & Code Freeze',
    pipelineDescription: 'Round 0 problem abstracts, Round 1 code repositories, Loom screencasts, and architecture blueprints.',
    allowedTabs: ['teams', 'abstracts', 'submissions', 'analytics', 'flags', 'audit'],
    envVarName: 'LEAD_PASSKEY_SHANMUGA',
    badgeColor: 'border-purple-500/40 text-purple-300 bg-purple-950/40'
  },
  {
    id: 'org-viswa',
    name: 'Ground Operations & Logistics Desk',
    role: 'Arena Operations, Bay Setup & Venue Logistics',
    department: 'Department of Computer Science & Engineering, SIST',
    pipelineName: 'Arena Logistics, Bay Allocation & On-Campus Check-In',
    pipelineDescription: 'Physical desk bay allocation across 100 bays, live QR/barcode check-in scanner, and venue transit.',
    allowedTabs: ['checkin', 'teams', 'analytics', 'audit'],
    envVarName: 'LEAD_PASSKEY_VISWA',
    badgeColor: 'border-sky-500/40 text-sky-300 bg-sky-950/40'
  },
  {
    id: 'org-hemavarshine',
    name: 'Builder Experience Desk',
    role: 'Builder Hospitality, Rosters & CSAT Analytics',
    department: 'Department of Computer Science & Engineering, SIST',
    pipelineName: 'Builder Experience, Squad Rosters & CSAT Analytics',
    pipelineDescription: 'Team roster verification, builder kit sizing, dietary requirements, and post-hackathon feedback.',
    allowedTabs: ['teams', 'waitlist', 'analytics', 'audit'],
    envVarName: 'LEAD_PASSKEY_HEMA',
    badgeColor: 'border-pink-500/40 text-pink-300 bg-pink-950/40'
  },
  {
    id: 'org-rikish',
    name: 'Media & Broadcast Desk',
    role: 'Media Production, Stage Broadcast & Public Relations',
    department: 'Department of Computer Science & Engineering, SIST',
    pipelineName: 'Media Broadcast, Auditorium Telemetry & Announcements',
    pipelineDescription: 'Live stage screen announcements, broadcast alerts, leaderboard displays, and social media coverage.',
    allowedTabs: ['flags', 'analytics', 'teams', 'audit'],
    envVarName: 'LEAD_PASSKEY_MEDIA',
    badgeColor: 'border-sky-500/40 text-sky-300 bg-sky-950/40'
  },
  {
    id: 'org-faculty',
    name: 'Faculty Advisory Desk',
    role: 'Institutional Compliance & Academic Advisory',
    department: 'Department of Computer Science & Engineering, SIST',
    pipelineName: 'Institutional Compliance, Academic Sanction & Audit',
    pipelineDescription: 'Official institutional review, compliance logging, department reporting, and university administrative filings.',
    allowedTabs: ['analytics', 'teams', 'judges', 'sponsors', 'audit'],
    envVarName: 'LEAD_PASSKEY_FACULTY',
    badgeColor: 'border-cyan-500/40 text-cyan-300 bg-cyan-950/40'
  }
];

export function canAccessTab(allowedTabs: AdminTab[], tab: AdminTab): boolean {
  return allowedTabs.includes(tab);
}
