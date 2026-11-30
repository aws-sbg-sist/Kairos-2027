'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { sound } from '@/lib/audio';

export const MissionSection: React.FC = () => {
  const specs = [
    { key: '01 · Format', val: '48 Hours Non-Stop On-Campus Sprint' },
    { key: '02 · Venue', val: 'Indoor Stadium, Sathyabama IST (Chennai)' },
    { key: '03 · Squad Cap', val: '100 National Teams · 3 to 6 Builders Each' },
    { key: '04 · Screening', val: 'Online Round Abstract & POC Evaluation' },
    { key: '05 · Welfare', val: '7 Catered Meals, Midnight Drops & Bus Fleet' },
    { key: '06 · IP Charter', val: '100% Student Ownership · Zero Equity Claimed' },
  ];

  return (
    <section id="mission" className="relative py-16 lg:py-24 overflow-hidden bg-[#07070b] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Clean Editorial Header */}
        <ScrollReveal direction="up" distance={16}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-purple-300/90 block">
                Official Campus Edition · Category-1 University (NAAC A++)
              </span>
              <KineticText
                text="Built for Working Systems. Engineered at Sathyabama."
                highlightWords={['Sathyabama.']}
                className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight"
              />
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0d0d13] border border-white/15 text-xs font-mono text-slate-300 self-start md:self-auto shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-beacon" />
              <span>Sathyabama Indoor Stadium Arena</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Asymmetric Visual Showcase (7 cols) + Hairline Technical Spec Sheet (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: High-Contrast Spotlight Photograph */}
          <ScrollReveal direction="left" distance={20} className="lg:col-span-7">
            <SpotlightCard
              enableTilt={true}
              maxTilt={3}
              spotlightColor="rgba(238, 5, 242, 0.14)"
              borderColor="rgba(238, 5, 242, 0.38)"
              cursorLabel="ARENA"
              className="border border-white/15 bg-black group"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden">
                {/* HUD Frame Overlay Reticles */}
                <div className="pointer-events-none absolute top-3 left-3 z-20 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono text-slate-200 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-beacon" />
                  <span>SATHYABAMA INDOOR STADIUM · LIVE FLOOR</span>
                </div>

                <div className="absolute inset-0">
                  <Image
                    key="arena-floor-img"
                    src="/assets/visuals/arena-stage.jpg"
                    alt="Sathyabama Indoor Auditorium Hackathon Arena Live Floor"
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* Right: Interactive Spec Rows */}
          <ScrollReveal direction="right" distance={20} delay={0.08} className="lg:col-span-5 space-y-6">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {specs.map((row) => (
                <div
                  key={row.key}
                  className="py-3.5 px-2 -mx-2 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 transition-colors duration-200 hover:bg-white/[0.03] group/row"
                >
                  <span className="text-xs font-mono text-slate-400 group-hover/row:text-purple-300 transition-colors shrink-0">
                    {row.key}
                  </span>
                  <span className="text-sm font-medium text-white sm:text-right">
                    {row.val}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs font-mono">
              <a
                href="/assets/downloads/KAIROS_2027_Pitch_Template.pptx"
                download="KAIROS_2027_Pitch_Template.pptx"
                data-cursor-label="PPTX"
                onClick={() => sound?.playClick()}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-purple-950/50 hover:bg-purple-900/75 text-purple-200 hover:text-white border border-purple-500/35 hover:border-purple-400/60 inline-flex items-center gap-1.5 font-semibold transition-colors active:scale-[0.96] shine-hover"
              >
                <Download className="w-3.5 h-3.5 text-purple-300" />
                <span>Official Pitch Template (.pptx)</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1 text-xs font-mono">
              <Link
                href="/schedule"
                className="min-h-[44px] px-1 text-slate-200 hover:text-white inline-flex items-center gap-1.5 font-semibold group link-underline-sweep"
              >
                <span>48-Hour Event Schedule</span>
                <ArrowRight className="w-3.5 h-3.5 text-purple-400 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/rules"
                className="min-h-[44px] px-1 text-slate-400 hover:text-white inline-flex items-center gap-1.5 group link-underline-sweep"
              >
                <span>Rules &amp; Governance</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
