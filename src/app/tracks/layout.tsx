import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';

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
  openGraph: {
    title: '5 Tracks & 15 Problem Statements | KAIROS 2027 Chennai Hackathon',
    description:
      'Explore 15 official 48-hour hackathon challenges across Agentic AI, Cloud-Native, Edge IoT, FinTech, and Open Innovation for January 22–24, 2027 in Chennai, Tamil Nadu.',
    url: `${siteUrl}/tracks`,
    type: 'website',
    images: [
      {
        url: '/opengraph-image.png?v=2027',
        width: 1200,
        height: 630,
        alt: '5 Tracks & 15 Problem Statements - KAIROS 2027 Chennai Hackathon',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '5 Tracks & 15 Problem Statements | KAIROS 2027 Chennai Hackathon',
    description: 'Explore 15 official 48-hour hackathon problem statements across five AWS Cloud & AI tracks.',
    images: ['/opengraph-image.png?v=2027'],
  },
};

export default function TracksLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
