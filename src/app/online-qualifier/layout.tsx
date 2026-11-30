import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Online Round Qualifier | KAIROS 2027',
  description: 'Submit your Online Round architecture design, system diagrams, and project abstract for KAIROS 2027 online qualification.',
  alternates: { canonical: '/online-qualifier' },
  openGraph: {
    title: 'Online Round Qualifier | KAIROS 2027',
    description: 'Online technical qualification round. Applicant squads compete for 100 on-campus finale slots.',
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
    title: 'Online Round Qualifier | KAIROS 2027',
    description: 'Online technical qualification for KAIROS 2027 squads.',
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
