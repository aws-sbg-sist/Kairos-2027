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
    { key: '01 · Stage 1', val: 'Online Round · Open Innovation (₹400 / team)' },
    { key: '02 · Stage 2', val: 'Offline Finale · Tracks Revealed In Person (₹400 / person)' },
    { key: '03 · Venue', val: 'Sathyabama Indoor Stadium, OMR, Chennai' },
    { key: '04 · Schedule', val: 'Check-in Jan 22 (9:30 AM) · 48h Clock 12:15 PM–12:15 PM IST' },
    { key: '05 · Capacity', val: '75 Finalist Teams · 225–375 Expected Builders (3–5 / team)' },
    { key: '06 · IP & Cloud', val: '100% Student IP · AWS Encouraged, Not Mandatory' },
  ];

  return (
    <section id="mission" className="relative py-16 lg:py-24 overflow-hidden bg-[#07070b]/68 neon-section-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Clean Editorial Header */}
        <ScrollReveal direction="up" distance={16}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-purple-300/90 block">
                Official Campus Edition · Category-1 University (NAAC A++)
              </span>
              <KineticText
                text="Build Real Working Systems at Sathyabama."
                highlightWords={['Sathyabama.']}
                className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight"
              />
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0d0d13] border border-white/15 text-xs font-mono text-slate-300 self-start md:self-auto shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-beacon" />
              <span>Sathyabama Indoor Stadium</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Asymmetric Visual Showcase (7 cols) + Technical Spec Sheet (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Spotlight Venue Photograph */}
          <ScrollReveal direction="left" distance={20} className="lg:col-span-7">
            <SpotlightCard
              enableTilt={true}
              beamBorder={true}
              maxTilt={3.5}
              spotlightColor="rgba(238, 5, 242, 0.18)"
              borderColor="rgba(238, 5, 242, 0.45)"
              cursorLabel="VENUE"
              className="border border-white/15 bg-black/90 group"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden">
                <div className="pointer-events-none absolute top-3 left-3 z-20 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono text-slate-200 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-beacon" />
                  <span>SATHYABAMA INDOOR STADIUM · CHENNAI</span>
                </div>

                <div className="absolute inset-0">
                  <Image
                    key="arena-floor-img"
                    src="/assets/visuals/arena-stage.webp"
                    alt="Sathyabama Indoor Stadium hackathon floor in Chennai"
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
