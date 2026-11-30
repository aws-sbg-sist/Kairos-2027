import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Live Leaderboard & Track Standings | KAIROS 2027',
  description: 'Real-time scores, track standings, jury evaluation points, and squad rankings for KAIROS 2027.',
  alternates: { canonical: '/leaderboard' },
  openGraph: {
    title: 'Live Leaderboard & Track Standings | KAIROS 2027',
    description: 'Track real-time scores, jury checkpoint points, and standings across all 5 technical tracks at KAIROS 2027.',
    url: '/leaderboard',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Live Leaderboard - KAIROS 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Live Leaderboard & Track Standings | KAIROS 2027',
    description: 'Real-time scores, track standings, and rankings for KAIROS 2027.',
    images: ['/assets/og-image.png'],
  },
};

export default function LeaderboardLayout({ children }: { children: React.ReactNode }) {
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
        'name': 'Leaderboard',
        'item': 'https://www.kairos2027.in/leaderboard',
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
