'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { TECHNICAL_TRACKS } from '@/lib/config';
import { EVALUATION_CRITERIA, PROBLEM_STATEMENTS } from '@/lib/problem-statements';
import { getSiteUrl } from '@/lib/site';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

export default function TracksPage() {
  const [trackId, setTrackId] = useState(TECHNICAL_TRACKS[0].id);
  const track = TECHNICAL_TRACKS.find((item) => item.id === trackId) || TECHNICAL_TRACKS[0];
  const statements = PROBLEM_STATEMENTS.filter((item) => item.trackId === track.id);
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
          <div className="cyber-beam-border rounded-3xl border border-slate-700/70 bg-aws-card/90 backdrop-blur-xl p-5 sm:p-8 shadow-2xl shadow-purple-950/40">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-7">
              <div>
                <h2 id="track-selector-heading" className="text-2xl font-display font-bold text-white">Select a track</h2>
                <p className="text-sm text-slate-400 mt-1">Pick a track to view its problem statements below.</p>
              </div>
              <div className="relative w-full sm:w-96">
                <label htmlFor="track-select" className="sr-only">Technical track</label>
                <select
                  id="track-select"
                  value={trackId}
                  onChange={(event) => {
                    sound?.playClick();
                    haptics?.light();
                    setTrackId(event.target.value);
                  }}
                  className="w-full min-h-[48px] appearance-none rounded-xl border border-purple-400/50 bg-slate-950/90 px-4 py-3.5 pr-10 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-purple-400 transition-colors hover:border-purple-400"
                >
                  {TECHNICAL_TRACKS.map((item) => (
                    <option key={item.id} value={item.id}>Track {item.number} — {item.title}</option>
                  ))}
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-4 w-4 h-4 text-purple-300" />
              </div>
            </div>

            {/* Quick desktop/mobile pill selector tabs */}
            <div className="flex flex-wrap gap-2 pb-6">
              {TECHNICAL_TRACKS.map((item) => {
                const isSelected = item.id === track.id;
                return (
                  <button
                    key={item.id}
                    id={`track-tab-${item.id}`}
                    type="button"
                    onClick={() => {
                      sound?.playClick();
                      haptics?.light();
                      setTrackId(item.id);
                    }}
                    className={`relative min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-colors ${isSelected ? 'text-white' : 'text-slate-400 hover:text-white bg-white/[0.03] border border-white/10'
                      }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="tracks-page-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-purple-950/85 border border-purple-400/60 shadow-md shadow-purple-900/50 z-0"
                      />
                    )}
                    <span className="relative z-10">TRACK {item.number} · {item.shortTitle}</span>
                  </button>
                );
              })}
            </div>

            <div className="border-t border-white/10 pt-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={track.id}
                  id={`track-panel-${track.id}`}
                  role="tabpanel"
                  aria-labelledby={`track-tab-${track.id}`}
                  initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-mono text-purple-300">TRACK {track.number} / 05</p>
                    <Link
                      href={`/tracks/${track.id}`}
                      className="min-h-[36px] inline-flex items-center gap-1 text-xs font-mono text-sky-300 hover:text-white transition-colors link-underline-sweep"
                    >
                      <span>Full Track Guide &amp; AWS Stacks</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mt-2">{track.title}</h3>
                  <p className="mt-3 max-w-3xl text-slate-300">{track.shortDescription}</p>

                  {track.id === 'open-enterprise' && (
                    <div className="mt-5 p-3.5 rounded-xl bg-gradient-to-r from-amber-500/15 via-purple-500/10 to-transparent border border-amber-500/35 text-xs flex items-center gap-3 text-slate-200 max-w-2xl backdrop-blur-md shadow-md shadow-amber-950/20">
                      <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
                        <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                      </div>
                      <div className="leading-snug">
                        <span className="font-mono font-bold text-amber-300 mr-1.5 uppercase text-[11px] tracking-wider">Special Notice:</span>
                        <span>More Problem Statements will be introduced on <strong>December 31st</strong> — carrying special evaluation value.</span>
                      </div>
                    </div>
                  )}

                  <div className="grid md:grid-cols-3 gap-4 mt-8">
                    {statements.map((statement, idx) => (
                      <motion.div
                        key={statement.id}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <SpotlightCard
                          enableTilt={true}
                          maxTilt={4}
                          spotlightColor="rgba(238, 5, 242, 0.16)"
                          borderColor="rgba(238, 5, 242, 0.45)"
                          cursorLabel="SPEC"
                          className="border border-slate-700/70 bg-slate-950/80 p-5 group h-full"
                        >
                          <article className="flex flex-col h-full">
                            <div className="flex items-center justify-between gap-3">
                              <span className="font-mono text-sm font-bold px-2 py-0.5 rounded bg-purple-950/60 border border-purple-500/35 text-purple-300">
                                {statement.id}
                              </span>
                              <span className="text-[11px] text-slate-300 rounded-full border border-slate-600 px-2.5 py-0.5">
                                {statement.category === 'Software' ? 'Software' : 'Hardware + Software'}
                              </span>
                            </div>
                            <h4 className="text-lg font-bold text-white leading-snug mt-5 group-hover:text-purple-200 transition-colors">
                              {statement.title}
                            </h4>
                            <p className="text-xs text-purple-300 mt-3">{statement.domain}</p>
                            <p className="text-sm text-slate-300 leading-relaxed mt-4 flex-grow">{statement.challenge}</p>
                            <Link
                              href={`/tracks/${statement.id.toLowerCase()}`}
                              onClick={() => sound?.playClick()}
                              className="min-h-[44px] mt-5 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-purple-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-400 rounded link-underline-sweep self-start"
                              aria-label={`View problem statement ${statement.id}: ${statement.title}`}
                            >
                              <span>View Problem Statement</span>
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                          </article>
                        </SpotlightCard>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Full Crawlable Challenge Directory */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-10">
          <ScrollReveal direction="up" distance={16}>
            <div className="rounded-2xl border border-white/10 bg-[#0d0d13]/85 backdrop-blur-md p-6 sm:p-8">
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
            <div className="rounded-2xl border border-slate-700/70 bg-aws-card/90 backdrop-blur-md p-6 sm:p-8 cyber-edge-card">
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
