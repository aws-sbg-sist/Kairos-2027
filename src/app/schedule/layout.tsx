import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Offline 48hr Hackathon Schedule & Checkpoints | KAIROS 2027',
  description: 'Tentative hour-by-hour timetable, evaluation checkpoints, meals, and bus transit schedules for KAIROS 2027 at Sathyabama Indoor Stadium. Schedule is tentative and subject to change.',
  alternates: { canonical: '/schedule' },
  openGraph: {
    title: 'Offline 48hr Hackathon Schedule & Checkpoints | KAIROS 2027',
    description: 'Tentative 48-hour timetable, submission deadlines, technical evaluation gates, and transit schedules for KAIROS 2027. Subject to change.',
    url: '/schedule',
    type: 'website',
    images: [
      {
        url: '/assets/kairos-hero-banner.png?v=2027',
        width: 1200,
        height: 630,
        alt: 'Offline 48hr Hackathon Schedule - KAIROS 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Offline 48hr Hackathon Schedule & Checkpoints | KAIROS 2027',
    description: 'Tentative 48-hour timetable, evaluation checkpoints, and transit schedules for KAIROS 2027.',
    images: ['/assets/kairos-hero-banner.png?v=2027'],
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
