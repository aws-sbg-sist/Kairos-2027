import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Builder Portal & Roster Gateway | KAIROS 2027',
  description: 'Participant portal for KAIROS 2027. Manage your team roster, verify teammates, and check submission status.',
  alternates: { canonical: '/portal' },
  robots: { index: false, follow: false },
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

