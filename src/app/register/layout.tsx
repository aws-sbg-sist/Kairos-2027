import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Register Interest | KAIROS 2027 AWS Cloud Hackathon',
  description:
    'Submit your individual interest registration for KAIROS 2027, complete your AWS SBG SIST Meetup RSVP and AWS Builder ID setup, and join the official community.',
  alternates: { canonical: '/register' },
  openGraph: {
    title: 'Register Interest | KAIROS 2027 AWS Cloud Hackathon',
    description:
      'Individual interest registration for KAIROS 2027 at Sathyabama IST, Chennai. Complete community onboarding and prepare for the Online Round.',
    url: '/register',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Register Interest - KAIROS 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Register Interest | KAIROS 2027 AWS Cloud Hackathon',
    description:
      'Individual interest registration for KAIROS 2027 at Sathyabama IST, Chennai.',
    images: ['/assets/og-image.png'],
  },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Register Interest for KAIROS 2027 AWS Hackathon',
    description:
      'Step-by-step individual interest registration, Meetup RSVP, AWS Builder ID setup, and official community onboarding for KAIROS 2027.',
    totalTime: 'PT5M',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Submit Individual Details',
        text: 'Enter your name, year of study, college, department and course, prior hackathon experience, email, and phone number.',
        url: 'https://www.kairos2027.in/register',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Register on Meetup.com & Create AWS Builder ID',
        text: 'Join the official AWS Student Builder Group SIST chapter on Meetup and create your AWS Builder ID via the official invite link.',
        url: 'https://www.kairos2027.in/register',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Join Official WhatsApp Community',
        text: 'Receive access to the official KAIROS 2027 WhatsApp announcement group for upcoming Online Round details.',
        url: 'https://www.kairos2027.in/register',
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
        item: 'https://www.kairos2027.in',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Register Interest',
        item: 'https://www.kairos2027.in/register',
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
