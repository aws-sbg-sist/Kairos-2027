import type { Metadata, Viewport } from 'next';
import './globals.css';
import { KairosChatbot } from '@/components/chatbot/KairosChatbot';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { KeyboardShortcutsModal } from '@/components/modals/KeyboardShortcutsModal';
import { MobileFloatingBar } from '@/components/navigation/MobileFloatingBar';
import { MagneticGlowCursor } from '@/components/effects/MagneticGlowCursor';

import { getSiteUrl } from '@/lib/site';

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: {
    default: 'KAIROS 2027 — Upcoming 48-Hour Mega Hackathon in Chennai, Tamil Nadu',
    template: '%s',
  },
  description:
    'Register free for KAIROS 2027, an upcoming 48-hour national mega hackathon on January 22–24, 2027 in Chennai, Tamil Nadu at Sathyabama IST. 5 AWS Cloud & AI tracks.',
  keywords: [
    'KAIROS 2027',
    'KAIROS Hackathon',
    'upcoming hackathon',
    'upcoming hackathon 2027',
    'upcoming hackathon in India',
    'upcoming hackathon in Chennai',
    'upcoming hackathon in Tamil Nadu',
    '2027 hackathon',
    'hackathon 2027',
    'January hackathon',
    'January 2027 hackathon',
    'Jan 2027 hackathon',
    'Tamil Nadu hackathon',
    'Tamilnadu hackathon',
    'hackathon in Tamil Nadu',
    'Chennai hackathon',
    'hackathon in Chennai',
    '48 hours hackathon',
    '48 hour hackathon',
    '48hr hackathon',
    '48-hour hackathon',
    'mega hackathon',
    'mega hackathon 2027',
    'national mega hackathon India',
    'college hackathon Chennai',
    'student hackathon Tamil Nadu',
    'engineering hackathon 2027',
    'free hackathon registration',
    'Sathyabama hackathon',
    'Sathyabama IST hackathon',
    'OMR Chennai hackathon',
    'AWS Student Builder Group SIST',
    'AWS Cloud hackathon India',
    'Agentic AI hackathon',
    'Generative AI hackathon India',
    'Cloud-Native Distributed Systems hackathon',
    'Edge IoT Clean Energy hackathon',
    'FinTech Cryptography hackathon'
  ],
  authors: [{ name: 'AWS Student Builder Group — SIST Chapter' }],
  creator: 'AWS Student Builder Group — SIST Chapter',
  publisher: 'Sathyabama Institute of Science and Technology',
  category: 'technology',
  metadataBase: new URL(getSiteUrl()),
  alternates: {
    canonical: `${siteUrl}/`,
    languages: {
      'en-IN': `${siteUrl}/`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'KAIROS 2027 — Upcoming 48-Hour Mega Hackathon in Chennai, Tamil Nadu (Jan 2027)',
    description: '48 Hours Non-Stop · January 22–24, 2027 · Top 75 National Finalist Teams · 5 AWS Cloud & AI Tracks · Sathyabama Indoor Stadium, Chennai, Tamil Nadu.',
    url: '/',
    siteName: 'KAIROS 2027 Hackathon',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/assets/kairos-hero-banner.png?v=2027',
        width: 1200,
        height: 630,
        alt: 'KAIROS 2027 — Upcoming 48-Hour Mega Hackathon in Chennai, Tamil Nadu (January 22–24, 2027)',
      },
      {
        url: '/opengraph-image.png?v=2027',
        width: 1200,
        height: 630,
        alt: 'KAIROS 2027 — Upcoming 48-Hour Mega Hackathon in Chennai, Tamil Nadu',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KAIROS 2027 — Upcoming 48-Hour Mega Hackathon | Chennai, Tamil Nadu (Jan 2027)',
    description: '48 Hours Non-Stop · January 22–24, 2027 · 5 AWS Cloud & AI Tracks · Teams of 3–5 · Sathyabama Indoor Stadium, Chennai.',
    images: ['/assets/kairos-hero-banner.png?v=2027'],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
  },
  other: {
    'geo.region': 'IN-TN',
    'geo.placename': 'Chennai, Tamil Nadu, India',
    'geo.position': '12.8731;80.2209',
    'ICBM': '12.8731, 80.2209',
    'distribution': 'Global',
    'coverage': 'India',
    'language': 'English',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/assets/kairos-hourglass.png', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/assets/kairos-hourglass.png',
  },
};

const hackathonJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  '@id': `${siteUrl}/#hackathon`,
  name: 'KAIROS 2027 — 48-Hour National Mega Hackathon in Chennai, Tamil Nadu',
  alternateName: [
    'KAIROS Hackathon 2027',
    'KAIROS January 2027 Hackathon',
    'KAIROS 48 Hours Mega Hackathon Chennai',
    'Sathyabama 48-Hour AWS Hackathon Tamil Nadu',
  ],
  url: siteUrl,
  inLanguage: 'en-IN',
  description: 'KAIROS 2027 is an upcoming national 48-hour mega hackathon on AWS Cloud held January 22–24, 2027 at Sathyabama Institute of Science and Technology, Chennai, Tamil Nadu. Teams of 3–5 engineering builders qualify via an Online Round across 5 tracks including Agentic AI, Cloud-Native Systems, Edge IoT, FinTech, and Open Innovation.',
  keywords: 'upcoming hackathon, 2027 hackathon, january hackathon, tamilnadu hackathon, tamil nadu hackathon, chennai hackathon, 48 hours hackathon, mega hackathon, AWS hackathon, Sathyabama hackathon',
  startDate: '2027-01-22T09:30:00+05:30',
  endDate: '2027-01-24T17:00:00+05:30',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/MixedEventAttendanceMode',
  isAccessibleForFree: true,
  image: [
    `${siteUrl}/assets/kairos-hero-banner.png?v=2027`,
    `${siteUrl}/opengraph-image.png?v=2027`,
  ],
  location: [
    {
      '@type': 'Place',
      name: 'Indoor Stadium, Sathyabama Institute of Science and Technology',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Jeppiaar Nagar, Rajiv Gandhi Salai (OMR)',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600119',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 12.8731,
        longitude: 80.2209,
      },
    },
    {
      '@type': 'VirtualLocation',
      name: 'KAIROS 2027 Phase 1 Online Round & Interest Registration Portal',
      url: `${siteUrl}/register`,
    },
  ],
  subEvent: [
    {
      '@type': 'Event',
      name: 'Phase 1: Online Round Qualifier (Dec 2026 – Jan 4, 2027)',
      startDate: '2026-12-05T00:00:00+05:30',
      endDate: '2027-01-04T23:59:59+05:30',
      eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
      location: {
        '@type': 'VirtualLocation',
        url: `${siteUrl}/register`,
      },
    },
    {
      '@type': 'Event',
      name: 'Phase 2: Offline 48-Hour Mega Hackathon Grand Finale in Chennai',
      startDate: '2027-01-22T09:30:00+05:30',
      endDate: '2027-01-24T17:00:00+05:30',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
        '@type': 'Place',
        name: 'Indoor Stadium, Sathyabama Institute of Science and Technology, Chennai',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Chennai',
          addressRegion: 'Tamil Nadu',
          postalCode: '600119',
          addressCountry: 'IN',
        },
      },
    },
  ],
  audience: {
    '@type': 'Audience',
    audienceType: 'Undergraduate and postgraduate engineering and technology students across Tamil Nadu and India (teams of 3 to 5 builders)',
  },
  offers: {
    '@type': 'Offer',
    name: 'Free National Hackathon Registration & Online Round Qualifier Entry',
    price: '0',
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    validFrom: '2026-12-05T00:00:00+05:30',
    validThrough: '2027-01-04T23:59:59+05:30',
    url: `${siteUrl}/register`,
    description: 'Free national individual interest registration and Online Round qualification toward the January 22–24, 2027 Chennai 48-hour finale.',
  },
  organizer: {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'AWS Student Builder Group — SIST Chapter',
    url: siteUrl,
    logo: `${siteUrl}/assets/kairos-hourglass.png`,
    sameAs: [
      'https://www.instagram.com/aws_sbg_sist',
      'https://www.linkedin.com/company/107990279',
      'https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/',
    ],
    parentOrganization: {
      '@type': 'CollegeOrUniversity',
      name: 'Sathyabama Institute of Science and Technology',
      url: 'https://www.sathyabama.ac.in',
      sameAs: [
        'https://en.wikipedia.org/wiki/Sathyabama_Institute_of_Science_and_Technology',
        'https://www.linkedin.com/school/sathyabama-institute-of-science-and-technology',
      ],
    },
  },
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['#hero-headline', '#hero-description', '#faq', '.speakable-answer'],
  },
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: 'KAIROS 2027 — 48-Hour AWS Mega Hackathon Chennai',
  alternateName: 'KAIROS 2027 Tamil Nadu Hackathon',
  url: siteUrl,
  inLanguage: 'en-IN',
  publisher: {
    '@id': `${siteUrl}/#organization`,
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: 'AWS Student Builder Group — SIST Chapter',
  alternateName: 'AWS SBG SIST',
  url: siteUrl,
  logo: `${siteUrl}/assets/kairos-hourglass.png`,
  email: 'sistawscc@gmail.com',
  telephone: '+91 6381801640',
  areaServed: ['Chennai', 'Tamil Nadu', 'India'],
  knowsAbout: [
    'AWS Cloud Computing',
    'Agentic AI',
    'Generative AI',
    'Distributed Systems',
    'Edge IoT',
    'FinTech',
    '48-Hour Hackathons',
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jeppiaar Nagar, Rajiv Gandhi Salai (OMR)',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    postalCode: '600119',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.instagram.com/aws_sbg_sist',
    'https://www.linkedin.com/company/107990279',
    'https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/',
  ],
  parentOrganization: {
    '@type': 'CollegeOrUniversity',
    name: 'Sathyabama Institute of Science and Technology',
    url: 'https://www.sathyabama.ac.in',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="cyber" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hackathonJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="bg-aws-canvas text-aws-snow font-sans antialiased min-h-screen ambient-cosmic-bg selection:bg-cyber-magenta/40 selection:text-white">
        <ThemeProvider>
          {/* Atmospheric Film Grain Texture */}
          <div className="kairos-grain-overlay" aria-hidden="true" />
          {/* WCAG 2.4.1 Accessible Skip Navigation */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[999] px-4 py-2 bg-gradient-to-r from-purple-700 to-purple-900 text-white font-bold rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-white transition"
          >
            Skip to main content
          </a>
          {children}
          {/* Theme-Matched Kairos Chrono-Reticle Custom Cursor & Quantum Trail */}
          <MagneticGlowCursor />
          {/* Global Mobile Quick Registration Dock & Keyboard Shortcuts HUD */}
          <MobileFloatingBar />
          <KeyboardShortcutsModal />
          {/* Floating Kairos AI Chatbot */}
          <KairosChatbot />
        </ThemeProvider>
      </body>
    </html>
  );
}
