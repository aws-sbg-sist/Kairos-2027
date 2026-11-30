import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Organizing Committee & Leads | KAIROS 2027',
  description: 'Meet the student architects and organizers behind KAIROS 2027 from AWS Student Builder Group SIST.',
  alternates: { canonical: '/members' },
  openGraph: {
    title: 'Organizing Committee & Leads | KAIROS 2027',
    description: 'Meet the student architects and organizers behind KAIROS 2027 from AWS Student Builder Group SIST.',
    url: '/members',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Organizing Committee - KAIROS 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Organizing Committee & Leads | KAIROS 2027',
    description: 'Meet the organizers behind KAIROS 2027 from AWS Student Builder Group SIST.',
    images: ['/assets/og-image.png'],
  },
};

export default function MembersLayout({ children }: { children: React.ReactNode }) {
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
        'name': 'Organizing Committee',
        'item': 'https://www.kairos2027.in/members',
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
