import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { KineticText } from '@/components/animation/KineticText';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { TrackSelectorPanel } from '@/components/tracks/TrackSelectorPanel';
import { EVALUATION_CRITERIA, PROBLEM_STATEMENTS } from '@/lib/problem-statements';
import { getSiteUrl } from '@/lib/site';

export default function TracksPage() {
  const siteUrl = getSiteUrl();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Tracks & Problem Statements', item: `${siteUrl}/tracks` },
    ],
  };

  const problemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'KAIROS 2027 Official 48-Hour Hackathon Problem Statements (PS01–PS15)',
    description: 'Official technical problem statements across 5 innovation tracks at KAIROS 2027 in Chennai, Tamil Nadu.',
    numberOfItems: PROBLEM_STATEMENTS.length,
    itemListElement: PROBLEM_STATEMENTS.map((ps, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${ps.id}: ${ps.title}`,
      url: `${siteUrl}/tracks/${ps.id.toLowerCase()}`,
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-aws-snow relative overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(problemListSchema) }}
      />
      <Navbar />
      <main id="main-content" className="flex-grow pt-32 pb-24 relative z-10">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-12">
          <ScrollReveal direction="up" distance={14} immediate={true}>
            <p className="text-xs font-mono tracking-widest uppercase text-purple-300 mb-4">48-hour hackathon · Official challenges</p>
            <h1 className="text-4xl sm:text-6xl font-display font-black text-white tracking-tight max-w-4xl">
              <KineticText as="span" immediate={true} text="Find the problem worth building for." highlightWords={['worth', 'building', 'for.']} />
            </h1>
            <p className="mt-5 text-slate-300 text-lg max-w-2xl">
              Explore 15 official problem statements across five tracks. Select a track to inspect its three challenges.
            </p>
            <div className="mt-7 flex flex-wrap gap-2 text-xs font-mono text-slate-300">
              {['5 tracks', '15 problem statements', '48 hours', 'Software + hybrid'].map((label) => (
                <span key={label} className="rounded-full border border-purple-400/25 bg-purple-400/10 hover:border-purple-400/60 transition-colors px-3 py-1.5 backdrop-blur-sm">
                  {label}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6" aria-labelledby="track-selector-heading">
          <TrackSelectorPanel />
        </section>

        {/* Full Crawlable Challenge Directory */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-10">
          <ScrollReveal direction="up" distance={16}>
            <div className="rounded-2xl border border-white/10 bg-[#0d0d13]/94 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <h2 className="text-lg font-display font-bold text-white">All 15 Official Challenges (PS01–PS15)</h2>
                <span className="text-xs font-mono text-purple-300">Direct Quick Links</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {PROBLEM_STATEMENTS.map((ps) => (
                  <Link
                    key={ps.id}
                    href={`/tracks/${ps.id.toLowerCase()}`}
                    className="p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-purple-500/45 transition-all flex items-center justify-between gap-3 group"
                  >
                    <div className="min-w-0">
                      <span className="text-[11px] font-mono font-bold text-purple-300 block">{ps.id} · {ps.category}</span>
                      <span className="text-xs font-medium text-slate-200 group-hover:text-white truncate block">{ps.title}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-purple-300 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-10">
          <ScrollReveal direction="up" distance={18}>
            <div className="rounded-2xl border border-slate-700/70 bg-aws-card/94 p-6 sm:p-8 cyber-edge-card">
              <h2 className="text-xl font-display font-bold text-white">Common evaluation criteria</h2>
              <p className="text-sm text-slate-400 mt-2">Applies to all 15 statements · 100 published demo marks (+ 100 confidential fairness &amp; anti-collusion marks = 200 total points)</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-5">
                {EVALUATION_CRITERIA.map((item) => (
                  <div key={item.label} className="flex justify-between gap-3 rounded-xl bg-slate-950/60 border border-slate-700/60 hover:border-purple-500/40 transition-colors px-4 py-3 text-sm">
                    <span className="text-slate-200">{item.label}</span>
                    <strong className="text-purple-300 tabular-nums">{item.points}</strong>
                  </div>
                ))}
              </div>

              <div tabIndex={0} role="region" aria-label="Common evaluation criteria table" className="overflow-x-auto mt-6">
                <table className="w-full text-left border-collapse border border-slate-700/60 rounded-xl overflow-hidden text-sm">
                  <caption className="sr-only">KAIROS 2027 Hackathon Evaluation Rubric (200 Points Total)</caption>
                  <thead>
                    <tr className="bg-slate-950/80 border-b border-slate-700/60 text-xs font-mono text-purple-300 uppercase tracking-wider">
                      <th scope="col" className="px-4 py-3">Evaluation Criterion</th>
                      <th scope="col" className="px-4 py-3 text-right">Max Points</th>
                      <th scope="col" className="px-4 py-3 text-right">Scoring Weight</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {EVALUATION_CRITERIA.map((item) => (
                      <tr key={item.label} className="hover:bg-purple-950/20 transition-colors">
                        <td className="px-4 py-3 text-slate-200 font-medium">{item.label}</td>
                        <td className="px-4 py-3 text-right font-mono text-purple-300 font-bold tabular-nums">{item.points}</td>
                        <td className="px-4 py-3 text-right font-mono text-slate-400 tabular-nums">{(item.points / 2).toFixed(1)}%</td>
                      </tr>
                    ))}
                    <tr className="bg-slate-950/60 font-semibold text-slate-300 border-t border-slate-700/60">
                      <td className="px-4 py-3">Subtotal (Published Demonstration Rubric)</td>
                      <td className="px-4 py-3 text-right font-mono text-purple-300 tabular-nums">100</td>
                      <td className="px-4 py-3 text-right font-mono text-slate-400 tabular-nums">50.0%</td>
                    </tr>
                    <tr className="bg-purple-950/25 text-purple-200">
                      <td className="px-4 py-3">Confidential Fairness &amp; Anti-Collusion Review (Hidden Criteria)</td>
                      <td className="px-4 py-3 text-right font-mono text-purple-300 font-bold tabular-nums">100</td>
                      <td className="px-4 py-3 text-right font-mono text-purple-300 tabular-nums">50.0%</td>
                    </tr>
                    <tr className="bg-purple-950/40 font-bold text-white border-t-2 border-purple-500/50">
                      <td className="px-4 py-3">Total Maximum Composite Score</td>
                      <td className="px-4 py-3 text-right font-mono text-purple-200 tabular-nums">200</td>
                      <td className="px-4 py-3 text-right font-mono text-purple-200 tabular-nums">100%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>
      <Footer />
    </div>
  );
}
