import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Sponsors & Partnerships — KAIROS 2027 | 48-Hour Hackathon Chennai',
  description:
    'Explore confirmed KAIROS 2027 sponsor ElevenLabs ($22–$897 per person in AI voice rewards & coupons) and corporate partnership opportunities reaching 2,000+ engineering applicants across India.',
  keywords: [
    'KAIROS 2027 sponsors',
    'ElevenLabs KAIROS 2027',
    'sponsor hackathon Chennai 2027',
    'Tamil Nadu mega hackathon sponsorship',
    'KAIROS 2027 sponsorship prospectus',
    'college tech event sponsor India',
  ],
  alternates: { canonical: `${siteUrl}/sponsors` },
  ...buildShareMetadata({
    path: '/sponsors',
    title: 'Sponsors & Partnerships — KAIROS 2027 Chennai',
    description: 'Confirmed sponsor ElevenLabs rewards ($22–$897/person) plus enterprise sponsorship opportunities at KAIROS 2027 (Jan 22–24, 2027) in Chennai.',
    alt: 'Confirmed Sponsors & Partnership Opportunities - KAIROS 2027 Chennai Hackathon',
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
