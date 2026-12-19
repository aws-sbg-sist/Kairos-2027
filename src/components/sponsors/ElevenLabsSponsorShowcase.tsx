'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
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
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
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
            {isFull ? (
              <a
                href={ELEVENLABS_SPONSOR.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  sound?.playClick();
                  haptics?.medium();
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl btn-primary-themed text-xs font-bold text-white shadow-lg shadow-purple-950/40 transition shine-hover"
              >
                <span>Visit ElevenLabs</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <Link
                href="/sponsors#elevenlabs"
                onClick={() => {
                  sound?.playClick();
                  haptics?.medium();
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl btn-primary-themed text-xs font-bold text-white shadow-lg shadow-purple-950/40 transition shine-hover"
              >
                <span>View Sponsor Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>

        <p className="pt-4 border-t border-white/10 text-xs text-slate-400 leading-relaxed">
          {ELEVENLABS_SPONSOR.totalValueNote}
        </p>
      </div>
    </SpotlightCard>
  );
};
