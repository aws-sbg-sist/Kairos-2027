'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Briefcase, ExternalLink } from 'lucide-react';
import { PROXC_PARTNER } from '@/lib/config';
import { ProXCBrandMark } from './ProXCBrandMark';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

export interface ProXCPartnerShowcaseProps {
  variant?: 'compact' | 'full';
}

export const ProXCPartnerShowcase: React.FC<ProXCPartnerShowcaseProps> = ({
  variant = 'compact',
}) => {
  const isFull = variant === 'full';

  return (
    <SpotlightCard
      enableTilt={true}
      beamBorder={true}
      maxTilt={2}
      spotlightColor="rgba(255, 145, 0, 0.14)"
      borderColor="rgba(255, 145, 0, 0.38)"
      className="rounded-3xl border border-white/15 bg-[#0d0d14]/95 p-6 sm:p-8 lg:p-10 shadow-2xl"
    >
      <div className="space-y-7">
        {/* Top Brand Lockup & Headline */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-7">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <a
              href={PROXC_PARTNER.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit PROXC official website"
              onClick={() => sound?.playClick()}
              className="self-start transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF9100] rounded-2xl"
            >
              <ProXCBrandMark size={isFull ? 'lg' : 'md'} variant="dark" />
            </a>

            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF9100]/15 border border-[#FF9100]/40 text-[#FFB34D] text-[11px] font-mono font-bold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF9100] animate-pulse" />
                  <span>{PROXC_PARTNER.badge}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-slate-200 text-[11px] font-mono font-semibold">
                  {PROXC_PARTNER.role}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
                {PROXC_PARTNER.headline}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {PROXC_PARTNER.summary}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-center">
            <a
              href={PROXC_PARTNER.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                sound?.playClick();
                haptics?.medium();
              }}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF9100] hover:bg-[#ffa226] text-[#141313] text-xs font-bold transition shadow-lg shadow-orange-950/30"
            >
              <span>Explore PROXC</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            {!isFull && (
              <Link
                href="/sponsors#proxc"
                onClick={() => sound?.playClick()}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-xs font-mono font-semibold text-slate-200 hover:text-white transition"
              >
                <span>Partner Info</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FF9100]" />
              </Link>
            )}
          </div>
        </div>

        {/* Highlights Grid */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#FFB34D]">
              <Briefcase className="w-4 h-4 text-[#FF9100]" />
              <span>Career &amp; Startup Ecosystem Pathways</span>
            </div>
            <a
              href={PROXC_PARTNER.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-mono text-slate-400 hover:text-white inline-flex items-center gap-1"
            >
              <span>proxc.in</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROXC_PARTNER.highlights.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl p-5 border border-white/10 bg-[#141313]/90 space-y-2"
              >
                <span className="text-[11px] font-mono font-bold text-[#FF9100] block">
                  {item.label}
                </span>
                <h4 className="text-base font-display font-bold text-white leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
};
