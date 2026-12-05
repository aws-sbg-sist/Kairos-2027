import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: '48-Hour Hackathon Schedule (Jan 22–24, 2027) | KAIROS Chennai & Tamil Nadu',
  description:
    'Hour-by-hour 48-hour hackathon schedule for January 22–24, 2027 at Sathyabama IST, Chennai, Tamil Nadu. Includes checkpoints, coding sprints, meals, and shuttle transit.',
  keywords: [
    'January 2027 hackathon schedule',
    '48 hours hackathon timetable Chennai',
    'KAIROS 2027 schedule Jan 22 24',
    'Tamil Nadu 48hr hackathon agenda',
    'Sathyabama hackathon timings',
  ],
  alternates: { canonical: `${siteUrl}/schedule` },
  openGraph: {
    title: '48-Hour Hackathon Schedule (Jan 22–24, 2027) | KAIROS Chennai',
    description:
      'Tentative 48-hour hackathon timetable, Online Round deadlines, evaluation gates, and Chennai bus transit schedules for KAIROS 2027.',
    url: `${siteUrl}/schedule`,
    type: 'website',
    images: [
      {
        url: '/assets/kairos-hero-banner.png?v=2027',
        width: 1200,
        height: 630,
        alt: 'Offline 48hr Hackathon Schedule - KAIROS 2027 Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '48-Hour Hackathon Schedule (Jan 22–24, 2027) | KAIROS Chennai',
    description: 'Tentative 48-hour timetable and evaluation checkpoints for KAIROS 2027 in Chennai, Tamil Nadu.',
    images: ['/assets/kairos-hero-banner.png?v=2027'],
  },
};

export default function ScheduleLayout({ children }: { children: React.ReactNode }) {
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
        name: 'Schedule & Timeline',
        item: `${siteUrl}/schedule`,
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
