import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Open Innovation (Software & Hardware) | KAIROS 2027 Chennai Hackathon',
  description:
    'KAIROS 2027 features one unified problem statement: Open Innovation (Software & Hardware). Express any unique, original idea solving real-world problems in Chennai, Jan 22–24, 2027.',
  keywords: [
    'Open Innovation hackathon 2027',
    'software and hardware hackathon Chennai',
    'KAIROS 2027 problem statement',
    'AWS hackathon India',
    '48 hour hackathon Chennai',
    'AI IoT Robotics Open Innovation hackathon',
  ],
  alternates: { canonical: `${siteUrl}/tracks` },
  ...buildShareMetadata({
    path: '/tracks',
    title: 'Open Innovation (Software & Hardware) — KAIROS 2027 Chennai',
    description:
      'One unified problem statement welcoming any unique, original Software or Hardware solution to real-world problems.',
    alt: 'Open Innovation Software & Hardware - KAIROS 2027 Chennai Hackathon',
  }),
};

export default function TracksLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
