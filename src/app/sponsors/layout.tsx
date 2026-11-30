import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Corporate Sponsorship & Partnerships | KAIROS 2027',
  description: 'Download the official KAIROS 2027 Sponsorship Prospectus. Title Presenting, Co-Powered, Gold, and Track partner opportunities.',
  alternates: { canonical: '/sponsors' },
  openGraph: {
    title: 'Corporate Sponsorship & Partnerships | KAIROS 2027',
    description: 'Partner with India’s elite student builders. Title Presenting, Co-Powered, Gold, and Track partner opportunities.',
    url: '/sponsors',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Sponsorship Opportunities - KAIROS 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Corporate Sponsorship & Partnerships | KAIROS 2027',
    description: 'Download the official KAIROS 2027 Sponsorship Prospectus.',
    images: ['/assets/og-image.png'],
  },
};

export default function SponsorsLayout({ children }: { children: React.ReactNode }) {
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
        'name': 'Sponsors & Partnerships',
        'item': 'https://www.kairos2027.in/sponsors',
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
