import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans, Space_Grotesk, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { KairosChatbot } from '@/components/chatbot/KairosChatbot';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { KeyboardShortcutsModal } from '@/components/modals/KeyboardShortcutsModal';
import { MobileFloatingBar } from '@/components/navigation/MobileFloatingBar';
import { MagneticGlowCursor } from '@/components/effects/MagneticGlowCursor';

import { getSiteUrl } from '@/lib/site';

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-ai',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'KAIROS 2027 — 48-Hour AWS Cloud Hackathon | Sathyabama IST',
  description: '48-hour national AWS Cloud hackathon at Sathyabama IST, Chennai. Teams of 3–6, free Round 0/R1, 5 innovation tracks, national trophies & institutional accolades.',
  keywords: [
    'KAIROS 2027',
    'KAIROS Hackathon',
    'AWS Student Builder Group SIST',
    'Sathyabama Hackathon',
    'Chennai Hackathon 2027',
    'National Technical Hackathon',
    'Agentic AI Hackathon',
    'Amazon Bedrock',
    'Distributed Systems',
    'Cloud-Native AWS',
    'Edge IoT Hackathon',
    'FinTech Hackathon'
  ],
  authors: [{ name: 'AWS Student Builder Group — SIST Chapter' }],
  metadataBase: new URL(getSiteUrl()),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'KAIROS 2027 | Build your next big idea. Live on AWS.',
    description: '48 Hours Non-Stop · National Championship Trophies · 100 Elite Teams · Sathyabama Indoor Stadium, Chennai.',
    url: '/',
    siteName: 'KAIROS 2027 Hackathon',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/assets/kairos-hero-banner.png?v=2027',
        width: 1200,
        height: 630,
        alt: 'KAIROS 2027 — Build your next big idea. Live on AWS.',
      },
      {
        url: '/opengraph-image.png?v=2027',
        width: 1200,
        height: 630,
        alt: 'KAIROS 2027 — Build your next big idea. Live on AWS.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KAIROS 2027 | Build your next big idea. Live on AWS.',
    description: '48 Hours Non-Stop · National Championship Trophies · 100 Elite Teams · Sathyabama Indoor Stadium, Chennai.',
    images: ['/assets/kairos-hero-banner.png?v=2027'],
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

const siteUrl = getSiteUrl();

const hackathonJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Hackathon',
  '@id': `${siteUrl}/#hackathon`,
  name: 'KAIROS 2027 | Grand Edition',
  url: siteUrl,
  description: 'National 48-Hour Technical Hackathon on AWS Cloud at Sathyabama Institute of Science and Technology, Chennai.',
  startDate: '2027-01-22T09:30:00+05:30',
  endDate: '2027-01-24T17:00:00+05:30',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  image: `${siteUrl}/assets/kairos-hero-banner.png?v=2027`,
  location: {
    '@type': 'Place',
    name: 'Indoor Stadium, Sathyabama Institute of Science and Technology',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jeppiaar Nagar, Rajiv Gandhi Salai (OMR)',
      addressLocality: 'Chennai',
      addressRegion: 'Tamil Nadu',
      postalCode: '600119',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 12.8731,
      longitude: 80.2209
    }
  },
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    validFrom: '2026-10-25T00:00:00+05:30',
    url: `${siteUrl}/register`,
    description: 'National merit-based qualification and live jury defense.'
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
      'https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/'
    ],
    parentOrganization: {
      '@type': 'CollegeOrUniversity',
      name: 'Sathyabama Institute of Science and Technology',
      url: 'https://www.sathyabama.ac.in',
      sameAs: [
        'https://en.wikipedia.org/wiki/Sathyabama_Institute_of_Science_and_Technology',
        'https://www.linkedin.com/school/sathyabama-institute-of-science-and-technology'
      ]
    }
  },
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['#hero-headline', '#hero-description', '#faq', '.speakable-answer']
  }
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: 'AWS Student Builder Group — SIST Chapter',
  url: siteUrl,
  logo: `${siteUrl}/assets/kairos-hourglass.png`,
  email: 'sistawscc@gmail.com',
  telephone: '+91 6381801640',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jeppiaar Nagar, Rajiv Gandhi Salai (OMR)',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    postalCode: '600119',
    addressCountry: 'IN'
  },
  sameAs: [
    'https://www.instagram.com/aws_sbg_sist',
    'https://www.linkedin.com/company/107990279',
    'https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/'
  ],
  parentOrganization: {
    '@type': 'CollegeOrUniversity',
    name: 'Sathyabama Institute of Science and Technology',
    url: 'https://www.sathyabama.ac.in'
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="cyber" className={`${ibmPlexSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${plusJakarta.variable} dark`}>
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
