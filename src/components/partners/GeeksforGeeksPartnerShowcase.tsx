'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { GEEKSFORGEEKS_PARTNER } from '@/lib/config';
import { GeeksforGeeksBrandMark } from './GeeksforGeeksBrandMark';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

export interface GeeksforGeeksPartnerShowcaseProps {
  variant?: 'compact' | 'full';
}

export const GeeksforGeeksPartnerShowcase: React.FC<GeeksforGeeksPartnerShowcaseProps> = ({
  variant = 'compact',
}) => {
  const isFull = variant === 'full';

  return (
    <SpotlightCard
      enableTilt={true}
      beamBorder={true}
      maxTilt={2}
      spotlightColor="rgba(30, 149, 108, 0.16)"
      borderColor="rgba(30, 149, 108, 0.38)"
      className="rounded-3xl border border-white/15 bg-[#0d0d14]/95 p-6 sm:p-8 lg:p-10 shadow-2xl"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <a
            href={GEEKSFORGEEKS_PARTNER.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GeeksforGeeks — Official Platform Partner"
            onClick={() => sound?.playClick()}
            className="self-start transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1e956c] rounded-2xl"
          >
            <GeeksforGeeksBrandMark size={isFull ? 'lg' : 'md'} />
          </a>

          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1e956c]/20 border border-[#1e956c]/45 text-[#6ee7b7] text-[11px] font-mono font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] animate-pulse" />
                <span>{GEEKSFORGEEKS_PARTNER.badge}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-slate-200 text-[11px] font-mono font-semibold">
                {GEEKSFORGEEKS_PARTNER.role}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
              {GEEKSFORGEEKS_PARTNER.headline}
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              <strong className="text-white">{GEEKSFORGEEKS_PARTNER.name}</strong> has teamed up with KAIROS 2027 as our Official Platform Partner and will be conducting a coding contest alongside the event.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-center">
          <a
            href={GEEKSFORGEEKS_PARTNER.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              sound?.playClick();
              haptics?.medium();
            }}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1e956c] hover:bg-[#24ad7e] text-white text-xs font-bold transition shadow-lg shadow-emerald-950/40"
          >
            <span>Visit GeeksforGeeks</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          {!isFull && (
            <Link
              href="/sponsors#geeksforgeeks"
              onClick={() => sound?.playClick()}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-xs font-mono font-semibold text-slate-200 hover:text-white transition"
            >
              <span>Partner Info</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#34d399]" />
            </Link>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
};
