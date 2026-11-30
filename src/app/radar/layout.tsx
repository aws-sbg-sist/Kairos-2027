import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Builder Radar & Squad Matchmaking | KAIROS 2027',
  description: 'Solo or duo builder? Broadcast your stack and find teammates to form a 3 to 6 member squad for KAIROS 2027.',
  alternates: { canonical: '/radar' },
  openGraph: {
    title: 'Builder Radar & Squad Matchmaking | KAIROS 2027',
    description: 'Find complementary teammates, connect across colleges, and assemble a 3 to 6 member engineering squad for KAIROS 2027.',
    url: '/radar',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Builder Radar - KAIROS 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Builder Radar & Squad Matchmaking | KAIROS 2027',
    description: 'Broadcast your stack and find teammates for KAIROS 2027.',
    images: ['/assets/og-image.png'],
  },
};

export default function RadarLayout({ children }: { children: React.ReactNode }) {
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
        'name': 'Builder Radar',
        'item': 'https://www.kairos2027.in/radar',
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
