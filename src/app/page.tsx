import React from 'react';
import { Navbar } from '@/components/navigation/Navbar';
import { HeroSection } from '@/components/hero/HeroSection';
import { DualPhasePipelineVisualizer } from '@/components/sections/DualPhasePipelineVisualizer';
import { MissionSection } from '@/components/sections/MissionSection';
import { TracksSection } from '@/components/sections/TracksSection';
import { MentorsAndPartnersSection } from '@/components/sections/MentorsAndPartnersSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { FinalCTASection } from '@/components/sections/FinalCTASection';
import { HomeAwardsSection, HomeFooterWithTerms } from '@/components/home/HomeClientInteractive';
import { Marquee } from '@/components/animation/Marquee';
import {
  EVENT_CONFIG,
  FAQS,
  ELEVENLABS_SPONSOR,
  KONFHUB_PARTNER,
  KONFHUB_REGISTRATION_URL,
  AUTHORITATIVE_PRIZE_DESCRIPTION,
} from '@/lib/config';
import { getSiteUrl } from '@/lib/site';
import { OG_IMAGE_VERSION } from '@/lib/og';

export default function HomePage() {
  const siteUrl = getSiteUrl();

  const venuePlace = {
    '@type': 'Place',
    name: `${EVENT_CONFIG.venue.name}, ${EVENT_CONFIG.venue.campus}`,
    hasMap: EVENT_CONFIG.venue.mapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: EVENT_CONFIG.venue.streetAddress,
      addressLocality: EVENT_CONFIG.venue.city,
      addressRegion: EVENT_CONFIG.venue.state,
      postalCode: EVENT_CONFIG.venue.postalCode,
      addressCountry: EVENT_CONFIG.venue.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: EVENT_CONFIG.venue.latitude,
      longitude: EVENT_CONFIG.venue.longitude,
    },
  };

  const hackathonJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    '@id': `${siteUrl}/#hackathon`,
    name: EVENT_CONFIG.officialName,
    alternateName: ['KAIROS 2027', 'KAIROS 2027 National Student Hackathon'],
    url: `${siteUrl}/`,
    inLanguage: 'en-IN',
    description:
      `KAIROS 2027 — Grand Edition is a national student technical hackathon organized independently by the AWS Student Builder Group at Sathyabama Institute of Science and Technology, Chennai. Phase 1 (Online Round, Dec 5, 2026 – Jan 5, 2027, 11:59 PM IST; ₹400 per team) is an Open Innovation challenge for software, hardware, and hybrid ideas. Phase 2 (Offline Grand Finale, Jan 22–24, 2027; ₹400 per person) brings 75 finalist teams (225–375 expected builders) to Sathyabama Indoor Stadium for multiple tracks revealed in person, a 48-hour competition clock (Jan 22, 12:15 PM – Jan 24, 12:15 PM IST), and valedictory activities afterward. ${AUTHORITATIVE_PRIZE_DESCRIPTION}`,
    startDate: EVENT_CONFIG.dates.checkInDate,
    endDate: EVENT_CONFIG.dates.endDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/MixedEventAttendanceMode',
    image: [
      `${siteUrl}/opengraph-image.png?v=${OG_IMAGE_VERSION}`,
      `${siteUrl}/assets/visuals/arena-stage.webp`,
    ],
    location: [
      venuePlace,
      {
        '@type': 'VirtualLocation',
        name: 'KAIROS 2027 Online Round (KonfHub Registration)',
        url: KONFHUB_REGISTRATION_URL,
      },
    ],
    subEvent: [
      {
        '@type': 'Event',
        name: 'Phase 1: Online Round — Open Innovation Qualification',
        description:
          'Open Innovation challenge for original software, hardware, and hybrid ideas. Registration fee: ₹400 per team (3–5 members).',
        startDate: EVENT_CONFIG.dates.qualifierStartDate,
        endDate: EVENT_CONFIG.dates.onlineRoundDeadline,
        eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
        location: {
          '@type': 'VirtualLocation',
          url: KONFHUB_REGISTRATION_URL,
        },
      },
      {
        '@type': 'Event',
        name: 'Phase 2: Offline Venue Check-In & Opening',
        description:
          'Check-in opens at 9:30 AM IST for the 75 selected finalist teams at Sathyabama Indoor Stadium. Offline tracks and problem statements are revealed in person at event start.',
        startDate: EVENT_CONFIG.dates.checkInDate,
        endDate: EVENT_CONFIG.dates.startDate,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: venuePlace,
      },
      {
        '@type': 'Event',
        name: 'Phase 2: 48-Hour Competition Clock',
        description:
          'Exact 48-hour continuous engineering competition for 75 finalist teams (225–375 expected builders) across multiple tracks revealed in person.',
        startDate: EVENT_CONFIG.dates.startDate,
        endDate: EVENT_CONFIG.dates.codeFreezeDate,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: venuePlace,
      },
      {
        '@type': 'Event',
        name: 'Phase 2: Stage Demos & Valedictory Ceremony (Tentative)',
        description:
          'Post-clock jury demos, deliberation, and concluding valedictory ceremony following the 12:15 PM IST code freeze.',
        startDate: EVENT_CONFIG.dates.demosStartDate,
        endDate: EVENT_CONFIG.dates.endDate,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: venuePlace,
      },
    ],
    audience: {
      '@type': 'Audience',
      audienceType: EVENT_CONFIG.eligibility,
    },
    offers: [
      {
        '@type': 'Offer',
        name: 'Online Round — Team Registration (3–5 members)',
        price: EVENT_CONFIG.fees.onlineRound.amountInr,
        priceCurrency: EVENT_CONFIG.fees.onlineRound.currency,
        availability: 'https://schema.org/InStock',
        validFrom: EVENT_CONFIG.dates.qualifierStartDate,
        validThrough: EVENT_CONFIG.dates.onlineRoundDeadline,
        url: KONFHUB_REGISTRATION_URL,
        description: 'Phase 1 Online Round fee: ₹400 per team (teams of 3–5 members). Official registration partner: KonfHub.',
        seller: {
          '@type': 'Organization',
          name: KONFHUB_PARTNER.name,
          url: KONFHUB_PARTNER.websiteUrl,
          description: 'Official Registration Partner for KAIROS 2027 (not an event sponsor).',
        },
      },
      {
        '@type': 'Offer',
        name: 'Offline Grand Finale — Participant Registration (Finalists)',
        price: EVENT_CONFIG.fees.offlineRound.amountInr,
        priceCurrency: EVENT_CONFIG.fees.offlineRound.currency,
        availability: 'https://schema.org/LimitedAvailability',
        validFrom: EVENT_CONFIG.dates.onlineRoundDeadline,
        validThrough: EVENT_CONFIG.dates.checkInDate,
        url: KONFHUB_REGISTRATION_URL,
        description: 'Phase 2 Offline Grand Finale fee: ₹400 per person for members of the 75 selected finalist teams. Official registration partner: KonfHub.',
        seller: {
          '@type': 'Organization',
          name: KONFHUB_PARTNER.name,
          url: KONFHUB_PARTNER.websiteUrl,
          description: 'Official Registration Partner for KAIROS 2027 (not an event sponsor).',
        },
      },
    ],
    organizer: {
      '@id': `${siteUrl}/#organization`,
    },
    sponsor: [
      {
        '@type': 'Organization',
        name: ELEVENLABS_SPONSOR.name,
        url: ELEVENLABS_SPONSOR.websiteUrl,
        logo: `${siteUrl}${ELEVENLABS_SPONSOR.assets.logoWhitePng}`,
      },
    ],
    potentialAction: {
      '@type': 'RegisterAction',
      name: 'Register for KAIROS 2027 on KonfHub',
      target: KONFHUB_REGISTRATION_URL,
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['#hero-headline', '#hero-description', '#faq', '.speakable-answer'],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.slice(0, 6).map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-aws-snow relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hackathonJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />

      <main id="main-content" className="flex-grow">
        <HeroSection />

        {/* Live Hackathon Telemetry Ticker */}
        <div className="relative border-y border-white/10 bg-[#07070c]/92 py-3 overflow-hidden select-none neon-section-divider">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"
          />
          <Marquee speed={30} pauseOnHover={true}>
            {[
              { tag: 'REGISTRATION', val: 'Official Portal Live on KonfHub · Dec 5 – Jan 5 (11:59 PM IST)', dot: 'bg-sky-400' },
              { tag: 'PRIZE VALUE', val: '₹14 Lakh Combined Value (Cash, Credits & Rewards)', dot: 'bg-amber-400' },
              { tag: 'OFFICIAL SPONSOR', val: 'ElevenLabs · AI Voice & Audio Platform', dot: 'bg-emerald-400' },
              { tag: 'ECOSYSTEM PARTNER', val: 'PROXC · Internships, Jobs & Startup Connections', dot: 'bg-[#FF9100]' },
              { tag: 'PLATFORM PARTNER', val: 'GeeksforGeeks · Coding Contest Alongside Event', dot: 'bg-[#1e956c]' },
              { tag: 'MEDIA PARTNER', val: 'Eventopia.in · Official Media Partner', dot: 'bg-[#C79FF0]' },
              { tag: 'ONLINE ROUND', val: 'Open Innovation · ₹400 / team', dot: 'bg-emerald-400' },
              { tag: 'OFFLINE FINALE', val: 'Multiple Tracks Revealed In Person · ₹400 / person', dot: 'bg-cyber-magenta' },
              { tag: 'BUILD CLOCK', val: '48 Hours · Jan 22 (12:15 PM) – Jan 24 (12:15 PM IST)', dot: 'bg-sky-400' },
              { tag: 'FINALISTS', val: '75 Teams · 225–375 Expected Builders (3–5 / team)', dot: 'bg-purple-400' },
              { tag: 'OWNERSHIP', val: '100% Student IP · Zero Equity', dot: 'bg-emerald-400' },
            ].map((item) => (
              <div
                key={item.tag}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 hover:border-purple-400/50 transition-colors text-[11px] font-mono shrink-0"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />
                <span className="text-purple-300 font-bold tracking-wider">{item.tag}</span>
                <span className="text-slate-500">·</span>
                <span className="text-slate-200">{item.val}</span>
              </div>
            ))}
          </Marquee>
        </div>

        <DualPhasePipelineVisualizer />
        <MissionSection />
        <TracksSection />
        <HomeAwardsSection />
        <MentorsAndPartnersSection />
        <FAQSection />
        <FinalCTASection />
      </main>

      <HomeFooterWithTerms />
    </div>
  );
}
