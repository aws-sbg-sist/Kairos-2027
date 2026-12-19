import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { KairosChatbot } from '@/components/chatbot/KairosChatbot';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { KeyboardShortcutsModal } from '@/components/modals/KeyboardShortcutsModal';
import { MobileFloatingBar } from '@/components/navigation/MobileFloatingBar';
import { MagneticGlowCursor } from '@/components/effects/MagneticGlowCursor';
import { GlobalAmbientBackdrop } from '@/components/animation/GlobalAmbientBackdrop';

import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';
import { EVENT_CONFIG } from '@/lib/config';

const ibmPlexSans = localFont({
  src: './fonts/ibm-plex-sans-latin.woff2',
  weight: '400 700',
  style: 'normal',
  variable: '--font-inter',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
});

const spaceGrotesk = localFont({
  src: './fonts/space-grotesk-latin.woff2',
  weight: '500 700',
  style: 'normal',
  variable: '--font-outfit',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

const jetbrainsMono = localFont({
  src: './fonts/jetbrains-mono-latin.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-mono',
  display: 'swap',
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
});

const plusJakartaSans = localFont({
  src: './fonts/plus-jakarta-sans-latin.woff2',
  weight: '500 700',
  style: 'normal',
  variable: '--font-ai',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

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
    default: 'KAIROS 2027 | National 48-Hour Student Hackathon in Chennai',
    template: '%s',
  },
  description:
    'KAIROS 2027 — Grand Edition is a national student technical hackathon at Sathyabama IST, Chennai (Jan 22–24, 2027). Two-stage format, 75 finalist teams, ₹14 lakh combined prize value. Register on KonfHub.',
  authors: [{ name: EVENT_CONFIG.organizer.shortChapter }],
  creator: EVENT_CONFIG.organizer.shortChapter,
  publisher: EVENT_CONFIG.organizer.institution,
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
  ...buildShareMetadata({
    path: '/',
    title: 'KAIROS 2027 | National 48-Hour Student Hackathon in Chennai',
    description:
      'Jan 22–24, 2027 · Sathyabama Indoor Stadium, Chennai · 75 finalist teams · ₹14 lakh combined prize value.',
    alt: 'KAIROS 2027 — National 48-Hour Student Hackathon in Chennai, Tamil Nadu (January 22–24, 2027)',
  }),
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
  },
  other: {
    'geo.region': 'IN-TN',
    'geo.placename': 'Chennai, Tamil Nadu, India',
    'geo.position': `${EVENT_CONFIG.venue.latitude};${EVENT_CONFIG.venue.longitude}`,
    ICBM: `${EVENT_CONFIG.venue.latitude}, ${EVENT_CONFIG.venue.longitude}`,
    distribution: 'Global',
    coverage: 'India',
    language: 'English',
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

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: EVENT_CONFIG.officialName,
  alternateName: 'KAIROS 2027 National Student Hackathon',
  url: `${siteUrl}/`,
  inLanguage: 'en-IN',
  publisher: {
    '@id': `${siteUrl}/#organization`,
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: EVENT_CONFIG.organizer.chapter,
  alternateName: 'AWS SBG SIST',
  description: EVENT_CONFIG.disclaimer.aws,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/assets/kairos-hourglass.png`,
  email: EVENT_CONFIG.organizer.contactEmail,
  telephone: EVENT_CONFIG.organizer.contactPhone,
  areaServed: {
    '@type': 'Country',
    name: 'India',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: EVENT_CONFIG.venue.streetAddress,
    addressLocality: EVENT_CONFIG.venue.city,
    addressRegion: EVENT_CONFIG.venue.state,
    postalCode: EVENT_CONFIG.venue.postalCode,
    addressCountry: EVENT_CONFIG.venue.countryCode,
  },
  sameAs: [
    EVENT_CONFIG.socialHandles.instagramUrl,
    EVENT_CONFIG.socialHandles.linkedinUrl,
    EVENT_CONFIG.socialHandles.meetup,
  ],
  parentOrganization: {
    '@type': 'CollegeOrUniversity',
    name: EVENT_CONFIG.organizer.institution,
    department: EVENT_CONFIG.organizer.department,
    url: EVENT_CONFIG.organizer.institutionUrl,
    sameAs: [
      'https://en.wikipedia.org/wiki/Sathyabama_Institute_of_Science_and_Technology',
      'https://www.linkedin.com/school/sathyabama-institute-of-science-and-technology',
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="cyber"
      className={`dark ${ibmPlexSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${plusJakartaSans.variable}`}
    >
      <head>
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
          {/* Full-Viewport Interactive Starfield, Nebula Auroras & Cyber HUD Grid */}
          <GlobalAmbientBackdrop />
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
          {/* Theme interaction cursor and navigation helpers */}
          <MagneticGlowCursor />
          <MobileFloatingBar />
          <KeyboardShortcutsModal />
          <KairosChatbot />
        </ThemeProvider>
      </body>
    </html>
  );
}
