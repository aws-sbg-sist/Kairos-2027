'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calendar, ChevronDown } from 'lucide-react';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { TECHNICAL_TRACKS } from '@/lib/config';
import { PROBLEM_STATEMENTS } from '@/lib/problem-statements';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

export function TrackSelectorPanel() {
  const [trackId, setTrackId] = useState(TECHNICAL_TRACKS[0].id);
  const track = TECHNICAL_TRACKS.find((item) => item.id === trackId) || TECHNICAL_TRACKS[0];
  const statements = PROBLEM_STATEMENTS.filter((item) => item.trackId === track.id);

  return (
    <div className="cyber-beam-border rounded-3xl border border-slate-700/70 bg-aws-card/95 p-5 sm:p-8 shadow-2xl shadow-purple-950/40">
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
      <div role="tablist" aria-label="Technical track tabs" className="flex flex-wrap gap-2 pb-6">
        {TECHNICAL_TRACKS.map((item) => {
          const isSelected = item.id === track.id;
          return (
            <button
              key={item.id}
              id={`track-tab-${item.id}`}
              role="tab"
              aria-selected={isSelected}
              aria-controls={`track-panel-${item.id}`}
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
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
              <div className="mt-5 p-3.5 rounded-xl bg-gradient-to-r from-amber-500/20 via-purple-500/15 to-slate-950/85 border border-amber-500/35 text-xs flex items-center gap-3 text-slate-200 max-w-2xl shadow-md shadow-amber-950/20">
                <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
                  <Calendar className="w-3.5 h-3.5 text-amber-300" />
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
  );
}
