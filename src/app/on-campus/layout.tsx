import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'On-Campus Logistics & Venue Guide | KAIROS 2027',
  description: 'Complete on-campus logistics, venue maps, campus transit buses, security, and complimentary meal schedules at Sathyabama Indoor Stadium.',
  alternates: { canonical: '/on-campus' },
  openGraph: {
    title: 'On-Campus Logistics & Venue Guide | KAIROS 2027',
    description: 'Venue maps, transport schedules, 7 complimentary meals, power & high-speed Wi-Fi, and 24/7 security at Sathyabama Indoor Stadium.',
    url: '/on-campus',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'On-Campus Logistics - KAIROS 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'On-Campus Logistics & Venue Guide | KAIROS 2027',
    description: 'Venue maps, transport buses, complimentary meals, and security at Sathyabama Indoor Stadium.',
    images: ['/assets/og-image.png'],
  },
};

export default function OnCampusLayout({ children }: { children: React.ReactNode }) {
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
        'name': 'On-Campus Logistics',
        'item': 'https://www.kairos2027.in/on-campus',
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
