import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Sponsor KAIROS 2027 — 48-Hour Mega Hackathon in Chennai, Tamil Nadu',
  description:
    'Partner with KAIROS 2027, a premier 48-hour national college hackathon in Chennai, Tamil Nadu reaching 2,000+ engineering applicants across India.',
  keywords: [
    'sponsor hackathon Chennai 2027',
    'Tamil Nadu mega hackathon sponsorship',
    'KAIROS 2027 sponsorship prospectus',
    'college tech event sponsor India',
  ],
  alternates: { canonical: `${siteUrl}/sponsors` },
  openGraph: {
    title: 'Sponsor KAIROS 2027 — 48-Hour Mega Hackathon Chennai',
    description:
      'Partner with 2,000+ student builders at KAIROS 2027 (Jan 22–24, 2027) at Sathyabama IST, Chennai, Tamil Nadu.',
    url: `${siteUrl}/sponsors`,
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Sponsorship Opportunities - KAIROS 2027 Chennai Hackathon',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sponsor KAIROS 2027 — 48-Hour Mega Hackathon Chennai',
    description: 'Download the official KAIROS 2027 Sponsorship Prospectus for Chennai & Tamil Nadu.',
    images: ['/assets/og-image.png'],
  },
};

export default function SponsorsLayout({ children }: { children: React.ReactNode }) {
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
        name: 'Sponsors & Partnerships',
        item: `${siteUrl}/sponsors`,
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
