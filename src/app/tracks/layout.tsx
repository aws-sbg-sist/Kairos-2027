import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: '5 Tracks & 15 Challenges | KAIROS 2027 Chennai Hackathon',
  description:
    'Explore 15 problem statements across 5 AWS Cloud & AI tracks for KAIROS 2027, an upcoming January 48-hour mega hackathon in Chennai, Tamil Nadu.',
  keywords: [
    'hackathon problem statements 2027',
    'KAIROS 2027 tracks',
    'AI hackathon challenges Chennai',
    'Tamil Nadu hackathon themes',
    '48 hour hackathon problem statements',
    'AWS Bedrock hackathon challenges',
    'Open Innovation hackathon India',
  ],
  alternates: { canonical: `${siteUrl}/tracks` },
  ...buildShareMetadata({
    path: '/tracks',
    title: '5 Tracks & 15 Challenges — KAIROS 2027 Chennai',
    description: 'Explore 15 problem statements across Agentic AI, Cloud-Native, Edge IoT, FinTech & Open Innovation.',
    alt: '5 Tracks & 15 Problem Statements - KAIROS 2027 Chennai Hackathon',
  }),
};

export default function TracksLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
