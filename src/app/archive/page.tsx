import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Archive, Calendar } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { EVENT_CONFIG } from '@/lib/config';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Event Archive | KAIROS Hackathon Edition History',
  description:
    'Permanent historical archive for KAIROS editions organized by AWS Student Builder Group — Sathyabama Institute of Science and Technology, preserving verified edition records year over year.',
  alternates: { canonical: `${siteUrl}/archive` },
  ...buildShareMetadata({
    path: '/archive',
    title: 'Event Archive — KAIROS Hackathon History',
    description: 'Permanent indexed edition records starting with KAIROS 2027 — Grand Edition.',
    alt: 'KAIROS Hackathon Event History & Edition Archive',
  }),
};

export default function ArchiveIndexPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Archive', item: `${siteUrl}/archive` },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-aws-snow relative overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />

      <main id="main-content" className="flex-grow pt-28 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto space-y-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-purple-300 transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-purple-300 font-mono">Event Archive</span>
          </nav>

          <ScrollReveal direction="up" distance={16} immediate={true}>
            <header className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/35 text-purple-300 text-xs font-mono font-semibold">
                <Archive className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                <span>Permanent Multi-Edition Record</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
                <KineticText as="span" immediate={true} text="KAIROS Edition Archive" highlightWords={['Archive']} />
              </h1>
              <p className="text-base text-slate-200 leading-relaxed max-w-2xl">
                Each edition of KAIROS retains its own permanent URL so historical facts, verified attendance, winning projects, and sponsor acknowledgements remain intact for future search and community reference without being overwritten by subsequent editions.
              </p>
            </header>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={18}>
            <div className="rounded-3xl border border-purple-500/35 bg-slate-900/92 p-6 sm:p-8 space-y-4 cyber-edge-card">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 text-emerald-300 font-bold">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Current Edition · Pre-Event Record</span>
                </span>
                <span className="text-slate-400">Jan 22–24, 2027 · Chennai</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-white">{EVENT_CONFIG.officialName}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Organized by {EVENT_CONFIG.organizer.chapter}. 75 finalist teams (225–375 expected builders), ₹14 lakh combined total prize value. Post-event winners, verified attendance, colleges/states represented, project summaries, and photography will be published to this permanent record after January 24, 2027.
              </p>
              <Link
                href="/archive/2027"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl btn-primary-themed text-xs font-bold text-white shine-hover"
              >
                <span>Open KAIROS 2027 Edition Record</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <p className="text-xs text-slate-400 leading-relaxed">
            Future editions (such as subsequent annual editions) will receive separate permanent archive routes only once officially authorized and dated. No future-edition dates or claims are published here.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
