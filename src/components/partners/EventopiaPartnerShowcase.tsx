'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Megaphone } from 'lucide-react';
import { EVENTOPIA_PARTNER } from '@/lib/config';
import { EventopiaBrandMark } from './EventopiaBrandMark';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

export interface EventopiaPartnerShowcaseProps {
  variant?: 'compact' | 'full';
}

export const EventopiaPartnerShowcase: React.FC<EventopiaPartnerShowcaseProps> = ({
  variant = 'compact',
}) => {
  const isFull = variant === 'full';

  return (
    <SpotlightCard
      enableTilt={true}
      beamBorder={true}
      maxTilt={2}
      spotlightColor="rgba(168, 117, 217, 0.16)"
      borderColor="rgba(231, 205, 255, 0.34)"
      className="rounded-3xl border border-white/15 bg-[#0d0d14]/95 p-6 sm:p-8 lg:p-10 shadow-2xl"
    >
      <div className="space-y-7">
        {/* Top Brand Lockup & Headline */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-7">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            {/* Do-follow backlink to Eventopia.in (intentionally no nofollow/sponsored/ugc) */}
            <a
              href={EVENTOPIA_PARTNER.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Eventopia.in — Official Media Partner"
              onClick={() => sound?.playClick()}
              className="self-start transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E7CDFF] rounded-2xl"
            >
              <EventopiaBrandMark size={isFull ? 'lg' : 'md'} variant="dark" />
            </a>

            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6C4294]/25 border border-[#E7CDFF]/35 text-[#E7CDFF] text-[11px] font-mono font-bold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E7CDFF] animate-pulse" />
                  <span>{EVENTOPIA_PARTNER.badge}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-slate-200 text-[11px] font-mono font-semibold">
                  {EVENTOPIA_PARTNER.role}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
                {EVENTOPIA_PARTNER.headline}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <a
                  href={EVENTOPIA_PARTNER.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E7CDFF] hover:text-white underline underline-offset-4 font-semibold"
                >
                  {EVENTOPIA_PARTNER.name}
                </a>{' '}
                has teamed up with KAIROS 2027 as our Official Media Partner — helping engineering students across India discover college fests, hackathons, tech events, and workshops in one place.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-center">
            <a
              href={EVENTOPIA_PARTNER.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                sound?.playClick();
                haptics?.medium();
              }}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E7CDFF] hover:bg-[#f0deff] text-[#160f20] text-xs font-bold transition shadow-lg shadow-purple-950/40"
            >
              <span>Visit Eventopia.in</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            {!isFull && (
              <Link
                href="/sponsors#eventopia"
                onClick={() => sound?.playClick()}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-xs font-mono font-semibold text-slate-200 hover:text-white transition"
              >
                <span>Partner Info</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E7CDFF]" />
              </Link>
            )}
          </div>
        </div>

        {/* Highlights Grid */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#E7CDFF]">
              <Megaphone className="w-4 h-4 text-[#C79FF0]" />
              <span>Student Discovery &amp; Media Reach</span>
            </div>
            <a
              href={EVENTOPIA_PARTNER.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-mono text-slate-400 hover:text-white inline-flex items-center gap-1"
            >
              <span>eventopia.in</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EVENTOPIA_PARTNER.highlights.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl p-5 border border-white/10 bg-[#14111c]/90 space-y-2"
              >
                <span className="text-[11px] font-mono font-bold text-[#C79FF0] block">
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
