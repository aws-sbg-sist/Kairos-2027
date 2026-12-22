import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  ExternalLink,
  Layers,
  MapPin,
  ShieldCheck,
  Trophy,
  Users,
} from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import {
  AUTHORITATIVE_PRIZE_DESCRIPTION,
  ELEVENLABS_SPONSOR,
  EVENTOPIA_PARTNER,
  EVENT_CONFIG,
  GEEKSFORGEEKS_PARTNER,
  KONFHUB_PARTNER,
  PROXC_PARTNER,
  VERIFIED_METRICS_REGISTRY,
} from '@/lib/config';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'About KAIROS 2027 | National Student Hackathon Guide (India)',
  description:
    'Complete guide to KAIROS 2027 — Grand Edition: two-stage competition format, 48-hour hackathon clock, software and hardware Open Innovation qualification, verified scale, fees, and institutional governance.',
  alternates: { canonical: `${siteUrl}/about` },
  ...buildShareMetadata({
    path: '/about',
    title: 'About KAIROS 2027 — National Student Hackathon Guide',
    description:
      'Two-stage national hackathon at Sathyabama IST, Chennai: Online Open Innovation → Offline multiple tracks, 75 finalist teams.',
    alt: 'About KAIROS 2027 — National Student Technical Hackathon in Chennai, India',
  }),
};

export default function AboutPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'About & Competition Guide', item: `${siteUrl}/about` },
    ],
  };

  const aboutPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About KAIROS 2027 — National Student Technical Hackathon',
    description: metadata.description,
    url: `${siteUrl}/about`,
    inLanguage: 'en-IN',
    dateModified: EVENT_CONFIG.lastUpdated,
    about: { '@id': `${siteUrl}/#hackathon` },
    publisher: { '@id': `${siteUrl}/#organization` },
  };

  const publicMetrics = VERIFIED_METRICS_REGISTRY.filter((m) => m.publicVisible);
  const pendingMetrics = VERIFIED_METRICS_REGISTRY.filter((m) => !m.publicVisible);

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-aws-snow relative overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }} />
      <Navbar />

      <main id="main-content" className="flex-grow pt-28 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto space-y-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-purple-300 transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-purple-300 font-mono">About &amp; Competition Guide</span>
            <span aria-hidden="true">·</span>
            <time dateTime={EVENT_CONFIG.lastUpdated} className="font-mono text-slate-400">
              Updated December 19, 2026
            </time>
          </nav>

          {/* Header */}
          <ScrollReveal direction="up" distance={16} immediate={true}>
            <header className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/35 text-purple-300 text-xs font-mono font-semibold">
                <Compass className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                <span>National Student Technical Hackathon · Chennai, India</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight leading-tight">
                <KineticText
                  as="span"
                  immediate={true}
                  text="KAIROS 2027 National Guide & Two-Stage Format"
                  highlightWords={['National', 'Two-Stage', 'Format']}
                />
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl speakable-answer">
                <strong className="text-white">{EVENT_CONFIG.officialName}</strong> is a national student technical hackathon organized independently by the {EVENT_CONFIG.organizer.chapter} ({EVENT_CONFIG.organizer.department}) at {EVENT_CONFIG.organizer.institution}, Chennai, Tamil Nadu, India.
              </p>
            </header>
          </ScrollReveal>

          {/* Verified Fact Summary Cards */}
          <ScrollReveal direction="up" distance={16}>
            <section aria-labelledby="quick-facts-heading" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <h2 id="quick-facts-heading" className="sr-only">Verified Event Summary</h2>
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono text-purple-300">
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>FINALIST CAPACITY</span>
                </div>
                <div className="text-2xl font-display font-black text-white tabular-nums">75 Teams</div>
                <div className="text-xs text-slate-400">225–375 expected builders (3–5/team)</div>
              </div>
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono text-sky-300">
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>BUILD CLOCK</span>
                </div>
                <div className="text-2xl font-display font-black text-white tabular-nums">48 Hours</div>
                <div className="text-xs text-slate-400">Jan 22 (12:15 PM) – Jan 24 (12:15 PM IST)</div>
              </div>
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-300">
                  <Trophy className="w-4 h-4" aria-hidden="true" />
                  <span>COMBINED VALUE</span>
                </div>
                <div className="text-2xl font-display font-black text-amber-300 tabular-nums">₹14 Lakh</div>
                <div className="text-xs text-slate-400">Cash, credits &amp; sponsor rewards</div>
              </div>
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-300">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>VENUE</span>
                </div>
                <div className="text-base font-display font-black text-white">Sathyabama Indoor Stadium</div>
                <div className="text-xs text-slate-400">OMR, Chennai, Tamil Nadu 600119</div>
              </div>
            </section>
          </ScrollReveal>

          {/* Two-Stage Competition Guide */}
          <ScrollReveal direction="up" distance={18}>
            <section id="two-stage-format" aria-labelledby="two-stage-heading" className="space-y-6 scroll-mt-24">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-purple-300 font-bold block mb-1">
                  Competition Architecture
                </span>
                <h2 id="two-stage-heading" className="text-2xl sm:text-3xl font-display font-black text-white">
                  Two-Stage Format: Online Qualification → Offline Grand Finale
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SpotlightCard
                  enableTilt={true}
                  maxTilt={2.5}
                  spotlightColor="rgba(56, 189, 248, 0.16)"
                  borderColor="rgba(56, 189, 248, 0.4)"
                  className="rounded-3xl border border-slate-800 bg-slate-900/92 p-6 sm:p-7 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 font-bold">
                      STAGE 01 · ONLINE ROUND
                    </span>
                    <span className="text-slate-300 font-bold">{EVENT_CONFIG.fees.onlineRound.display}</span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-white">
                    Open Innovation Qualification (Software, Hardware &amp; Hybrid)
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {EVENT_CONFIG.competition.onlineRound.description}
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Registration opened: {EVENT_CONFIG.dates.registrationOpenedDisplay}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Submission cutoff: {EVENT_CONFIG.dates.onlineRoundDeadlineDisplay}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Fee: {EVENT_CONFIG.fees.onlineRound.display} (teams of 3–5 members)</span>
                    </li>
                  </ul>
                  <Link
                    href="/tracks"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-sky-300 hover:text-white transition-colors pt-1"
                  >
                    <span>Explore Online Innovation Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </SpotlightCard>

                <SpotlightCard
                  enableTilt={true}
                  maxTilt={2.5}
                  spotlightColor="rgba(238, 5, 242, 0.16)"
                  borderColor="rgba(238, 5, 242, 0.4)"
                  className="rounded-3xl border border-slate-800 bg-slate-900/92 p-6 sm:p-7 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-full bg-purple-500/15 border border-purple-400/35 text-purple-200 font-bold">
                      STAGE 02 · OFFLINE FINALE
                    </span>
                    <span className="text-slate-300 font-bold">{EVENT_CONFIG.fees.offlineRound.display}</span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-white">
                    Multiple Tracks &amp; Problem Statements (Revealed In Person)
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {EVENT_CONFIG.competition.offlineRound.description}
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Check-in: {EVENT_CONFIG.dates.checkInDisplay}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>48-hour clock: {EVENT_CONFIG.dates.competitionWindowDisplay}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Valedictory &amp; concluding activities occur after the clock finishes</span>
                    </li>
                  </ul>
                  <Link
                    href="/schedule"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-purple-300 hover:text-white transition-colors pt-1"
                  >
                    <span>View Full IST Schedule</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </SpotlightCard>
              </div>
            </section>
          </ScrollReveal>

          {/* 48-Hour Format & Software/Hardware Guide */}
          <ScrollReveal direction="up" distance={18}>
            <section id="participant-guide" aria-labelledby="guide-heading" className="rounded-3xl border border-slate-800 bg-slate-900/92 p-6 sm:p-8 space-y-5 cyber-edge-card">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-950/60 border border-purple-500/35 text-purple-300">
                  <Layers className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 id="guide-heading" className="text-xl sm:text-2xl font-display font-bold text-white">
                  Software, Hardware &amp; 48-Hour Participant Guide
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm text-slate-300 leading-relaxed">
                <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <h3 className="text-base font-bold text-white">Eligibility &amp; Team Formation</h3>
                  <p>{EVENT_CONFIG.eligibility} Teams consist of 3–5 members, and cross-college or cross-department squads are permitted. Participants retain 100% ownership of their code and intellectual property.</p>
                </div>
                <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <h3 className="text-base font-bold text-white">Software, Hardware &amp; Cloud Policy</h3>
                  <p>Phase 1 accepts software, hardware, and hybrid prototypes across any real-world domain. {EVENT_CONFIG.awsPolicy} Non-AWS stacks remain fully eligible. Hardware teams bring low-voltage educational electronics; venue AC power strips and Wi-Fi are provided.</p>
                </div>
                <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <h3 className="text-base font-bold text-white">Prize Value Composition</h3>
                  <p>{AUTHORITATIVE_PRIZE_DESCRIPTION} The exact cash component is confidential and will be revealed during the event.</p>
                </div>
                <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <h3 className="text-base font-bold text-white">Partners &amp; Official Sponsor</h3>
                  <p>
                    <strong className="text-white">{ELEVENLABS_SPONSOR.name}</strong> is the confirmed official sponsor (AI Voice &amp; Audio Platform). <strong className="text-white">{KONFHUB_PARTNER.name}</strong> is the Official Registration Partner (not an event sponsor), hosting all registrations exclusively at{' '}
                    <a href={KONFHUB_PARTNER.registrationUrl} target="_blank" rel="noopener noreferrer" className="text-sky-300 underline">
                      konfhub.com/kairos-2027
                    </a>
                    . <strong className="text-white">{PROXC_PARTNER.name}</strong> (
                    <a href={PROXC_PARTNER.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-[#FFB34D] underline">
                      proxc.in
                    </a>
                    ) is the Official Ecosystem Partner (not an event sponsor), providing performance-based internship and job opportunities for all participants and connecting builders with startups.{' '}
                    <strong className="text-white">{EVENTOPIA_PARTNER.name}</strong> (
                    <a href={EVENTOPIA_PARTNER.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-[#E7CDFF] underline">
                      eventopia.in
                    </a>
                    ) is the Official Media Partner (not an event sponsor), helping college students across India discover hackathons, fests, and tech events.{' '}
                    <strong className="text-white">{GEEKSFORGEEKS_PARTNER.name}</strong> (
                    <a href={GEEKSFORGEEKS_PARTNER.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-[#6ee7b7] underline">
                      geeksforgeeks.org
                    </a>
                    ) is the Official Platform Partner (not an event sponsor) and will be conducting a coding contest alongside the event.
                  </p>
                </div>
              </div>
            </section>
          </ScrollReveal>

          {/* Evidence-Based Scale & Transparency Table */}
          <ScrollReveal direction="up" distance={18}>
            <section id="scale-metrics" aria-labelledby="scale-heading" className="space-y-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-emerald-300 font-bold block mb-1">
                  Evidence-Based Scale &amp; Transparency
                </span>
                <h2 id="scale-heading" className="text-2xl sm:text-3xl font-display font-bold text-white">
                  Verified Event Metrics Registry
                </h2>
                <p className="text-sm text-slate-300 mt-1">
                  KAIROS 2027 publishes only verified and approved figures. Expected applicant volume is currently undecided and verified registration/attendance counts are published only after verification.
                </p>
              </div>

              <div tabIndex={0} role="region" aria-label="Verified event metrics table" className="overflow-x-auto">
                <table className="w-full text-left border-collapse border border-slate-800 rounded-2xl overflow-hidden text-sm">
                  <caption className="sr-only">Verified and Pending Metrics for KAIROS 2027</caption>
                  <thead>
                    <tr className="bg-slate-950 border-b border-slate-800 text-xs font-mono text-purple-300 uppercase tracking-wider">
                      <th scope="col" className="px-4 py-3">Metric</th>
                      <th scope="col" className="px-4 py-3">Published Value</th>
                      <th scope="col" className="px-4 py-3">Classification</th>
                      <th scope="col" className="px-4 py-3">Source / Basis</th>
                      <th scope="col" className="px-4 py-3">Last Verified</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-slate-900/60 text-xs">
                    {[...publicMetrics, ...pendingMetrics].map((m) => (
                      <tr key={m.id} className="hover:bg-purple-950/20 transition-colors">
                        <th scope="row" className="px-4 py-3 font-semibold text-white">{m.name}</th>
                        <td className="px-4 py-3 font-mono text-purple-200">{m.value}</td>
                        <td className="px-4 py-3 font-mono uppercase text-slate-300">{m.type}</td>
                        <td className="px-4 py-3 text-slate-300">{m.source}</td>
                        <td className="px-4 py-3 font-mono text-slate-400 whitespace-nowrap">{m.lastVerifiedAt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </ScrollReveal>

          {/* AWS Independence Disclaimer & CTAs */}
          <ScrollReveal direction="up" distance={16}>
            <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-2">
                  <h2 className="text-lg font-bold text-white">AWS Independence Disclaimer</h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {EVENT_CONFIG.disclaimer.aws}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800">
                <a
                  href={KONFHUB_PARTNER.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl btn-primary-themed text-xs font-bold text-white inline-flex items-center gap-2 shine-hover"
                >
                  <span>Register on KonfHub</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <Link
                  href="/press"
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-xs font-mono font-semibold text-slate-200 inline-flex items-center gap-1.5"
                >
                  <span>Press &amp; Fact Sheet</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/rules#faq"
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-xs font-mono font-semibold text-slate-200 inline-flex items-center gap-1.5"
                >
                  <span>24-Question FAQ</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/archive/2027"
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-xs font-mono font-semibold text-slate-200 inline-flex items-center gap-1.5"
                >
                  <span>2027 Edition Archive</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>
          </ScrollReveal>
        </div>
      </main>

      <Footer />
    </div>
  );
}
