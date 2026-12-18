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
import { FAQS, ELEVENLABS_SPONSOR, KONFHUB_PARTNER, KONFHUB_REGISTRATION_URL } from '@/lib/config';
import { getSiteUrl } from '@/lib/site';

export default function HomePage() {
  const siteUrl = getSiteUrl();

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
    description:
      'KAIROS 2027 is a 48-hour student hackathon on AWS Cloud held January 22–24, 2027 at Sathyabama Indoor Stadium, Chennai, Tamil Nadu. Teams of 3–5 college builders qualify via an Online Round under one Open Innovation problem statement spanning both Software and Hardware.',
    keywords:
      'upcoming hackathon, 2027 hackathon, january hackathon, tamilnadu hackathon, tamil nadu hackathon, chennai hackathon, 48 hours hackathon, mega hackathon, AWS hackathon, Sathyabama hackathon',
    startDate: '2027-01-22T09:30:00+05:30',
    endDate: '2027-01-24T17:00:00+05:30',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/MixedEventAttendanceMode',
    image: [`${siteUrl}/opengraph-image.png?v=2027`],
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
        name: 'KAIROS 2027 Official Registration on KonfHub',
        url: KONFHUB_REGISTRATION_URL,
      },
    ],
    subEvent: [
      {
        '@type': 'Event',
        name: 'Phase 1: Online Round Qualifier (Dec 2026 – Jan 4, 2027)',
        startDate: '2026-12-05T00:00:00+05:30',
        endDate: '2027-01-04T18:00:00+05:30',
        eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
        location: {
          '@type': 'VirtualLocation',
          url: KONFHUB_REGISTRATION_URL,
        },
      },
      {
        '@type': 'Event',
        name: 'Phase 2: Offline 48-Hour Hackathon Grand Finale in Chennai',
        startDate: '2027-01-22T09:30:00+05:30',
        endDate: '2027-01-24T17:00:00+05:30',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: {
          '@type': 'Place',
          name: 'Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Chennai',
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
      audienceType:
        'Undergraduate and postgraduate engineering and technology students across Tamil Nadu and India (teams of 3 to 5 builders)',
    },
    offers: {
      '@type': 'Offer',
      name: 'KAIROS 2027 Official Registration via KonfHub',
      availability: 'https://schema.org/InStock',
      validFrom: '2026-12-05T00:00:00+05:30',
      validThrough: '2027-01-04T18:00:00+05:30',
      url: KONFHUB_REGISTRATION_URL,
      description:
        'Register exclusively through KonfHub (konfhub.com/kairos-2027) for the January 22–24, 2027 Chennai 48-hour hackathon.',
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
    sponsor: [
      {
        '@type': 'Organization',
        name: ELEVENLABS_SPONSOR.name,
        url: ELEVENLABS_SPONSOR.websiteUrl,
        logo: `${siteUrl}${ELEVENLABS_SPONSOR.assets.logoWhitePng}`,
      },
      {
        '@type': 'Organization',
        name: KONFHUB_PARTNER.name,
        url: KONFHUB_PARTNER.websiteUrl,
        logo: `${siteUrl}${KONFHUB_PARTNER.assets.logoBluePng}`,
      },
    ],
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
              { tag: 'REGISTRATION', val: 'Official Portal Live on KonfHub', dot: 'bg-sky-400' },
              { tag: 'PRIZE POOL', val: '₹14 Lakhs Total Prize Pool', dot: 'bg-amber-400' },
              { tag: 'OFFICIAL SPONSOR', val: 'ElevenLabs · $22–$897/Person Participant & Winner Perks', dot: 'bg-emerald-400' },
              { tag: 'ONLINE ROUND', val: 'Submit Architecture Blueprint', dot: 'bg-emerald-400' },
              { tag: 'BUILD CLOCK', val: '48 Hours Non-Stop On-Campus', dot: 'bg-cyber-magenta' },
              { tag: 'CHALLENGE', val: 'Open Innovation · Software & Hardware', dot: 'bg-sky-400' },
              { tag: 'TEAM SIZE', val: '3–5 Builders per Team (Top 75 Finalists)', dot: 'bg-purple-400' },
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
