import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Register Team | KAIROS 2027 AWS Cloud Hackathon',
  description: 'Register your 3 to 6 member engineering squad free for Round 0 & Round 1 of KAIROS 2027. Compete for national trophies, citations of merit, and industry mentorship.',
  alternates: { canonical: '/register' },
  openGraph: {
    title: 'Register Team | KAIROS 2027 AWS Cloud Hackathon',
    description: 'Free registration for Indian engineering undergraduates & postgraduates. Submit abstracts across 15 real-world enterprise problem statements.',
    url: '/register',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Register Team - KAIROS 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Register Team | KAIROS 2027 AWS Cloud Hackathon',
    description: 'Free registration for Indian engineering students. National trophies, citations of merit, and industry mentorship.',
    images: ['/assets/og-image.png'],
  },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    'name': 'How to Register for KAIROS 2027 AWS Hackathon',
    'description': 'Step-by-step registration and qualification process for engineering squads participating in KAIROS 2027.',
    'totalTime': 'PT15M',
    'estimatedCost': {
      '@type': 'MonetaryAmount',
      'currency': 'INR',
      'value': '0',
    },
    'step': [
      {
        '@type': 'HowToStep',
        'position': 1,
        'name': 'Create AWS Builder Profile & Meetup RSVP',
        'text': 'Join the official AWS Cloud Club at SIST on Meetup and ensure all team members have an active AWS Builder ID.',
        'url': 'https://www.kairos2027.in/register',
      },
      {
        '@type': 'HowToStep',
        'position': 2,
        'name': 'Assemble Engineering Squad',
        'text': 'Form a team of 3 to 6 builders across engineering disciplines or find teammates on the KAIROS Builder Radar.',
        'url': 'https://www.kairos2027.in/radar',
      },
      {
        '@type': 'HowToStep',
        'position': 3,
        'name': 'Select Track & Submit Round 0 Blueprint',
        'text': 'Select one of 15 problem statements across 5 tracks and submit your project abstract with cloud architecture blueprint free of cost.',
        'url': 'https://www.kairos2027.in/tracks',
      },
      {
        '@type': 'HowToStep',
        'position': 4,
        'name': 'Advance to Round 1 Technical Qualifier',
        'text': 'Shortlisted semi-finalist squads compete in the 72-hour virtual qualifier to earn an on-campus Grand Finale slot in Chennai.',
        'url': 'https://www.kairos2027.in/online-qualifier',
      },
    ],
  };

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
        'name': 'Register',
        'item': 'https://www.kairos2027.in/register',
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
