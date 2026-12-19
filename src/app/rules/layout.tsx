import type { Metadata } from 'next';
import { FAQS } from '@/lib/config';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Rules, Fees, Eligibility & FAQ | KAIROS 2027 National Hackathon',
  description:
    'Official KAIROS 2027 rules, eligibility, 3–5 member teams, stage-specific fees (₹400/team online, ₹400/person offline), 100% student IP charter, 200-point rubric, and 24-question FAQ.',
  alternates: { canonical: `${siteUrl}/rules` },
  ...buildShareMetadata({
    path: '/rules',
    title: 'Rules, Fees, 100% IP & FAQs — KAIROS 2027',
    description: '3–5 member teams, ₹400/team online & ₹400/person offline fees, 100% student IP & complete FAQ.',
    alt: 'Rules, Eligibility & Complete FAQ - KAIROS 2027 National Student Hackathon',
  }),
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
        item: `${siteUrl}/`,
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
