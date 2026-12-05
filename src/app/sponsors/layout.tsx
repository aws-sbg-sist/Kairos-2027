import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Sponsor KAIROS 2027 — 48-Hour Hackathon Chennai India',
  description:
    'Partner with KAIROS 2027, a premier 48-hour national college hackathon in Chennai, Tamil Nadu reaching 2,000+ engineering applicants across India.',
  keywords: [
    'sponsor hackathon Chennai 2027',
    'Tamil Nadu mega hackathon sponsorship',
    'KAIROS 2027 sponsorship prospectus',
    'college tech event sponsor India',
  ],
  alternates: { canonical: `${siteUrl}/sponsors` },
  ...buildShareMetadata({
    path: '/sponsors',
    title: 'Sponsor KAIROS 2027 — Chennai 48hr Hackathon',
    description: 'Partner with 2,000+ student builders at KAIROS 2027 (Jan 22–24, 2027) at Sathyabama IST, Chennai.',
    alt: 'Sponsorship Opportunities - KAIROS 2027 Chennai Hackathon',
  }),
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
