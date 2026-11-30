'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { PRIZE_POOL_CARDS } from '@/lib/config';
import { CheckCircle2, Lock, Sparkles, X } from 'lucide-react';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { AnimatedCounter } from '@/components/animation/AnimatedCounter';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

interface AwardsSectionProps {
  prizePoolConfirmed?: boolean;
}

export const AwardsSection: React.FC<AwardsSectionProps> = () => {
  const [showNotification, setShowNotification] = useState<boolean>(false);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleRewardsClick = () => {
    sound?.playClick();
    haptics?.medium();
    setShowNotification(true);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => {
      setShowNotification(false);
    }, 4500);
  };

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  return (
    <section id="awards" className="relative py-16 lg:py-24 overflow-hidden bg-[#09090d] border-t border-white/10">
      {/* Floating Interactive Toast Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 w-[92vw] max-w-md pointer-events-auto"
          >
            <div className="p-4 rounded-2xl bg-slate-950/95 border-2 border-amber-400/80 text-white shadow-2xl shadow-amber-950/60 backdrop-blur-xl flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0 mt-0.5">
                <Lock className="w-5 h-5 text-amber-300" />
              </div>
              <div className="flex-1 min-w-0 pr-2">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
                    Rewards Locked
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
                  Rewards and accolades will unlock once online rounds are over.
                </p>
                <p className="text-[11px] text-slate-300 mt-1 leading-normal">
                  All podium honors, category accolades, and prizes will be officially revealed once Online Round evaluations conclude.
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  sound?.playClick();
                  setShowNotification(false);
                }}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors shrink-0"
                aria-label="Dismiss notification"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <ScrollReveal direction="up" distance={16}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-300/90 block">
                National Podium Honors &amp; Institutional Accolades
              </span>
              <KineticText
                text="Awards, Honors &amp; Accolades"
                highlightWords={['Accolades']}
                highlightClassName="text-amber-300"
                className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight"
              />
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                National championship trophies, domain excellence citations, smart NFC arena credentials, and incubation mentorship for winning student builder squads.
              </p>
            </div>

            <Link
              href="/register"
              data-cursor-label="LOCKED"
              onClick={() => {
                sound?.playClick();
                haptics?.medium();
              }}
              className="min-h-[44px] text-xs font-mono font-semibold text-white hover:text-amber-200 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-amber-500/10 border border-white/15 hover:border-amber-400/50 transition-colors self-start md:self-auto shrink-0 active:scale-[0.96] shine-hover group"
            >
              <Lock className="w-3.5 h-3.5 text-amber-300" />
              <span>Registrations Opening Soon</span>
            </Link>
          </div>
        </ScrollReveal>

        {/* Studio Product Visual (5 cols) + Blurred Podium Breakdown (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Physical Trophy & NFC Credential Studio Photograph */}
          <ScrollReveal direction="left" distance={20} className="lg:col-span-5">
            <SpotlightCard
              enableTilt={true}
              maxTilt={5}
              spotlightColor="rgba(245, 158, 11, 0.22)"
              borderColor="rgba(251, 191, 36, 0.45)"
              cursorLabel="TROPHY"
              className="border border-white/15 bg-black group"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src="/assets/visuals/trophy-pass.jpg"
                  alt="Monolithic KAIROS Championship Trophy and Smart NFC Builder Credential"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              </div>
              <div className="p-5 bg-[#0d0d13] border-t border-white/10 grid grid-cols-3 gap-3 text-center">
                <div>
                  <span className="font-display font-bold text-base sm:text-lg text-amber-300 block tabular-nums">
                    <AnimatedCounter value={5} suffix=" Tracks" duration={1.4} />
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Track Honors</span>
                </div>
                <div className="border-x border-white/10">
                  <span className="font-display font-bold text-base sm:text-lg text-white block tabular-nums">
                    <AnimatedCounter value={100} suffix=" Teams" duration={1.6} />
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">National Finalists</span>
                </div>
                <div>
                  <span className="font-display font-bold text-base sm:text-lg text-emerald-400 block tabular-nums">
                    <AnimatedCounter value={3} prefix="Top " suffix=" Trophies" duration={1.8} />
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Podium Finishes</span>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* Right: Blurred Hairline Podium & Grants Rows with Click-to-Unlock Notification */}
          <ScrollReveal direction="right" distance={20} delay={0.08} className="lg:col-span-7">
            <div
              role="button"
              tabIndex={0}
              aria-label="Podium Rewards Locked - Click to view unlock details"
              onClick={handleRewardsClick}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleRewardsClick();
                }
              }}
              className="relative rounded-2xl border border-white/15 bg-black/60 p-4 sm:p-6 overflow-hidden cursor-pointer group/rewards focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all duration-300 hover:border-amber-400/40"
            >
              {/* Blurred Content */}
              <div className="filter blur-md opacity-35 select-none pointer-events-none transition-all duration-300 group-hover/rewards:blur-lg group-hover/rewards:opacity-25 space-y-6">
                <div className="divide-y divide-white/10 border-y border-white/10">
                  {PRIZE_POOL_CARDS.slice(0, 3).map((item, idx) => {
                    const isFirst = idx === 0;
                    return (
                      <div
                        key={item.position}
                        className={`py-5 px-4 rounded-xl transition-all duration-300 ${isFirst
                            ? 'bg-gradient-to-r from-amber-500/[0.09] via-amber-500/[0.04] to-transparent border border-amber-400/35 shadow-lg shadow-amber-950/30 my-1.5'
                            : 'border border-transparent'
                          }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${isFirst
                                  ? 'bg-amber-400 text-slate-950'
                                  : 'bg-white/10 text-white'
                                }`}
                            >
                              0{idx + 1}
                            </span>
                            <h3 className="font-display font-bold text-lg text-white">
                              {item.position}
                            </h3>
                          </div>
                          <span
                            className={`text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full border ${isFirst
                                ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
                                : 'border-white/15 bg-white/5 text-slate-300'
                              }`}
                          >
                            {item.badge}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {item.perks.map((perk) => (
                            <div key={perk} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                              <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isFirst ? 'text-amber-400' : 'text-emerald-400'}`} />
                              <span>{perk}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Semantic Honors Distribution Table */}
                <div className="overflow-x-auto pt-2 pb-2">
                  <table className="w-full text-left border-collapse border border-white/10 rounded-xl overflow-hidden text-xs">
                    <thead>
                      <tr className="bg-slate-950/80 border-b border-white/10 text-[11px] font-mono text-amber-300 uppercase tracking-wider">
                        <th scope="col" className="px-4 py-3">Podium Honor</th>
                        <th scope="col" className="px-4 py-3">Trophy &amp; Medals</th>
                        <th scope="col" className="px-4 py-3">Institutional Accolades</th>
                        <th scope="col" className="px-4 py-3">Ecosystem &amp; Mentorship</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 bg-slate-900/40">
                      <tr>
                        <th scope="row" className="px-4 py-3 font-bold text-white flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-amber-400" />
                          Grand Champion (1st Place)
                        </th>
                        <td className="px-4 py-3 font-mono font-bold text-amber-300">Gold Monolith Trophy &amp; Medals</td>
                        <td className="px-4 py-3 text-slate-200">National Champion Citation of Excellence</td>
                        <td className="px-4 py-3 text-slate-300">Direct VC &amp; Angel Incubation Fast-Track</td>
                      </tr>
                      <tr>
                        <th scope="row" className="px-4 py-3 font-bold text-white flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-slate-300" />
                          1st Runner-Up (2nd Place)
                        </th>
                        <td className="px-4 py-3 font-mono font-bold text-slate-200">Silver Monolith Trophy &amp; Medals</td>
                        <td className="px-4 py-3 text-slate-200">First Runner-Up Citation of Merit</td>
                        <td className="px-4 py-3 text-slate-300">Priority Enterprise Sponsor Mentorship</td>
                      </tr>
                      <tr>
                        <th scope="row" className="px-4 py-3 font-bold text-white flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-amber-600" />
                          2nd Runner-Up (3rd Place)
                        </th>
                        <td className="px-4 py-3 font-mono font-bold text-slate-200">Bronze Monolith Trophy &amp; Medals</td>
                        <td className="px-4 py-3 text-slate-200">Second Runner-Up Citation of Merit</td>
                        <td className="px-4 py-3 text-slate-300">Cloud Architecture Portfolio Showcase</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Compact Additional Honors Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-[#0d0d13] border border-white/10 space-y-1">
                    <span className="font-mono text-purple-300 font-bold block">Startup Fast-Track</span>
                    <p className="text-slate-400 leading-relaxed">
                      VC &amp; angel Demo Day introductions for finalist prototypes ready to spin out.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#0d0d13] border border-white/10 space-y-1">
                    <span className="font-mono text-emerald-400 font-bold block">Diversity &amp; Architecture</span>
                    <p className="text-slate-400 leading-relaxed">
                      Special honors for Best All-Women Squad &amp; Most Scalable Serverless Design.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#0d0d13] border border-white/10 space-y-1">
                    <span className="font-mono text-sky-400 font-bold block">All 100 Finalist Squads</span>
                    <p className="text-slate-400 leading-relaxed">
                      Official physical Certificates of Excellence, custom NFC builder credentials, and mentor roundtables.
                    </p>
                  </div>
                </div>
              </div>

              {/* Locked Glassmorphism Overlay with Unlock CTA */}
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center bg-black/60 backdrop-blur-[3px] transition-colors group-hover/rewards:bg-black/70">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center mb-3.5 shadow-xl shadow-amber-950/70 group-hover/rewards:scale-110 transition-transform">
                  <Lock className="w-6 h-6 text-amber-300" />
                </div>
                <h4 className="text-base sm:text-lg font-bold font-display text-white tracking-wide mb-1.5">
                  Rewards &amp; Accolades Locked
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 max-w-sm font-sans mb-3.5 leading-relaxed">
                  Podium rankings, trophies, and accolades will unlock once online rounds are over.
                </p>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold text-amber-300 bg-amber-500/15 border border-amber-400/40 group-hover/rewards:border-amber-300/80 group-hover/rewards:bg-amber-500/25 transition-all shadow-lg shadow-amber-950/50">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Click to view unlock details</span>
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
