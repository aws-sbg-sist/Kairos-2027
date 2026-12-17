'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Gift,
  Trophy,
  Award,
} from 'lucide-react';
import { ELEVENLABS_SPONSOR } from '@/lib/config';
import { ElevenLabsBrandMark } from './ElevenLabsBrandMark';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

export interface ElevenLabsSponsorShowcaseProps {
  variant?: 'compact' | 'full';
}

export const ElevenLabsSponsorShowcase: React.FC<ElevenLabsSponsorShowcaseProps> = ({
  variant = 'compact',
}) => {
  const isFull = variant === 'full';

  return (
    <SpotlightCard
      enableTilt={true}
      beamBorder={true}
      maxTilt={2}
      spotlightColor="rgba(56, 189, 248, 0.16)"
      borderColor="rgba(168, 85, 247, 0.45)"
      className="rounded-3xl border border-white/15 bg-[#0d0d14]/95 p-6 sm:p-8 lg:p-10 shadow-2xl"
    >
      <div className="space-y-8">
        {/* Top Brand Lockup & Headline */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <a
              href={ELEVENLABS_SPONSOR.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit ElevenLabs official website"
              onClick={() => sound?.playClick()}
              className="self-start transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-400 rounded-2xl"
            >
              <ElevenLabsBrandMark size={isFull ? 'lg' : 'md'} variant="dark" />
            </a>

            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-[11px] font-mono font-bold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{ELEVENLABS_SPONSOR.badge}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-300 text-[11px] font-mono font-semibold">
                  {ELEVENLABS_SPONSOR.role}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
                {ELEVENLABS_SPONSOR.headline}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {ELEVENLABS_SPONSOR.summary}
              </p>
            </div>
          </div>

          {!isFull && (
            <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-center">
              <Link
                href="/sponsors#elevenlabs"
                onClick={() => {
                  sound?.playClick();
                  haptics?.medium();
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl btn-primary-themed text-xs font-bold text-white shadow-lg shadow-purple-950/40 transition shine-hover"
              >
                <span>View Sponsor Perks</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>

        {/* 3-Tier Sponsor Rewards Breakdown */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-purple-300">
              <Gift className="w-4 h-4 text-purple-400" />
              <span>Participant &amp; Winner Reward Tiers</span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              Creator Tier · Pro Tier · Scale Tier
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ELEVENLABS_SPONSOR.rewards.map((reward) => {
              const isScale = reward.id === 'scale';
              const isPro = reward.id === 'pro';
              const Icon = isScale ? Award : isPro ? Trophy : Gift;

              return (
                <div
                  key={reward.id}
                  className={`rounded-2xl p-5 border flex flex-col justify-between transition-colors ${
                    isScale
                      ? 'bg-gradient-to-b from-purple-950/55 via-slate-900/95 to-slate-950/95 border-purple-400/50 shadow-lg shadow-purple-950/30'
                      : isPro
                        ? 'bg-slate-950/85 border-amber-400/35'
                        : 'bg-slate-950/85 border-sky-400/30'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded-full border ${
                          isScale
                            ? 'bg-purple-500/20 border-purple-400/45 text-purple-200'
                            : isPro
                              ? 'bg-amber-500/15 border-amber-400/35 text-amber-200'
                              : 'bg-sky-500/15 border-sky-400/35 text-sky-200'
                        }`}
                      >
                        {reward.tier}
                      </span>
                      <Icon
                        className={`w-4 h-4 ${
                          isScale
                            ? 'text-purple-300'
                            : isPro
                              ? 'text-amber-300'
                              : 'text-sky-300'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <h4 className="text-base sm:text-lg font-display font-bold text-white leading-snug">
                      {reward.category}
                    </h4>

                    <div className="mt-3 text-2xl sm:text-3xl font-mono font-black text-white tabular-nums">
                      {reward.value}
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-white/10 grid grid-cols-2 gap-2 text-xs font-mono">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                        Duration
                      </span>
                      <span className="text-slate-100 font-semibold">{reward.duration}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                        Credits
                      </span>
                      <span
                        className={`font-bold ${
                          isScale
                            ? 'text-purple-300'
                            : isPro
                              ? 'text-amber-300'
                              : 'text-sky-300'
                        }`}
                      >
                        {reward.credits}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-4 text-xs text-slate-400 leading-relaxed">
            {ELEVENLABS_SPONSOR.totalValueNote}
          </p>
        </div>
      </div>
    </SpotlightCard>
  );
};
