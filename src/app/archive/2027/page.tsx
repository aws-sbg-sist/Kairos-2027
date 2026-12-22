import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calendar, ExternalLink, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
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
  title: 'KAIROS 2027 Edition Archive | Permanent Event Record',
  description:
    'Permanent historical record for KAIROS 2027 — Grand Edition at Sathyabama Indoor Stadium, Chennai (Jan 22–24, 2027). Tracks verified facts now and post-event results, winners, attendance, and projects after conclusion.',
  alternates: { canonical: `${siteUrl}/archive/2027` },
  ...buildShareMetadata({
    path: '/archive/2027',
    title: 'KAIROS 2027 — Permanent Edition Archive',
    description: 'Verified record of KAIROS 2027 — Grand Edition, updated as results and verified post-event metrics are finalized.',
    alt: 'KAIROS 2027 Permanent Edition Archive',
  }),
};

export default function Archive2027Page() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Archive', item: `${siteUrl}/archive` },
      { '@type': 'ListItem', position: 3, name: 'KAIROS 2027', item: `${siteUrl}/archive/2027` },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-aws-snow relative overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />

      <main id="main-content" className="flex-grow pt-28 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto space-y-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-purple-300 transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/archive" className="hover:text-purple-300 transition-colors">Archive</Link>
            <span aria-hidden="true">/</span>
            <span className="text-purple-300 font-mono">2027 Edition</span>
          </nav>

          <ScrollReveal direction="up" distance={16} immediate={true}>
            <header className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-semibold">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Edition Status: Pre-Event · Registration Open (Closes Jan 5, 2027)</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
                <KineticText as="span" immediate={true} text="KAIROS 2027 — Permanent Record" highlightWords={['Permanent', 'Record']} />
              </h1>
              <p className="text-base text-slate-200 leading-relaxed max-w-3xl speakable-answer">
                Permanent edition page for <strong className="text-white">{EVENT_CONFIG.officialName}</strong>, hosted at {EVENT_CONFIG.venue.name}, {EVENT_CONFIG.venue.address}. Organized by {EVENT_CONFIG.organizer.chapter}.
              </p>
            </header>
          </ScrollReveal>

          {/* Verified Pre-Event Baseline */}
          <ScrollReveal direction="up" distance={16}>
            <section className="rounded-3xl border border-slate-800 bg-slate-900/92 p-6 sm:p-8 space-y-5">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-white">Confirmed Edition Specification</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-300">
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <div className="text-xs font-mono text-purple-300">DATES (ASIA/KOLKATA)</div>
                  <p>Registration opened {EVENT_CONFIG.dates.registrationOpenedDisplay}. Online Round cutoff: {EVENT_CONFIG.dates.onlineRoundDeadlineDisplay}. Check-in: {EVENT_CONFIG.dates.checkInDisplay}. 48-hour clock: {EVENT_CONFIG.dates.competitionWindowDisplay}. Valedictory follows after clock end.</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <div className="text-xs font-mono text-sky-300">COMPETITION &amp; FEES</div>
                  <p>Two-stage format: Online Round Open Innovation ({EVENT_CONFIG.fees.onlineRound.display}) → Offline Grand Finale with multiple tracks revealed in person ({EVENT_CONFIG.fees.offlineRound.display}). Teams of 3–5 members.</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <div className="text-xs font-mono text-amber-300">COMBINED PRIZE VALUE</div>
                  <p>{AUTHORITATIVE_PRIZE_DESCRIPTION} Exact cash component confidential until the event.</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <div className="text-xs font-mono text-emerald-300">SPONSOR &amp; OFFICIAL PARTNERS</div>
                  <p>Confirmed official sponsor: {ELEVENLABS_SPONSOR.name}. Official registration partner (not a sponsor): {KONFHUB_PARTNER.name}. Official ecosystem partner (not a sponsor): {PROXC_PARTNER.name} ({PROXC_PARTNER.websiteUrl}). Official media partner (not a sponsor): {EVENTOPIA_PARTNER.name} ({EVENTOPIA_PARTNER.websiteUrl}). Official platform partner (not a sponsor): {GEEKSFORGEEKS_PARTNER.name} ({GEEKSFORGEEKS_PARTNER.websiteUrl}).</p>
                </div>
              </div>
            </section>
          </ScrollReveal>

          {/* Metrics Snapshot */}
          <ScrollReveal direction="up" distance={16}>
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-white">Edition Metrics &amp; Post-Event Audit Slots</h2>
              <div tabIndex={0} role="region" aria-label="KAIROS 2027 edition metrics table" className="overflow-x-auto">
                <table className="w-full text-left border-collapse border border-slate-800 rounded-2xl overflow-hidden text-xs sm:text-sm">
                  <caption className="sr-only">KAIROS 2027 Edition Metrics and Verification Status</caption>
                  <thead>
                    <tr className="bg-slate-950 border-b border-slate-800 text-xs font-mono text-purple-300 uppercase tracking-wider">
                      <th scope="col" className="px-4 py-3">Metric</th>
                      <th scope="col" className="px-4 py-3">Value</th>
                      <th scope="col" className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-slate-900/60">
                    {VERIFIED_METRICS_REGISTRY.map((item) => (
                      <tr key={item.id}>
                        <th scope="row" className="px-4 py-3 font-semibold text-white">{item.name}</th>
                        <td className="px-4 py-3 font-mono text-purple-200">{item.value}</td>
                        <td className="px-4 py-3 font-mono text-slate-400 uppercase">{item.verificationStatus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </ScrollReveal>

          {/* Post-Event Sections (Honest Pre-Event State) */}
          <ScrollReveal direction="up" distance={16}>
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/92 p-6 space-y-2">
                <h2 className="text-lg font-bold text-white">Offline Tracks, Results &amp; Winning Teams</h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Offline tracks and problem statements will be archived here after they are revealed in person on January 22, 2027. Final results, winning teams, and project summaries will be published after the valedictory ceremony concludes.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/92 p-6 space-y-2">
                <h2 className="text-lg font-bold text-white">Verified Photography &amp; Press Coverage</h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Approved event photographs, videos, sponsor acknowledgements, and independently published media coverage links will be added after January 24, 2027. No unverified or fabricated coverage is listed.
                </p>
              </div>
            </section>
          </ScrollReveal>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-2.5 text-xs text-slate-400 max-w-2xl">
              <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{EVENT_CONFIG.disclaimer.aws}</span>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={KONFHUB_PARTNER.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-xl btn-primary-themed text-xs font-bold text-white inline-flex items-center gap-1.5"
              >
                <span>Register on KonfHub</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/press"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-white/[0.06] border border-white/15 text-xs font-mono text-slate-200 inline-flex items-center gap-1.5"
              >
                <span>Press Kit</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
