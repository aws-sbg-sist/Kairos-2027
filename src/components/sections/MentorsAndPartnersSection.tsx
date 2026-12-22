'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { EVENT_CONFIG, JURY_AND_MENTORS_SHOWCASE, ECOSYSTEM_LOCKUPS } from '@/lib/config';
import { ArrowRight, Users, Building2, Award, GraduationCap } from 'lucide-react';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { ElevenLabsSponsorShowcase } from '@/components/sponsors/ElevenLabsSponsorShowcase';
import { KonfHubPartnerShowcase } from '@/components/partners/KonfHubPartnerShowcase';
import { ProXCPartnerShowcase } from '@/components/partners/ProXCPartnerShowcase';
import { EventopiaPartnerShowcase } from '@/components/partners/EventopiaPartnerShowcase';
import { GeeksforGeeksPartnerShowcase } from '@/components/partners/GeeksforGeeksPartnerShowcase';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

export const MentorsAndPartnersSection: React.FC = () => {
  return (
    <section id="mentors" className="relative py-16 lg:py-24 overflow-hidden bg-[#07070b]/68 neon-section-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Header */}
        <ScrollReveal direction="up" distance={16}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-purple-300/90 block">
                Evaluation Panel &amp; Grand Finale
              </span>
              <KineticText
                text="External Jury & Evaluation Panel"
                highlightWords={['External', 'Jury']}
                className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight"
              />
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Table-side checkpoints, live cloud architecture reviews, and Z-Score grand finale jury evaluation hosted at Sathyabama IST.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto shrink-0">
              <Link
                href="/rules#evaluation"
                data-cursor-label="CRITERIA"
                onClick={() => {
                  sound?.playClick();
                  haptics?.light();
                }}
                className="min-h-[44px] text-xs font-mono font-semibold text-slate-200 hover:text-white inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-purple-500/45 transition-colors active:scale-[0.96] shine-hover group"
              >
                <span>Judging Criteria</span>
                <ArrowRight className="w-3.5 h-3.5 text-purple-400 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Jury Panel Spotlight */}
        <ScrollReveal direction="up" distance={18} delay={0.08}>
          <SpotlightCard
            enableTilt={true}
            beamBorder={true}
            maxTilt={2.5}
            spotlightColor="rgba(245, 158, 11, 0.18)"
            borderColor="rgba(251, 191, 36, 0.45)"
            className="p-6 sm:p-10 bg-[#0d0d13]/90 border border-white/15 rounded-2xl w-full"
          >
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <Award className="w-5 h-5 text-amber-300" />
                  <span className="text-xs sm:text-sm font-mono font-semibold text-slate-200 uppercase tracking-wider">
                    External Jury Panel
                  </span>
                </div>
                <span className="text-xs font-mono font-bold px-3 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-400/25">
                  {JURY_AND_MENTORS_SHOWCASE.externalPanelNote.status}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug font-display">
                  {JURY_AND_MENTORS_SHOWCASE.externalPanelNote.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
                  {JURY_AND_MENTORS_SHOWCASE.externalPanelNote.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm font-mono">
                <Link
                  href="/sponsors"
                  data-cursor-label="PARTNER"
                  className="min-h-[44px] px-1 text-white hover:text-amber-300 font-semibold inline-flex items-center gap-2 group link-underline-sweep"
                >
                  <span>Join Jury / Sponsor a Track</span>
                  <ArrowRight className="w-4 h-4 text-amber-300 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <a
                  href={`mailto:${EVENT_CONFIG.organizer.contactEmail}`}
                  className="min-h-[44px] px-1 text-slate-400 hover:text-white inline-flex items-center gap-1.5 link-underline-sweep"
                >
                  <span>Contact Partnerships Desk</span>
                </a>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>

        {/* Confirmed Official Sponsors & Registration Partner */}
        <div className="pt-4 border-t border-white/10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-300 font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span>Confirmed Sponsor &amp; Official Partners</span>
            </div>
            <Link
              href="/sponsors#confirmed-sponsors"
              className="min-h-[44px] px-1 text-xs font-mono text-purple-300 hover:text-white inline-flex items-center gap-1.5 group link-underline-sweep"
            >
              <span>All Partners &amp; Sponsors</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <ScrollReveal direction="up" distance={16} delay={0.08}>
            <KonfHubPartnerShowcase variant="compact" />
          </ScrollReveal>

          <ScrollReveal direction="up" distance={16} delay={0.1}>
            <ProXCPartnerShowcase variant="compact" />
          </ScrollReveal>

          <ScrollReveal direction="up" distance={16} delay={0.11}>
            <GeeksforGeeksPartnerShowcase variant="compact" />
          </ScrollReveal>

          <ScrollReveal direction="up" distance={16} delay={0.12}>
            <EventopiaPartnerShowcase variant="compact" />
          </ScrollReveal>

          <ScrollReveal direction="up" distance={16} delay={0.14}>
            <ElevenLabsSponsorShowcase variant="compact" />
          </ScrollReveal>
        </div>

        {/* Institutional & Community Ecosystem Strip */}
        <div className="pt-4 border-t border-white/10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Building2 className="w-3.5 h-3.5 text-purple-400" />
              <span>HOST ECOSYSTEM &amp; GOVERNANCE AFFILIATIONS</span>
            </div>
            <Link
              href="/sponsors"
              className="min-h-[44px] px-1 text-xs font-mono text-purple-300 hover:text-white inline-flex items-center gap-1.5 group link-underline-sweep"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Corporate &amp; Community Partners Welcome</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {ECOSYSTEM_LOCKUPS.map((item) => (
              <div
                key={item.name}
                className="p-4 rounded-xl bg-[#0d0d13] border border-white/10 cyber-edge-card flex items-center gap-3.5 group"
              >
                {item.type === 'Host Institution' ? (
                  <div className="relative w-12 h-12 rounded-xl bg-white ring-1 ring-white/15 shadow-sm p-0.5 shrink-0 overflow-hidden">
                    <Image
                      src="/assets/sist-logo.png"
                      alt="Sathyabama Institute of Science and Technology"
                      fill
                      sizes="48px"
                      className="object-contain"
                    />
                  </div>
                ) : item.type === 'Organizing Chapter' ? (
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-white/15 shrink-0">
                    <Image
                      src="/assets/aws-sbg-logo.png"
                      alt="AWS Student Builder Group"
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-purple-950/50 border border-purple-500/25 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5 text-purple-300" aria-hidden="true" />
                  </div>
                )}
                <div className="min-w-0">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-purple-300/90 block mb-0.5">
                    {item.type}
                  </span>
                  <div className="text-sm font-bold text-white group-hover:text-purple-200 transition-colors">{item.name}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
