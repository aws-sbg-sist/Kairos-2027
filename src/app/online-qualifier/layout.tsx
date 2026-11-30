import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Round 1 Online Qualifier | KAIROS 2027',
  description: 'Submit your Round 1 architecture design, system diagrams, and project abstract for KAIROS 2027 online qualification.',
  alternates: { canonical: '/online-qualifier' },
  openGraph: {
    title: 'Round 1 Online Qualifier | KAIROS 2027',
    description: 'Virtual technical qualification round (Jan 02–04, 2027). Top 250 semi-finalist squads compete for on-campus finale slots.',
    url: '/online-qualifier',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Online Technical Qualifier - KAIROS 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Round 1 Online Qualifier | KAIROS 2027',
    description: 'Virtual technical qualification for KAIROS 2027 semi-finalists.',
    images: ['/assets/og-image.png'],
  },
};

export default function OnlineQualifierLayout({ children }: { children: React.ReactNode }) {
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
        'name': 'Online Qualifier',
        'item': 'https://www.kairos2027.in/online-qualifier',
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
