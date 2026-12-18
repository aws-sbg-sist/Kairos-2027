import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';
import { KONFHUB_REGISTRATION_URL } from '@/lib/config';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Register via KonfHub | KAIROS 2027 48hr Hackathon Chennai',
  description:
    'Register for KAIROS 2027 (Jan 22–24, 2027) at Sathyabama IST, Chennai exclusively through KonfHub, our Official Registration Partner.',
  keywords: [
    'register KAIROS 2027 KonfHub',
    'KonfHub KAIROS 2027',
    'Chennai hackathon 2027',
    'January 2027 hackathon Chennai',
    'Tamil Nadu college hackathon',
    '48 hours hackathon Chennai',
    'Sathyabama AWS hackathon',
  ],
  alternates: { canonical: `${siteUrl}/register` },
  ...buildShareMetadata({
    path: '/register',
    title: 'Register via KonfHub — KAIROS 2027 48hr Hackathon Chennai',
    description: 'Official registration for KAIROS 2027 (Jan 22–24, 2027) at Sathyabama IST, Chennai runs exclusively on KonfHub.',
    alt: 'Register via KonfHub - KAIROS 2027 Chennai 48-Hour Hackathon',
  }),
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Register for KAIROS 2027 on KonfHub',
    description:
      'Complete official team and participant registration for KAIROS 2027 exclusively via KonfHub.',
    totalTime: 'PT2M',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Register on KonfHub',
        text: 'Visit the official KonfHub portal at https://konfhub.com/kairos-2027 to register for KAIROS 2027.',
        url: KONFHUB_REGISTRATION_URL,
      },
    ],
  };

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
        name: 'Register via KonfHub',
        item: `${siteUrl}/register`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
