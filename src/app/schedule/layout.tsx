import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Schedule & 48-Hour Clock (Jan 22–24, 2027) | KAIROS 2027',
  description:
    'Full KAIROS 2027 schedule in Asia/Kolkata (IST): registration opened Dec 5, 2026; Online Round cutoff Jan 5, 2027 (11:59 PM IST); check-in Jan 22 (9:30 AM IST); 48-hour competition clock; and valedictory.',
  alternates: { canonical: `${siteUrl}/schedule` },
  ...buildShareMetadata({
    path: '/schedule',
    title: 'Schedule & 48-Hour Clock — KAIROS 2027 Chennai',
    description: 'Check-in Jan 22 (9:30 AM IST), 48-hour clock 12:15 PM–12:15 PM IST & valedictory ceremony.',
    alt: 'KAIROS 2027 Schedule & 48-Hour Clock - Sathyabama Indoor Stadium, Chennai',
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
        item: `${siteUrl}/`,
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
