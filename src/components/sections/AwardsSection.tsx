'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Trophy, ArrowRight, Clock, BookOpen, ExternalLink, Gift } from 'lucide-react';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { AnimatedCounter } from '@/components/animation/AnimatedCounter';
import { ElevenLabsBrandMark } from '@/components/sponsors/ElevenLabsBrandMark';
import { ELEVENLABS_SPONSOR } from '@/lib/config';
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
                text="₹14 Lakhs Total Prize Pool"
                highlightWords={['₹14', 'Lakhs']}
                highlightClassName="text-amber-300"
                className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight"
              />
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                ₹14,00,000 total prize pool (₹1,00,000 cash pool + ~₹13,00,000 in ElevenLabs AI voice credits across up to 375 on-campus finalists and winners) for KAIROS 2027 Open Innovation (Software &amp; Hardware).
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
                  src="/assets/visuals/trophy-pass.png"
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
                    <AnimatedCounter value={14} prefix="₹" suffix=" Lakhs" duration={1.4} />
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Total Prize Pool</span>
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
                ₹14,00,000
              </div>
              <h3 className="text-lg sm:text-xl font-bold font-display text-white tracking-wide mt-1 mb-2">
                ₹14 Lakhs Total Prize Pool
              </h3>
              <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-slate-200 mb-3">
                <span className="text-amber-300 font-semibold">₹1 Lakh Cash Pool</span>
                <span className="text-slate-500">+</span>
                <span className="text-sky-300 font-semibold">~₹13 Lakhs ElevenLabs Credits</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md font-sans mb-6 leading-relaxed">
                Compete in the 48-hour Chennai finale under Open Innovation (both Software and Hardware) for ₹1,00,000 in cash prizes plus ElevenLabs AI voice credits for every finalist and winning team.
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

        {/* Official Sponsor Perks & Special Category Rewards (ElevenLabs) */}
        <ScrollReveal direction="up" distance={18} delay={0.12}>
          <div className="mt-8 rounded-2xl border border-white/15 bg-[#0d0d14]/92 p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <a
                  href={ELEVENLABS_SPONSOR.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit ElevenLabs"
                  onClick={() => sound?.playClick()}
                  className="self-start"
                >
                  <ElevenLabsBrandMark size="sm" variant="dark" />
                </a>
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-sky-300">
                    <Gift className="w-3.5 h-3.5 text-sky-300" />
                    <span>Official Sponsor Rewards · {ELEVENLABS_SPONSOR.headline}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-display font-bold text-white">
                    ElevenLabs Participant &amp; Winner Coupons
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Every builder unlocks 1 month free Creator Tier access, plus extra paid-tier awards for the Overall Winning Team and Best Project Built with ElevenLabs.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={ELEVENLABS_SPONSOR.hackerGuideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound?.playClick()}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-xs font-mono font-semibold text-slate-200 hover:text-white transition"
                >
                  <BookOpen className="w-3.5 h-3.5 text-sky-300" />
                  <span>Hacker Guide</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
                <Link
                  href="/sponsors#elevenlabs"
                  onClick={() => sound?.playClick()}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/35 border border-purple-400/40 text-xs font-mono font-bold text-purple-200 hover:text-white transition"
                >
                  <span>Claim Instructions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
              {ELEVENLABS_SPONSOR.rewards.map((reward) => (
                <div
                  key={reward.id}
                  className={`rounded-xl p-4 border ${
                    reward.highlight
                      ? 'bg-purple-950/35 border-purple-400/40'
                      : 'bg-slate-950/75 border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-1.5">
                    <span className="text-slate-300 font-semibold">{reward.category}</span>
                    <span className="text-purple-300 font-bold">{reward.tier}</span>
                  </div>
                  <div className="text-xl font-mono font-black text-white">{reward.value}</div>
                  <div className="text-xs font-mono text-slate-400 mt-1">
                    {reward.duration} · <span className="text-sky-300 font-semibold">{reward.credits}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
