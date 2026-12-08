'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Trophy, ArrowRight, Clock } from 'lucide-react';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { AnimatedCounter } from '@/components/animation/AnimatedCounter';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';
import { useRegistrationWindow } from '@/hooks/useRegistrationWindow';

interface AwardsSectionProps {
  prizePoolConfirmed?: boolean;
}

export const AwardsSection: React.FC<AwardsSectionProps> = () => {
  const { isOpen: regOpen } = useRegistrationWindow();

  return (
    <section id="awards" className="relative py-16 lg:py-24 overflow-hidden bg-[#09090d]/72 neon-section-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <ScrollReveal direction="up" distance={16}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-300/90 block">
                Official Competition Prize Pool
              </span>
              <KineticText
                text="₹1 Lakh Prize Pool"
                highlightWords={['₹1', 'Lakh']}
                highlightClassName="text-amber-300"
                className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight"
              />
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                ₹1,00,000 total prize pool for KAIROS 2027 builders competing under Open Innovation (Software &amp; Hardware).
              </p>
            </div>

            <Link
              href="/register"
              data-cursor-label={regOpen ? 'REGISTER' : '12 AM IST'}
              onClick={() => {
                sound?.playClick();
                haptics?.medium();
              }}
              className="min-h-[44px] text-xs font-mono font-semibold text-white hover:text-amber-200 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-amber-500/10 border border-white/15 hover:border-amber-400/50 transition-colors self-start md:self-auto shrink-0 active:scale-[0.96] shine-hover group"
            >
              {regOpen ? (
                <>
                  <span>Register Your Interest</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                </>
              ) : (
                <>
                  <Clock className="w-3.5 h-3.5 text-amber-300" />
                  <span>Opens 12 AM IST</span>
                </>
              )}
            </Link>
          </div>
        </ScrollReveal>

        {/* Studio Product Visual (5 cols) + Locked Rewards Vault Card (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Physical Trophy & NFC Credential Studio Photograph */}
          <ScrollReveal direction="left" distance={20} className="lg:col-span-5">
            <SpotlightCard
              enableTilt={true}
              beamBorder={true}
              maxTilt={5}
              spotlightColor="rgba(245, 158, 11, 0.24)"
              borderColor="rgba(251, 191, 36, 0.5)"
              cursorLabel="TROPHY"
              className="border border-white/15 bg-black/90 group"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src="/assets/visuals/trophy-pass.jpg"
                  alt="KAIROS 2027 Championship Trophy and Smart NFC Builder Badge"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              </div>
              <div className="p-5 bg-[#0d0d13] border-t border-white/10 grid grid-cols-3 gap-3 text-center">
                <div>
                  <span className="font-display font-bold text-base sm:text-lg text-amber-300 block tabular-nums">
                    <AnimatedCounter value={1} prefix="₹" suffix=" Lakh" duration={1.4} />
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Prize Pool</span>
                </div>
                <div className="border-x border-white/10">
                  <span className="font-display font-bold text-base sm:text-lg text-white block tabular-nums">
                    <AnimatedCounter value={75} suffix=" Teams" duration={1.6} />
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">National Finalists</span>
                </div>
                <div>
                  <span className="font-display font-bold text-base sm:text-lg text-emerald-400 block tabular-nums">
                    <AnimatedCounter value={48} suffix=" Hours" duration={1.8} />
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Build Sprint</span>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* Right: Unlocked ₹1 Lakh Prize Pool Showcase Card */}
          <ScrollReveal direction="right" distance={20} delay={0.08} className="lg:col-span-7 flex">
            <SpotlightCard
              enableTilt={true}
              beamBorder={true}
              maxTilt={3}
              spotlightColor="rgba(245, 158, 11, 0.22)"
              borderColor="rgba(251, 191, 36, 0.45)"
              className="flex-1 w-full rounded-2xl border border-amber-400/25 bg-[#090910] min-h-[280px] sm:min-h-[340px] p-8 sm:p-10 flex flex-col items-center justify-center text-center shadow-xl shadow-black/50"
              contentClassName="flex flex-col items-center justify-center w-full"
            >
              <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center mb-4 shadow-xl shadow-amber-950/60">
                <Trophy className="w-8 h-8 text-amber-300" aria-hidden="true" />
              </div>

              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-[11px] font-mono font-bold uppercase tracking-wider mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Unlocked · Prize Pool Confirmed</span>
              </span>

              <div className="text-4xl sm:text-5xl font-display font-black text-amber-300 tracking-tight tabular-nums">
                ₹1,00,000
              </div>
              <h3 className="text-lg sm:text-xl font-bold font-display text-white tracking-wide mt-1 mb-2.5">
                ₹1 Lakh Prize Pool
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md font-sans mb-6 leading-relaxed">
                Compete in the 48-hour Chennai finale under Open Innovation (both Software and Hardware) for a ₹1 Lakh total prize pool.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/register"
                  onClick={() => {
                    sound?.playClick();
                    haptics?.medium();
                  }}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs font-mono transition shadow-lg shadow-amber-950/50"
                >
                  <span>{regOpen ? 'Register Your Interest' : 'Opens 12 AM IST'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/tracks"
                  onClick={() => {
                    sound?.playClick();
                    haptics?.light();
                  }}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-slate-200 hover:text-white font-mono text-xs font-semibold transition"
                >
                  <span>Explore Open Innovation</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
