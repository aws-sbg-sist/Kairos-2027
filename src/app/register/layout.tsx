import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Register Interest | KAIROS 2027 48hr Hackathon Tamil Nadu',
  description:
    'Register your interest for KAIROS 2027 (Jan 22–24, 2027) in Chennai, Tamil Nadu at Sathyabama IST and join the WhatsApp group in Step 3 to receive further updates and instructions.',
  keywords: [
    'register interest KAIROS 2027',
    'Chennai hackathon 2027',
    'upcoming Chennai hackathon',
    'January 2027 hackathon Chennai',
    'Tamil Nadu college hackathon',
    '48 hours hackathon Chennai',
    'Sathyabama AWS hackathon',
  ],
  alternates: { canonical: `${siteUrl}/register` },
  ...buildShareMetadata({
    path: '/register',
    title: 'Register Your Interest — KAIROS 2027 48hr Hackathon Chennai',
    description: 'Register your interest for KAIROS 2027 (Jan 22–24, 2027) at Sathyabama IST, Chennai and join the WhatsApp group in Step 3 for further updates and instructions.',
    alt: 'Register Interest - KAIROS 2027 Chennai 48-Hour Hackathon',
  }),
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Register Your Interest for KAIROS 2027 in Chennai',
    description:
      'Step-by-step interest submission, AWS SBG SIST Meetup RSVP, AWS Builder ID setup, and Step 3 WhatsApp onboarding for KAIROS 2027.',
    totalTime: 'PT5M',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Register Your Interest',
        text: 'Enter your name, year of study, college, department and course, prior hackathon experience, email, and phone number.',
        url: `${siteUrl}/register`,
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Join Meetup.com & Create AWS Builder ID',
        text: 'Join the official AWS Student Builder Group SIST chapter on Meetup and create your AWS Builder ID via the official invite link.',
        url: `${siteUrl}/register`,
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Join WhatsApp Group in Step 3',
        text: 'Join the official KAIROS 2027 WhatsApp group in Step 3 to receive further updates and instructions.',
        url: `${siteUrl}/register`,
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
        name: 'Register Interest',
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
