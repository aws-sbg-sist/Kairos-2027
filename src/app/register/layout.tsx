import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Register Free | KAIROS 2027 48hr Hackathon Tamil Nadu',
  description:
    'Register free for KAIROS 2027, an upcoming 48-hour Jan 22–24, 2027 mega hackathon in Chennai, Tamil Nadu at Sathyabama IST for college builders.',
  keywords: [
    'register hackathon 2027',
    'free hackathon registration India',
    'upcoming Chennai hackathon registration',
    'January 2027 hackathon registration',
    'Tamil Nadu college hackathon signup',
    '48 hours hackathon Chennai register',
    'Sathyabama AWS hackathon registration',
  ],
  alternates: { canonical: `${siteUrl}/register` },
  ...buildShareMetadata({
    path: '/register',
    title: 'Register Free — KAIROS 2027 48hr Hackathon Chennai',
    description: 'Register free for KAIROS 2027 (Jan 22–24, 2027) at Sathyabama IST, Chennai. Teams of 3–5 builders.',
    alt: 'Register Interest - KAIROS 2027 Chennai 48-Hour Hackathon',
  }),
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Register for KAIROS 2027 48-Hour Mega Hackathon in Chennai',
    description:
      'Step-by-step free individual interest registration, AWS SBG SIST Meetup RSVP, AWS Builder ID setup, and WhatsApp onboarding for KAIROS 2027.',
    totalTime: 'PT5M',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Submit Individual Details',
        text: 'Enter your name, year of study, college, department and course, prior hackathon experience, email, and phone number.',
        url: `${siteUrl}/register`,
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Register on Meetup.com & Create AWS Builder ID',
        text: 'Join the official AWS Student Builder Group SIST chapter on Meetup and create your AWS Builder ID via the official invite link.',
        url: `${siteUrl}/register`,
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Join Official WhatsApp Community',
        text: 'Receive access to the official KAIROS 2027 WhatsApp announcement group for upcoming Online Round and team formation details.',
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
