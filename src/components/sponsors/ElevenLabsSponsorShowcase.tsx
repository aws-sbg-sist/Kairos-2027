'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Gift,
  MessageSquare,
  PlayCircle,
  Sparkles,
  Trophy,
  Award,
  ShieldCheck,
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

          <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-center">
            <a
              href={ELEVENLABS_SPONSOR.hackerGuideUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                sound?.playClick();
                haptics?.light();
              }}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-sky-400/50 text-xs font-mono font-semibold text-white transition shine-hover"
            >
              <BookOpen className="w-4 h-4 text-sky-300 shrink-0" />
              <span>ElevenLabs Hacker Guide</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>

            {!isFull && (
              <Link
                href="/sponsors#elevenlabs"
                onClick={() => {
                  sound?.playClick();
                  haptics?.medium();
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl btn-primary-themed text-xs font-bold text-white shadow-lg shadow-purple-950/40 transition shine-hover"
              >
                <span>Redemption &amp; Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* 3-Tier Sponsor Rewards Breakdown */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-purple-300">
              <Gift className="w-4 h-4 text-purple-400" />
              <span>Participant &amp; Winner Coupon Breakdown</span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              Creator Tier · Pro Tier · Scale Tier
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ELEVENLABS_SPONSOR.rewards.map((reward) => {
              const isScale = reward.id === 'scale';
              const isPro = reward.id === 'pro';
              const Icon = isScale ? Sparkles : isPro ? Trophy : Award;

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

        {/* Full-Variant Coupon Redemption Guide & Developer Links */}
        {isFull && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-white/10">
            {/* 5-Step Coupon Redemption */}
            <div className="lg:col-span-7 rounded-2xl bg-slate-950/85 border border-slate-800 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-base sm:text-lg font-display font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Participant Coupon Redemption Guide</span>
                </h4>
                <a
                  href={ELEVENLABS_SPONSOR.redemptionVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-sky-300 hover:text-white inline-flex items-center gap-1.5 underline decoration-sky-500/40"
                >
                  <PlayCircle className="w-3.5 h-3.5" />
                  <span>Watch Video Tutorial</span>
                </a>
              </div>

              <ol className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                {ELEVENLABS_SPONSOR.redemptionSteps.map((stepText, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-purple-950/80 border border-purple-400/40 text-purple-200 text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{stepText}</span>
                  </li>
                ))}
              </ol>

              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-2.5 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{ELEVENLABS_SPONSOR.emailVerificationNote}</span>
              </div>
            </div>

            {/* Official ElevenLabs Builder Resources */}
            <div className="lg:col-span-5 rounded-2xl bg-slate-950/85 border border-slate-800 p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <h4 className="text-base sm:text-lg font-display font-bold text-white">
                  Official Builder Resources
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Build lifelike voice synthesis, real-time transcription, sound effects, dubbing, and multi-language conversational agents with ElevenAgents and ElevenAPI — and compete for the <strong className="text-white">Best Project Built with ElevenLabs</strong> award.
                </p>

                <div className="space-y-2 pt-1 text-xs font-mono">
                  <a
                    href={ELEVENLABS_SPONSOR.discordUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/35 border border-indigo-400/40 text-indigo-200 hover:text-white flex items-center justify-between transition"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      <span>Join ElevenLabs Discord (#coupon-codes)</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={ELEVENLABS_SPONSOR.hackerGuideUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-slate-200 hover:text-white flex items-center justify-between transition"
                  >
                    <span className="inline-flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-sky-300" />
                      <span>Open ElevenLabs Hacker Guide</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={ELEVENLABS_SPONSOR.redemptionVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-slate-200 hover:text-white flex items-center justify-between transition"
                  >
                    <span className="inline-flex items-center gap-2">
                      <PlayCircle className="w-4 h-4 text-rose-300" />
                      <span>Coupon Redemption Video Tutorial</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono text-slate-400">
                <a
                  href={ELEVENLABS_SPONSOR.signUpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline decoration-white/20"
                >
                  ElevenLabs Sign Up ↗
                </a>
                <a
                  href={ELEVENLABS_SPONSOR.apiDocsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline decoration-white/20"
                >
                  ElevenAPI Docs ↗
                </a>
                <a
                  href={ELEVENLABS_SPONSOR.agentsQuickstartUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline decoration-white/20"
                >
                  ElevenAgents Quickstart ↗
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </SpotlightCard>
  );
};
