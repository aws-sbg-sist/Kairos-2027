'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Layers,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Wrench,
  Award
} from 'lucide-react';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { KineticText } from '@/components/animation/KineticText';
import { ElevenLabsBrandMark } from '@/components/sponsors/ElevenLabsBrandMark';
import { ELEVENLABS_SPONSOR } from '@/lib/config';
import {
  OPEN_INNOVATION_BRIEF,
  OPEN_INNOVATION_MODES,
  OPEN_INNOVATION_PHASES,
  type BuildModeId
} from '@/lib/problem-statements';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

export interface OpenInnovationShowcaseProps {
  variant?: 'home' | 'full';
}

export function OpenInnovationShowcase({ variant = 'home' }: OpenInnovationShowcaseProps) {
  const [activeArchMode, setActiveArchMode] = useState<BuildModeId>('software');

  const activeMode =
    OPEN_INNOVATION_MODES.find((mode) => mode.id === activeArchMode) || OPEN_INNOVATION_MODES[0];

  const handleSelectArchMode = (modeId: BuildModeId) => {
    setActiveArchMode(modeId);
    sound?.playClick();
    haptics?.light();
  };

  return (
    <div className="space-y-8">
      {/* Unified Open Innovation Statement Mandate */}
      {variant === 'home' && (
        <ScrollReveal direction="up" distance={16}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-2">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-purple-300 mb-3">
                <Layers className="w-3.5 h-3.5 text-fuchsia-400" aria-hidden="true" />
                <span>{OPEN_INNOVATION_BRIEF.badge}</span>
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white">
                <KineticText
                  as="span"
                  text="Phase 1: Open Innovation — Software & Hardware"
                  highlightWords={['Software', 'Hardware']}
                />
              </h2>
              <p className="mt-3 text-slate-300 max-w-3xl text-sm sm:text-base leading-relaxed">
                {OPEN_INNOVATION_BRIEF.heroSummary}
              </p>
            </div>
            <Link
              href="/tracks"
              onClick={() => {
                sound?.playClick();
                haptics?.light();
              }}
              className="group min-h-[44px] inline-flex items-center gap-2 rounded-full border border-purple-500/35 bg-purple-950/50 hover:bg-purple-900/60 hover:border-purple-400 px-5 py-2.5 text-xs font-mono font-semibold text-purple-200 hover:text-white transition shrink-0 shadow-lg shadow-purple-950/30 self-start lg:self-auto"
            >
              <span>Full Competition Tracks Guide</span>
              <ArrowRight className="w-3.5 h-3.5 text-purple-300 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>
      )}

      {/* Core Idea Freedom Mandate Card */}
      <ScrollReveal direction="up" distance={18} immediate={variant === 'full'}>
        <div className="cyber-beam-border rounded-3xl border border-purple-500/35 bg-[#0d0d14]/94 p-6 sm:p-8 lg:p-9 shadow-2xl shadow-purple-950/20 relative overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-fuchsia-600/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-500/15 border border-fuchsia-400/35 text-fuchsia-200 text-xs font-mono font-semibold mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400" aria-hidden="true" />
                <span>Phase 1 (Online Round): {OPEN_INNOVATION_BRIEF.title} — Software, Hardware &amp; Hybrid</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white leading-snug">
                Stage 1 qualifies original ideas; Stage 2 reveals multiple offline tracks in person.
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                {OPEN_INNOVATION_BRIEF.coreMandate}
              </p>
            </div>

            <div className="lg:max-w-sm rounded-2xl border border-sky-400/30 bg-sky-950/30 p-4 sm:p-5 shrink-0">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-300 mb-2">
                <Cloud className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                <span>AWS Integration Policy</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                <strong className="text-white">Strongly encouraged, not mandatory.</strong> Using AWS services (Bedrock, Lambda, ECS, DynamoDB, S3, or IoT Core) adds technical depth; non-AWS stacks remain fully welcome.
              </p>
            </div>
          </div>

          <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-7">
            {OPEN_INNOVATION_BRIEF.freedomHighlights.map((highlight, idx) => (
              <div
                key={highlight.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-purple-400/40 transition-colors p-4"
              >
                <span className="text-[11px] font-mono font-bold text-purple-300 block mb-1.5">
                  0{idx + 1} · PILLAR
                </span>
                <p className="text-sm font-bold text-white mb-1">{highlight.title}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{highlight.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* Side-by-Side Software & Hardware Modes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {OPEN_INNOVATION_MODES.map((mode) => {
          const isSoftware = mode.id === 'software';
          const Icon = isSoftware ? Code2 : Cpu;
          const spotlightColor = isSoftware
            ? 'rgba(56, 189, 248, 0.16)'
            : 'rgba(16, 185, 129, 0.16)';
          const borderColor = isSoftware
            ? 'rgba(56, 189, 248, 0.45)'
            : 'rgba(16, 185, 129, 0.45)';

          return (
            <ScrollReveal key={mode.id} direction="up" distance={18} className="flex">
              <div
                id={isSoftware ? 'software-track' : 'hardware-track'}
                className="flex w-full scroll-mt-24"
              >
                <SpotlightCard
                  spotlightColor={spotlightColor}
                  borderColor={borderColor}
                  className="w-full rounded-3xl border border-white/12 bg-[#0d0d13]/94 p-6 sm:p-7 flex flex-col justify-between"
                  contentClassName="flex flex-col h-full justify-between"
                >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2.5 rounded-xl border ${
                          isSoftware
                            ? 'bg-sky-500/15 border-sky-400/35 text-sky-300'
                            : 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300'
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span
                        className={`text-xs font-mono font-bold uppercase tracking-wider ${
                          isSoftware ? 'text-sky-300' : 'text-emerald-300'
                        }`}
                      >
                        {mode.badge}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-slate-200">
                      {isSoftware ? 'Cloud / Web / AI / App' : 'IoT / Robotics / Embedded'}
                    </span>
                  </div>

                  <h3 className="text-2xl font-display font-bold text-white">{mode.title}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{mode.summary}</p>

                  {/* Idea Directions */}
                  <div className="mt-5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold mb-2.5 flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-purple-300" aria-hidden="true" />
                      <span>Open Idea Directions (Non-Restrictive)</span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {mode.ideaDirections.map((item) => (
                        <div
                          key={item.area}
                          className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                        >
                          <p className="text-xs font-bold text-white">{item.area}</p>
                          <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                            {item.examples}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Expectations */}
                  <div className="mt-5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold mb-2.5 flex items-center gap-1.5">
                      {isSoftware ? (
                        <ShieldCheck className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                      ) : (
                        <Wrench className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                      )}
                      <span>
                        {isSoftware ? 'Software Engineering Bar' : 'Hardware Bench & Safety Bar'}
                      </span>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                      {mode.buildExpectations.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isSoftware ? 'text-sky-400' : 'text-emerald-400'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Stack Tags */}
                <div className="mt-6 pt-5 border-t border-white/10">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-2">
                    Representative Stack Examples
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {mode.recommendedStacks.map((stack) => (
                      <span
                        key={stack}
                        className="rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[11px] font-mono text-slate-200"
                      >
                        {stack}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Interactive Reference System Architecture Flow */}
      <ScrollReveal direction="up" distance={18}>
        <div className="rounded-3xl border border-white/12 bg-[#0d0d13]/94 p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-purple-300 font-bold block">
                Interactive Reference Architecture
              </span>
              <h3 className="text-lg sm:text-xl font-display font-bold text-white mt-1">
                {activeMode.shortLabel} Pipeline Blueprint
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Select architecture blueprint mode"
              className="inline-flex rounded-xl bg-black/50 border border-white/12 p-1 self-start sm:self-auto"
            >
              {OPEN_INNOVATION_MODES.map((mode) => {
                const selected = mode.id === activeArchMode;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectArchMode(mode.id)}
                    className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      selected
                        ? 'bg-gradient-to-r from-[#ee05f2] to-[#7630d9] text-white shadow-md shadow-purple-950/40'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {mode.id === 'software' ? 'Software Flow' : 'Hardware + Hybrid Flow'}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {activeMode.architectureFlow.map((node) => (
              <div
                key={`${activeMode.id}-${node.step}`}
                className="rounded-2xl border border-purple-500/25 bg-black/40 p-4 sm:p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono font-bold text-purple-300">
                    {node.step} · STAGE
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-white mt-1">{node.label}</h4>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{node.detail}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10">
                  <span className="text-[11px] font-mono text-sky-300">{node.tech}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* Phase 2 Offline Grand Finale Tracks Disclosure */}
      <ScrollReveal direction="up" distance={16}>
        <div className="rounded-3xl border border-amber-400/30 bg-[#0d0d14]/94 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300 block">
              Phase 2 · Offline Grand Finale · Multiple Tracks (Undisclosed Until Kickoff)
            </span>
            <h3 className="text-lg sm:text-xl font-display font-bold text-white">
              Offline Tracks &amp; Problem Statements Revealed In Person
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {OPEN_INNOVATION_BRIEF.offlineTracksNote}
            </p>
          </div>
          <span className="inline-flex items-center px-3.5 py-2 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs font-mono font-semibold shrink-0 self-start lg:self-center">
            Revealed Jan 22, 2027 · In Person
          </span>
        </div>
      </ScrollReveal>

      {/* Full Page Extras: Open Inspiration Domains + Phase 1/2 Deliverables */}
      {variant === 'full' ? (
        <>
          <ScrollReveal direction="up" distance={18}>
            <div className="rounded-3xl border border-white/12 bg-[#0d0d13]/94 p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-fuchsia-300 font-bold">
                    Any Domain Accepted
                  </span>
                  <h3 className="text-xl font-display font-bold text-white mt-1">
                    Open Inspiration Domains (Zero Limits)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    Pick across any of these themes — or bring a completely novel idea from a domain not even listed below.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {OPEN_INNOVATION_BRIEF.inspirationDomains.map((domain) => (
                  <span
                    key={domain}
                    className="rounded-full border border-purple-400/30 bg-purple-950/40 px-3.5 py-1.5 text-xs font-mono text-purple-100"
                  >
                    {domain}
                  </span>
                ))}
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/10">
                {OPEN_INNOVATION_BRIEF.starterPrompts.map((tip, index) => (
                  <div key={tip} className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                    <span className="text-[11px] font-mono font-bold text-amber-300 block mb-1">
                      TIP 0{index + 1}
                    </span>
                    <p className="text-xs text-slate-200 leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {OPEN_INNOVATION_PHASES.map((phase) => (
              <ScrollReveal key={phase.phase} direction="up" distance={18}>
                <div className="rounded-3xl border border-white/12 bg-[#0d0d13]/94 p-6 sm:p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-300">
                        {phase.phase} · {phase.window}
                      </span>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-200">
                        {phase.badge}
                      </span>
                    </div>
                    <h3 className="text-xl font-display font-bold text-white">{phase.title}</h3>
                    <p className="text-sm text-slate-300 mt-2 leading-relaxed">{phase.summary}</p>
                    <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-slate-200">
                      {phase.checklist.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* ElevenLabs Sponsor Special Category */}
          <ScrollReveal direction="up" distance={18}>
            <div className="rounded-3xl border border-sky-400/35 bg-[#0d0d14]/94 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <a
                  href={ELEVENLABS_SPONSOR.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ElevenLabs"
                  className="self-start"
                >
                  <ElevenLabsBrandMark size="sm" variant="dark" />
                </a>
                <div className="space-y-1.5 max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-sky-300">
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Official Sponsor · ElevenLabs</span>
                  </span>
                  <h3 className="text-lg sm:text-xl font-display font-bold text-white">
                    Build with ElevenLabs AI Voice &amp; Audio
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Explore ElevenLabs APIs and tools for AI voice, audio, or conversational experiences. KAIROS 2027 features a confirmed total prize value of ₹14 lakh, combining cash prizes, technology credits and sponsor rewards.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/sponsors#elevenlabs"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-xl btn-primary-themed px-4 py-2.5 text-xs font-mono font-bold text-white transition"
                >
                  <span>Sponsor Details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </>
      ) : (
        <ScrollReveal direction="up" distance={16}>
          <div className="rounded-2xl border border-white/12 bg-[#0d0d13]/90 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-purple-300">
                <Rocket className="w-4 h-4 text-fuchsia-400" aria-hidden="true" />
                <span>Phase 1 Cutoff: Jan 5, 2027 (11:59 PM IST · ₹400/team) → Phase 2 Offline Finale: Jan 22–24, 2027 (₹400/person)</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                Phase 2 has multiple tracks and problem statements revealed in person at event start. Review full deliverables and the 200-point rubric.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/tracks"
                onClick={() => {
                  sound?.playClick();
                  haptics?.light();
                }}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-purple-400/40 bg-purple-600/20 hover:bg-purple-600/35 px-4 py-2.5 text-xs font-mono font-bold text-white transition"
              >
                <span>Open Innovation Guide</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <a
                href="https://konfhub.com/kairos-2027"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  sound?.playClick();
                  haptics?.medium();
                }}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ee05f2] to-[#7630d9] hover:from-[#ff2ef7] hover:to-[#8a45e8] px-4 py-2.5 text-xs font-mono font-bold text-white shadow-lg shadow-purple-950/40 transition"
              >
                <span>Register on KonfHub</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </ScrollReveal>
      )}
    </div>
  );
}
