import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';
import { EVENT_CONFIG, KONFHUB_REGISTRATION_URL } from '@/lib/config';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Register on KonfHub | KAIROS 2027 National Student Hackathon',
  description:
    'Register for KAIROS 2027 on KonfHub. Online Round (Open Innovation): ₹400 per team, cutoff Jan 5, 2027 at 11:59 PM IST. Offline Grand Finale: ₹400 per person at Sathyabama IST, Chennai.',
  alternates: { canonical: `${siteUrl}/register` },
  ...buildShareMetadata({
    path: '/register',
    title: 'Register on KonfHub — KAIROS 2027 National Hackathon',
    description: 'Online Round: ₹400/team (cutoff Jan 5, 2027 11:59 PM IST) · Offline Finale: ₹400/person · Chennai.',
    alt: 'Register via KonfHub - KAIROS 2027 National Student Hackathon in Chennai',
  }),
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Register for KAIROS 2027',
    description:
      'Step-by-step registration guide for the two-stage KAIROS 2027 national student hackathon via KonfHub.',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Form an eligible team of 3–5 members',
        text: EVENT_CONFIG.eligibility,
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Register for the Online Round on KonfHub (₹400 per team)',
        text: 'Complete Online Round team registration exclusively at https://konfhub.com/kairos-2027 before January 5, 2027 at 11:59 PM IST.',
        url: KONFHUB_REGISTRATION_URL,
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Submit an Open Innovation proposal',
        text: 'Submit an original software, hardware, or hybrid solution proposal for Phase 1 qualification.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Offline Grand Finale confirmation (₹400 per person)',
        text: 'If selected among the 75 finalist teams, complete Offline Grand Finale registration (₹400 per person) and check in at Sathyabama Indoor Stadium, Chennai on January 22, 2027 at 9:30 AM IST.',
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
        item: `${siteUrl}/`,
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
