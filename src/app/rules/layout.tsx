import type { Metadata } from 'next';
import { FAQS } from '@/lib/config';
import { getSiteUrl } from '@/lib/site';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Rules & 100% IP Charter | KAIROS 2027 Hackathon Chennai',
  description:
    'Official rules, 3–5 builder team size, 100% student IP ownership, campus welfare & FAQs for KAIROS 2027 48hr hackathon in Chennai, Tamil Nadu.',
  keywords: [
    'Chennai hackathon rules 2027',
    'Tamil Nadu hackathon eligibility',
    '48 hour hackathon team size 3 to 5',
    'Sathyabama hackathon FAQs',
    'student hackathon IP ownership India',
  ],
  alternates: { canonical: `${siteUrl}/rules` },
  openGraph: {
    title: 'Rules, Eligibility & FAQs | KAIROS 2027 Chennai 48-Hour Hackathon',
    description:
      'Official eligibility, 3–5 member team guidelines, 100% student IP ownership, and full participant FAQs for KAIROS 2027 in Chennai, Tamil Nadu.',
    url: `${siteUrl}/rules`,
    type: 'website',
    images: [
      {
        url: '/opengraph-image.png?v=2027',
        width: 1200,
        height: 630,
        alt: 'Rules & Guidelines - KAIROS 2027 Chennai Hackathon',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rules, Eligibility & FAQs | KAIROS 2027 Chennai 48-Hour Hackathon',
    description: 'Official rules, 100% student IP ownership, and FAQs for KAIROS 2027 in Chennai.',
    images: ['/opengraph-image.png?v=2027'],
  },
};

export default function RulesLayout({ children }: { children: React.ReactNode }) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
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
        name: 'Rules & Governance',
        item: `${siteUrl}/rules`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
