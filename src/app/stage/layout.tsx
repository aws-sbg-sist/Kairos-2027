import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Live Stage & Countdown | KAIROS 2027 48-Hour Chennai Hackathon',
  description:
    'Live countdown, arena announcements, and real-time GitHub commit telemetry for KAIROS 2027 (Jan 22–24, 2027) at Sathyabama IST, Chennai, Tamil Nadu.',
  alternates: { canonical: `${siteUrl}/stage` },
  openGraph: {
    title: 'Live Stage & Countdown | KAIROS 2027 Chennai Hackathon',
    description:
      'Watch live stage telemetry and the 48-hour hackathon countdown for KAIROS 2027 in Chennai, Tamil Nadu.',
    url: `${siteUrl}/stage`,
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Live Stage Broadcast - KAIROS 2027 Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Live Stage & Countdown | KAIROS 2027 Chennai Hackathon',
    description: 'Live countdown and arena telemetry for KAIROS 2027 in Chennai.',
    images: ['/assets/og-image.png'],
  },
};

export default function StageLayout({ children }: { children: React.ReactNode }) {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Live Stage',
        item: `${siteUrl}/stage`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
