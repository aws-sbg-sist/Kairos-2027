import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Sponsors & Partnerships | KAIROS 2027 National Student Hackathon',
  description:
    'Confirmed official sponsor ElevenLabs, Official Registration Partner KonfHub, Official Ecosystem Partner PROXC, Official Platform Partner GeeksforGeeks, Official Media Partner Eventopia.in, and corporate partnership tiers for KAIROS 2027 at Sathyabama IST, Chennai (75 finalist teams, 225–375 expected builders).',
  alternates: { canonical: `${siteUrl}/sponsors` },
  ...buildShareMetadata({
    path: '/sponsors',
    title: 'Sponsors & Partnerships — KAIROS 2027 Chennai',
    description: 'Confirmed official sponsor ElevenLabs, registration partner KonfHub, ecosystem partner PROXC, platform partner GeeksforGeeks, media partner Eventopia.in & corporate sponsorship tiers.',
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
        item: `${siteUrl}/`,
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
