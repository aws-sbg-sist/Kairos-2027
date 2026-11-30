import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Live Stage & Non-Stop Schedule | KAIROS 2027',
  description: 'Live arena telemetry, non-stop hackathon schedule, real-time code commits, and stage broadcasts for KAIROS 2027.',
  alternates: { canonical: '/stage' },
  openGraph: {
    title: 'Live Stage & Non-Stop Schedule | KAIROS 2027',
    description: 'Watch live broadcasts, real-time arena telemetry, checkpoint announcements, and team presentations at KAIROS 2027.',
    url: '/stage',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Live Stage Broadcast - KAIROS 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Live Stage & Non-Stop Schedule | KAIROS 2027',
    description: 'Live arena telemetry and stage broadcasts for KAIROS 2027.',
    images: ['/assets/og-image.png'],
  },
};

export default function StageLayout({ children }: { children: React.ReactNode }) {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://www.kairos2027.in',
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Live Stage',
        'item': 'https://www.kairos2027.in/stage',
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
