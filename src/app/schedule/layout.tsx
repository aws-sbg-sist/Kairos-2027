import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '48-Hour Schedule & Checkpoints | KAIROS 2027',
  description: 'Hour-by-hour timetable, Online Round deadlines, technical checkpoints, meals, and bus dispersal at Sathyabama Indoor Stadium.',
  alternates: { canonical: '/schedule' },
  openGraph: {
    title: '48-Hour Schedule & Checkpoints | KAIROS 2027',
    description: '48-hour timetable, submission deadlines, technical evaluation gates, and bus transit schedules for KAIROS 2027.',
    url: '/schedule',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: '48-Hour Schedule - KAIROS 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '48-Hour Schedule & Checkpoints | KAIROS 2027',
    description: '48-hour timetable, evaluation checkpoints, and transit schedules for KAIROS 2027.',
    images: ['/assets/og-image.png'],
  },
};

export default function ScheduleLayout({ children }: { children: React.ReactNode }) {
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
        'name': 'Schedule & Timeline',
        'item': 'https://www.kairos2027.in/schedule',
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
