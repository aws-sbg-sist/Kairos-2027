import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { KineticText } from '@/components/animation/KineticText';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { TrackSelectorPanel } from '@/components/tracks/TrackSelectorPanel';
import { EVALUATION_CRITERIA, OPEN_INNOVATION_BRIEF } from '@/lib/problem-statements';
import { getSiteUrl } from '@/lib/site';

export default function TracksPage() {
  const siteUrl = getSiteUrl();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Tracks & Two-Stage Format', item: `${siteUrl}/tracks` },
    ],
  };

  const problemSchema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: 'KAIROS 2027 Two-Stage Competition Format: Online Open Innovation & Offline Tracks',
    description: OPEN_INNOVATION_BRIEF.coreMandate,
    url: `${siteUrl}/tracks`,
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-aws-snow relative overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(problemSchema) }}
      />
      <Navbar />
      <main id="main-content" className="flex-grow pt-32 pb-24 relative z-10">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-12">
          <ScrollReveal direction="up" distance={14} immediate={true}>
            <p className="text-xs font-mono tracking-widest uppercase text-purple-300 mb-4">
              Two-Stage Competition Format · Online Open Innovation → Offline Multiple Tracks
            </p>
            <h1 className="text-4xl sm:text-6xl font-display font-black text-white tracking-tight max-w-4xl">
              <KineticText
                as="span"
                immediate={true}
                text="Competition Tracks & Two-Stage Format."
                highlightWords={['Tracks', 'Two-Stage', 'Format.']}
              />
            </h1>
            <p className="mt-5 text-slate-300 text-lg max-w-3xl leading-relaxed">
              Phase 1 (Online Round, ₹400/team, cutoff Jan 5, 2027 at 11:59 PM IST) is an Open Innovation challenge open to software, hardware, and hybrid ideas. Phase 2 (Offline Grand Finale, ₹400/person) brings 75 finalist teams to Chennai for multiple tracks and problem statements revealed in person at event start.
            </p>
            <div className="mt-7 flex flex-wrap gap-2 text-xs font-mono text-slate-200">
              {[
                'Phase 1: Online Open Innovation',
                'Software, Hardware & Hybrid',
                'Phase 2: Multiple Tracks (Revealed In Person)',
                'AWS Encouraged, Not Mandatory',
                '75 Finalist Teams · 48h Clock',
              ].map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-purple-400/25 bg-purple-400/10 hover:border-purple-400/60 transition-colors px-3 py-1.5 backdrop-blur-sm"
                >
                  {label}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6" aria-label="Open Innovation Software and Hardware Specification">
          <TrackSelectorPanel />
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-10">
          <ScrollReveal direction="up" distance={18}>
            <div className="rounded-2xl border border-slate-700/70 bg-aws-card/94 p-6 sm:p-8 cyber-edge-card">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-display font-bold text-white">Evaluation criteria</h2>
                  <p className="text-sm text-slate-300 mt-1">
                    Applies equally to Software, Hardware, and Hybrid Open Innovation teams · 100 published demo marks (+ 100 confidential fairness &amp; anti-collusion marks = 200 total points)
                  </p>
                </div>
                <Link
                  href="/rules#evaluation"
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-mono font-bold text-purple-300 hover:text-white transition-colors shrink-0"
                >
                  <span>Full Rules &amp; Normalization</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-5">
                {EVALUATION_CRITERIA.map((item) => (
                  <div
                    key={item.label}
                    className="flex justify-between gap-3 rounded-xl bg-slate-950/60 border border-slate-700/60 hover:border-purple-500/40 transition-colors px-4 py-3 text-sm"
                  >
                    <span className="text-slate-200">{item.label}</span>
                    <strong className="text-purple-300 tabular-nums">{item.points}</strong>
                  </div>
                ))}
              </div>

              <div tabIndex={0} role="region" aria-label="Open Innovation evaluation criteria table" className="overflow-x-auto mt-6">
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
