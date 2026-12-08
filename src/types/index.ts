export interface WaitlistEntry {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  institution: string;
  college?: string;
  collegeRegNo?: string;
  yearOfStudy: string;
  department: string;
  departmentAndCourse?: string;
  previousHackathonExperience?: 'Yes' | 'No';
  preferredTrack: string;
  portfolioUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  meetupProfileUrl?: string;
  meetupMemberId?: string;
  meetupRsvpVerified?: boolean;
  awsBuilderCenterUrl?: string;
  awsBuilderId?: string;
  step2Completed?: boolean;
  step2CompletedAt?: string;
  driveFolderId?: string;
  driveFolderUrl?: string;
  teamStatus?: string;
  teamCode?: string;
  experienceLevel?: string;
  tShirtSize?: string;
  motivation?: string;
  status?: 'pending' | 'reviewed' | 'shortlisted' | 'waitlisted' | 'rejected';
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
}

export interface SponsorInquiry {
  id: string;
  companyName: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone?: string;
  interestedTier: 'title' | 'powered_by' | 'gold' | 'track' | 'in_kind' | 'custom';
  customRequirements?: string;
  status: 'new' | 'contacted' | 'negotiation' | 'confirmed' | 'archived';
  createdAt: string;
}

export interface FeatureFlags {
  registrationOpen: boolean;
  prizePoolConfirmed: boolean;
  demoSandboxMode: boolean;
  announcementBanner: string;
  registrationDeadline: string;
  leaderboardPublished?: boolean;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  organizerName: string;
  action: string;
  details: string;
}

export interface NotificationLog {
  id: string;
  to: string;
  subject: string;
  template: string;
  status: 'DELIVERED' | 'SIMULATED' | 'FAILED' | 'SUPPRESSED_DUPLICATE';
  messageId?: string;
  attempts: number;
  idempotencyKey?: string;
  error?: string;
  timestamp: string;
}

export interface EmailPayload {
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
  template?: string;
  idempotencyKey?: string;
}
