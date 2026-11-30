import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AWS Cloud Resources & Starter Kits | KAIROS 2027',
  description: 'AWS Cloud Quest tournaments, Bedrock generative AI starter kits, and serverless prototypes for KAIROS 2027 builders.',
  alternates: { canonical: '/resources' },
  openGraph: {
    title: 'AWS Cloud Resources & Starter Kits | KAIROS 2027',
    description: 'AWS Cloud Quest tournaments, Amazon Bedrock starter kits, and architecture blueprints for KAIROS 2027 hackathon builders.',
    url: '/resources',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Builder Resources - KAIROS 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AWS Cloud Resources & Starter Kits | KAIROS 2027',
    description: 'Cloud Quest tournaments, Bedrock kits, and serverless prototypes for KAIROS 2027.',
    images: ['/assets/og-image.png'],
  },
};

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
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
        'name': 'Resources & Starter Kits',
        'item': 'https://www.kairos2027.in/resources',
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
