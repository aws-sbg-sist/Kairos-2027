import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Tracks & Two-Stage Format | KAIROS 2027 National Student Hackathon',
  description:
    'KAIROS 2027 features two competition stages: Phase 1 Online Round (Open Innovation — Software, Hardware & Hybrid) and Phase 2 Offline Grand Finale with multiple tracks revealed in person in Chennai.',
  alternates: { canonical: `${siteUrl}/tracks` },
  ...buildShareMetadata({
    path: '/tracks',
    title: 'Tracks & Two-Stage Format — KAIROS 2027 Chennai',
    description:
      'Phase 1 Online Open Innovation (Software, Hardware & Hybrid) → Phase 2 Offline multiple tracks revealed in person.',
    alt: 'KAIROS 2027 Two-Stage Competition Format & Tracks',
  }),
};

export default function TracksLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
