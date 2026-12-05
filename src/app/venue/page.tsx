import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Bus, Calendar, CheckCircle2, Clock, Mail, MapPin, Shield, Stethoscope, Utensils } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { EVENT_CONFIG } from '@/lib/config';
import { getSiteUrl } from '@/lib/site';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Venue & Travel Guide | KAIROS 2027 Chennai Tamil Nadu',
  description:
    'Sathyabama IST OMR Chennai venue guide, chartered shuttle buses (Central, Airport, CMBT), buffet meals & welfare for KAIROS 2027 48hr hackathon.',
  keywords: [
    'Chennai hackathon venue',
    'Sathyabama University hackathon directions',
    'Tamil Nadu 48 hour hackathon venue',
    'OMR Chennai hackathon January 2027',
    'KAIROS 2027 transport bus routes',
    'college hackathon hospitality Chennai',
  ],
  alternates: { canonical: `${siteUrl}/venue` },
  openGraph: {
    title: 'Venue, Travel & Campus Facilities | KAIROS 2027 Chennai Hackathon',
    description:
      'Sathyabama Indoor Stadium (OMR, Chennai, Tamil Nadu) venue guide, chartered shuttle hubs, meals, and on-campus builder logistics for Jan 22–24, 2027.',
    url: `${siteUrl}/venue`,
    type: 'website',
    images: [
      {
        url: '/assets/kairos-hero-banner.png?v=2027',
        width: 1200,
        height: 630,
        alt: 'KAIROS 2027 Venue — Sathyabama IST Indoor Stadium, Chennai, Tamil Nadu',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Venue & Chennai Travel Guide | KAIROS 2027 48-Hour Hackathon',
    description: 'Directions, shuttle hubs, and campus facilities for KAIROS 2027 at Sathyabama IST, Chennai.',
    images: ['/assets/kairos-hero-banner.png?v=2027'],
  },
};

export default function VenuePage() {
  const venueFaqs = [
    {
      q: 'Where is KAIROS 2027 hosted in Chennai, Tamil Nadu?',
      a: 'The Offline 48hr Hackathon Grand Finale takes place from January 22–24, 2027 inside Sathyabama Indoor Stadium at Sathyabama Institute of Science and Technology, Jeppiaar Nagar, Rajiv Gandhi Salai (OMR), Chennai, Tamil Nadu 600119.',
    },
    {
      q: 'Is campus transport available from Chennai railway stations and airport?',
      a: 'Yes. Chartered Sathyabama shuttle buses coordinate morning pickups for shortlisted Top 75 finalist teams from major Chennai hubs including Chennai Central, Tambaram, Chennai International Airport (MAA), and CMBT (Koyambedu).',
    },
    {
      q: 'Are meals, rest zones, and medical assistance available during the 48 hours?',
      a: 'Seven complimentary buffet meal services and midnight refreshments are provided across the 48-hour sprint. Resting facilities are arranged beside the main competition space for short breaks (not separate private rooms), alongside a campus first-aid medical station.',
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
      latitude: 12.8731,
      longitude: 80.2209,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Venue & Chennai Transit', item: `${siteUrl}/venue` },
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
            <span className="text-purple-300 font-mono">Venue &amp; Chennai Travel</span>
          </nav>

          <ScrollReveal direction="up" distance={16} immediate={true}>
            <header className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/35 text-purple-300 font-semibold backdrop-blur-sm">
                  <MapPin className="w-3.5 h-3.5 text-sky-400" />
                  OMR · CHENNAI · TAMIL NADU 600119
                </span>
                <time dateTime="2026-12-05" className="text-slate-400">Updated December 5, 2026</time>
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight leading-tight">
                <KineticText
                  as="span"
                  immediate={true}
                  text="KAIROS 2027 Venue & Chennai Transit Guide"
                  highlightWords={['Chennai', 'Transit', 'Guide']}
                />
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed speakable-answer">
                The Phase 2 48-hour Offline Hackathon takes place January 22–24, 2027 at{' '}
                <strong className="text-white">Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology</strong> on Rajiv Gandhi Salai (OMR), Chennai, Tamil Nadu, welcoming the Top 75 shortlisted student teams across India.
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
              className="rounded-3xl border border-white/15 bg-[#0d0d13]/90 backdrop-blur-xl p-6 sm:p-8"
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
                      <Calendar className="w-3.5 h-3.5 text-purple-400" /> Jan 22–24, 2027 (48 Hours)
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
                  <Link
                    href="/register"
                    data-cursor-label="REGISTER"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl btn-primary-themed text-xs font-bold text-white inline-flex items-center gap-2 shine-hover"
                  >
                    <span>Register Interest</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </section>
            </SpotlightCard>
          </ScrollReveal>

          {/* Transit Hubs & Welfare Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal direction="left" distance={18} delay={0.08}>
              <SpotlightCard
                enableTilt={true}
                maxTilt={3.5}
                spotlightColor="rgba(56, 189, 248, 0.14)"
                borderColor="rgba(56, 189, 248, 0.4)"
                className="rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-md p-6 h-full"
              >
                <section className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-sky-500/15 text-sky-400 border border-sky-500/30">
                      <Bus className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white">Chennai Chartered Bus Hubs</h2>
                      <p className="text-xs text-slate-400">Pickup coordination for shortlisted outstation &amp; local teams</p>
                    </div>
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">Chennai Central &amp; Egmore:</strong> Direct morning shuttles serving interstate rail arrivals.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">Chennai Airport (MAA) &amp; Guindy:</strong> Route pickups connecting domestic &amp; southern corridors.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">Tambaram &amp; CMBT Koyambedu:</strong> Coordinated college fleet shuttles to OMR campus gates.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">Public MTC / Metro + Bus:</strong> OMR corridor buses (21H, 102, 570 series) stop directly at Sathyabama IST.</span>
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
                className="rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-md p-6 h-full"
              >
                <section className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/30">
                      <Utensils className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white">48-Hour Hospitality &amp; Arena Safety</h2>
                      <p className="text-xs text-slate-400">Campus support during the January 22–24 sprint</p>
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
            <section className="rounded-3xl border border-slate-800 bg-slate-900/75 backdrop-blur-md p-6 sm:p-8 space-y-5 cyber-edge-card">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-white">Venue &amp; Travel Questions</h2>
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
