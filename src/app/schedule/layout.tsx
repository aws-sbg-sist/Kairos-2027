import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: '48-Hour Schedule (Jan 22–24, 2027) | KAIROS Tamil Nadu',
  description:
    'Hour-by-hour 48-hour hackathon schedule for Jan 22–24, 2027 at Sathyabama IST, Chennai: coding sprints, checkpoints, meals & shuttle transit.',
  keywords: [
    'January 2027 hackathon schedule',
    '48 hours hackathon timetable Chennai',
    'KAIROS 2027 schedule Jan 22 24',
    'Tamil Nadu 48hr hackathon agenda',
    'Sathyabama hackathon timings',
  ],
  alternates: { canonical: `${siteUrl}/schedule` },
  ...buildShareMetadata({
    path: '/schedule',
    title: '48-Hour Schedule (Jan 22–24) — KAIROS 2027',
    description: '48-hour hackathon timetable (Jan 22–24, 2027), Online Round cutoff, 3 checkpoints & Chennai shuttle timings.',
    alt: 'Offline 48hr Hackathon Schedule - KAIROS 2027 Chennai',
  }),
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
