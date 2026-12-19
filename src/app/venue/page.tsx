import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calendar, CheckCircle2, Clock, Mail, MapPin, Shield, Stethoscope, Utensils } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { EVENT_CONFIG } from '@/lib/config';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Venue & Travel Guide | KAIROS 2027 Sathyabama Indoor Stadium, Chennai',
  description:
    'Sathyabama Indoor Stadium (OMR, Chennai 600119) official venue guide for KAIROS 2027: check-in Jan 22 (9:30 AM IST), 48-hour clock, self-arranged arrival, 7 meals, and facilities.',
  alternates: { canonical: `${siteUrl}/venue` },
  ...buildShareMetadata({
    path: '/venue',
    title: 'Venue & Travel Guide — KAIROS 2027 Chennai',
    description: 'Sathyabama Indoor Stadium (OMR, Chennai) address, coordinates, check-in window, 7 meals & facilities.',
    alt: 'KAIROS 2027 Venue — Sathyabama Indoor Stadium, Chennai, Tamil Nadu',
  }),
};

export default function VenuePage() {
  const venueFaqs = [
    {
      q: 'Where is KAIROS 2027 hosted in Chennai, Tamil Nadu?',
      a: 'The Phase 2 Offline Grand Finale takes place January 22–24, 2027 at Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Jeppiaar Nagar, Rajiv Gandhi Salai (OMR), Chennai, Tamil Nadu 600119, India. Check-in opens at 9:30 AM IST on Jan 22; the 48-hour competition clock runs 12:15 PM IST Jan 22 to 12:15 PM IST Jan 24, followed by valedictory activities.',
    },
    {
      q: 'How do participants reach Sathyabama Institute of Science and Technology?',
      a: 'All participants should reach Sathyabama Institute of Science and Technology (OMR, Chennai) by their own means of transport.',
    },
    {
      q: 'Are meals, rest zones, and medical assistance available during the 48 hours?',
      a: 'Seven complimentary meal services and midnight refreshments are provided across the 48-hour sprint. Resting facilities are arranged beside the main competition space for short breaks (not separate private rooms), alongside a campus first-aid medical station.',
    },
  ];

  const placeSchema = {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: 'Indoor Stadium — Sathyabama Institute of Science and Technology',
    description: 'Official 48-hour Grand Finale venue for KAIROS 2027 hackathon (January 22–24, 2027) in Chennai, Tamil Nadu.',
    url: `${siteUrl}/venue`,
    hasMap: EVENT_CONFIG.venue.mapsUrl,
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
      latitude: EVENT_CONFIG.venue.latitude,
      longitude: EVENT_CONFIG.venue.longitude,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Venue Guide', item: `${siteUrl}/venue` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: venueFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-aws-snow relative overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(placeSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <main id="main-content" className="flex-grow pt-28 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto space-y-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-purple-300 transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-purple-300 font-mono">Venue Guide</span>
          </nav>

          <ScrollReveal direction="up" distance={16} immediate={true}>
            <header className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/35 text-purple-300 font-semibold backdrop-blur-sm">
                  <MapPin className="w-3.5 h-3.5 text-sky-400" />
                  OMR · CHENNAI · TAMIL NADU 600119
                </span>
                <time dateTime="2026-12-19" className="text-slate-400">Updated December 19, 2026</time>
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight leading-tight">
                <KineticText
                  as="span"
                  immediate={true}
                  text="KAIROS 2027 Official Venue Guide"
                  highlightWords={['Venue', 'Guide']}
                />
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed speakable-answer">
                The Phase 2 Offline Grand Finale takes place January 22–24, 2027 at{' '}
                <strong className="text-white">Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology</strong> on Rajiv Gandhi Salai (OMR), Chennai, Tamil Nadu, welcoming the 75 selected finalist teams (225–375 expected builders) from across India. Check-in opens Jan 22 at 9:30 AM IST; the 48-hour competition clock runs 12:15 PM–12:15 PM IST, followed by the valedictory ceremony.
              </p>
            </header>
          </ScrollReveal>

          {/* Address & Quick Actions */}
          <ScrollReveal direction="up" distance={18} delay={0.08}>
            <SpotlightCard
              enableTilt={true}
              beamBorder={true}
              maxTilt={2.5}
              spotlightColor="rgba(56, 189, 248, 0.16)"
              borderColor="rgba(238, 5, 242, 0.45)"
              className="rounded-3xl border border-white/15 bg-[#0d0d13]/94 p-6 sm:p-8"
            >
              <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-sky-300 font-bold inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-beacon" />
                    Official Grand Finale Address
                  </span>
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-white">
                    Sathyabama Indoor Stadium
                  </h2>
                  <p className="text-sm text-slate-300">
                    Jeppiaar Nagar, Rajiv Gandhi Salai (Old Mahabalipuram Road / OMR), Chennai, Tamil Nadu 600119, India
                  </p>
                  <div className="flex flex-wrap gap-4 pt-1 text-xs font-mono text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-purple-400" /> Jan 22–24, 2027 (48h Clock + Valedictory)
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-400" /> Check-In Opens 09:30 AM IST
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <a
                    href={EVENT_CONFIG.venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="MAP"
                    className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-sky-400/50 text-xs font-mono font-semibold text-white inline-flex items-center gap-2 transition-colors shine-hover"
                  >
                    <MapPin className="w-4 h-4 text-sky-400" />
                    <span>Open Google Maps</span>
                  </a>
                  <a
                    href="https://konfhub.com/kairos-2027"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="KONFHUB"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl btn-primary-themed text-xs font-bold text-white inline-flex items-center gap-2 shine-hover"
                  >
                    <span>Register on KonfHub</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </section>
            </SpotlightCard>
          </ScrollReveal>

          {/* Arrival Policy & Hospitality Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal direction="left" distance={18} delay={0.08}>
              <SpotlightCard
                enableTilt={true}
                maxTilt={3.5}
                spotlightColor="rgba(56, 189, 248, 0.14)"
                borderColor="rgba(56, 189, 248, 0.4)"
                className="rounded-3xl border border-slate-800 bg-slate-900/92 p-6 h-full"
              >
                <section className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-sky-500/15 text-sky-400 border border-sky-500/30">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white">Self-Arranged Venue Arrival</h2>
                      <p className="text-xs text-slate-400">All participants reach the college by their own means of transport</p>
                    </div>
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">Own Means of Transport:</strong> All participants should reach Sathyabama Institute of Science and Technology by their own means of transport.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">Check-In Window:</strong> Doors open at 09:30 AM IST on Friday, January 22, 2027 at Sathyabama Indoor Stadium.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">Verified Navigation:</strong> Use the Open Google Maps button above for exact directions to Sathyabama Indoor Stadium (OMR, Chennai).</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">ID Verification:</strong> Carry valid college ID and government photo ID for smooth entry at campus gates.</span>
                    </li>
                  </ul>
                </section>
              </SpotlightCard>
            </ScrollReveal>

            <ScrollReveal direction="right" distance={18} delay={0.12}>
              <SpotlightCard
                enableTilt={true}
                maxTilt={3.5}
                spotlightColor="rgba(238, 5, 242, 0.14)"
                borderColor="rgba(238, 5, 242, 0.4)"
                className="rounded-3xl border border-slate-800 bg-slate-900/92 p-6 h-full"
              >
                <section className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/30">
                      <Utensils className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white">On-Campus Hospitality &amp; Arena Safety</h2>
                      <p className="text-xs text-slate-400">Campus support during the January 22–24 Offline Grand Finale</p>
                    </div>
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    <li className="flex items-start gap-2.5">
                      <Utensils className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">Catering:</strong> 7 full meal services plus midnight tea/coffee and energy drops for finalists.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Shield className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">Rest Facilities:</strong> Common resting zones are arranged beside the competition space (shared/adjacent lounges, not separate dedicated private rooms).</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Stethoscope className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">Medical Care:</strong> On-site first-aid kit available at the arena; external hospital assistance may be coordinated only if needed and is not guaranteed as an on-premise service.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Mail className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">OD Verification:</strong> Email <a href="mailto:sistawscc@gmail.com" className="text-purple-300 underline">sistawscc@gmail.com</a> for institutional On-Duty confirmation.</span>
                    </li>
                  </ul>
                </section>
              </SpotlightCard>
            </ScrollReveal>
          </div>

          {/* Venue FAQs */}
          <ScrollReveal direction="up" distance={18}>
            <section className="rounded-3xl border border-slate-800 bg-slate-900/92 p-6 sm:p-8 space-y-5 cyber-edge-card">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-white">Venue &amp; Arrival Questions</h2>
              <div className="space-y-4">
                {venueFaqs.map((item) => (
                  <div key={item.q} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-purple-500/35 transition-colors space-y-1.5">
                    <h3 className="text-sm font-bold text-white">{item.q}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </ScrollReveal>
        </div>
      </main>

      <Footer />
    </div>
  );
}
