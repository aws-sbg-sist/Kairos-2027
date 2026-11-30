import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '15 Official Problem Statements | KAIROS 2027',
  description: 'Explore 15 official 48-hour hackathon problem statements across five KAIROS 2027 tracks, with full briefs and evaluation criteria.',
  alternates: { canonical: '/tracks' },
  openGraph: {
    title: '15 Official Problem Statements | KAIROS 2027',
    description: 'Explore official 48-hour hackathon problem statements across 5 tracks: Agentic AI, Cloud-Native, Edge IoT, FinTech, and Open Innovation. More problem statements releasing on Dec 31st with special evaluation value.',
    url: '/tracks',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: '15 Problem Statements - KAIROS 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '15 Official Problem Statements | KAIROS 2027',
    description: 'Explore 15 official 48-hour hackathon problem statements across five tracks.',
    images: ['/assets/og-image.png'],
  },
};

export default function TracksLayout({ children }: { children: React.ReactNode }) {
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
        'name': 'Tracks',
        'item': 'https://www.kairos2027.in/tracks',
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
