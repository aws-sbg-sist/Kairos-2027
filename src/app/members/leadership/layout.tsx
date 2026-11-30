import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Organizing Leadership & Faculty Mentors | KAIROS 2027',
  description: 'Executive leadership, technical directors, and faculty mentors of AWS Student Builder Group SIST organizing KAIROS 2027.',
  alternates: { canonical: '/members/leadership' },
  openGraph: {
    title: 'Organizing Leadership & Faculty Mentors | KAIROS 2027',
    description: 'Executive leadership, technical directors, and faculty mentors of AWS Student Builder Group SIST organizing KAIROS 2027.',
    url: '/members/leadership',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Leadership Team - KAIROS 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Organizing Leadership & Faculty Mentors | KAIROS 2027',
    description: 'Executive leadership and faculty mentors organizing KAIROS 2027.',
    images: ['/assets/og-image.png'],
  },
};

export default function LeadershipLayout({ children }: { children: React.ReactNode }) {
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
        'name': 'Organizing Committee',
        'item': 'https://www.kairos2027.in/members',
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': 'Leadership & Faculty Mentors',
        'item': 'https://www.kairos2027.in/members/leadership',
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
