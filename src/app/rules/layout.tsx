import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Official Rules, Rubric & Guidelines | KAIROS 2027',
  description: 'Zero registration fee for Round 0 & Round 1, 100% student IP ownership, code authenticity, and evaluation rubrics for KAIROS 2027.',
  alternates: { canonical: '/rules' },
  openGraph: {
    title: 'Official Rules, Rubric & Guidelines | KAIROS 2027',
    description: 'Zero registration fee for Round 0 & Round 1, 100% student IP ownership, code authenticity, and evaluation rubrics for KAIROS 2027.',
    url: '/rules',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Rules & Guidelines - KAIROS 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Official Rules, Rubric & Guidelines | KAIROS 2027',
    description: 'Zero registration fee, 100% student IP ownership, and evaluation rubrics for KAIROS 2027.',
    images: ['/assets/og-image.png'],
  },
};

export default function RulesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
