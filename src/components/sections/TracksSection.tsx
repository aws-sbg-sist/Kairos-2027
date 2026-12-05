'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { TECHNICAL_TRACKS } from '@/lib/config';
import { PROBLEM_STATEMENTS } from '@/lib/problem-statements';
import { Cpu, Server, ShieldCheck, Leaf, ArrowRight, Layers, Terminal, Calendar } from 'lucide-react';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

interface TracksSectionProps {
  onSelectTrack?: (trackTitle: string) => void;
}

const ARCH_DIAGRAMS: Record<string, { ingress: string; core: string[]; storage: string; output: string }> = {
  'agentic-ai': {
    ingress: 'Multimodal Input',
    core: ['Amazon Bedrock', 'Agent Router (Lambda)'],
    storage: 'OpenSearch Vector + DynamoDB',
    output: 'Verified Action & Audit',
  },
  'cloud-native': {
    ingress: 'High-Concurrency Traffic',
    core: ['EventBridge / SQS', 'ECS Fargate Workers'],
    storage: 'DynamoDB Global + Aurora',
    output: 'SLO Alerts (OTel)',
  },
  'edge-iot': {
    ingress: 'ESP32 / Greengrass Edge',
    core: ['AWS IoT Core MQTT', 'Anomaly Inference'],
    storage: 'Amazon Timestream DB',
    output: 'Grid Dispatch & Alerts',
  },
  'fintech-trust': {
    ingress: 'Encrypted Ledger Payload',
    core: ['WAF + Cognito Auth', 'AWS KMS / Fraud ML'],
    storage: 'Aurora Serverless v2',
    output: 'Explainable Risk Score',
  },
  'open-enterprise': {
    ingress: 'Institutional Requests',
    core: ['API Gateway + Textract', 'SageMaker Pipeline'],
    storage: 'S3 Vault + Relational DB',
    output: 'Automated Routing Hub',
  },
};

export const TracksSection: React.FC<TracksSectionProps> = () => {
  const [activeId, setActiveId] = useState(TECHNICAL_TRACKS[0].id);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Cpu': return Cpu;
      case 'Server': return Server;
      case 'ShieldCheck': return ShieldCheck;
      case 'Leaf': return Leaf;
      case 'Layers': return Layers;
      default: return Layers;
    }
  };

  const activeTrack = TECHNICAL_TRACKS.find((t) => t.id === activeId) || TECHNICAL_TRACKS[0];
  const activeStatements = PROBLEM_STATEMENTS.filter((ps) => ps.trackId === activeTrack.id);
  const diagram = ARCH_DIAGRAMS[activeTrack.id] || ARCH_DIAGRAMS['agentic-ai'];

  return (
    <section id="tracks" className="relative py-16 lg:py-24 overflow-hidden bg-[#07070b]/70 neon-section-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <ScrollReveal direction="up" distance={16}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-purple-300/90 block">
                5 Enterprise Tracks · 15 Official Challenges
              </span>
              <KineticText
                text="The Five Innovation Tracks"
                highlightWords={['Tracks']}
                className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight"
              />
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Select a domain below to inspect its reference cloud flow and official problem statements.
              </p>
            </div>

            <div className="flex w-full flex-col sm:w-auto sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 min-w-0">
              <Link
                href="/tracks"
                data-cursor-label="BROWSE"
                onClick={() => {
                  sound?.playClick();
                  haptics?.medium();
                }}
                className="min-h-[44px] max-w-full px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white btn-primary-themed shadow-lg shadow-purple-900/30 inline-flex items-center justify-center gap-2 text-center active:scale-[0.96] shine-hover transition-transform group"
              >
                <span>Browse All 15 Challenges</span>
                <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Clean 2-Pane Developer Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Sliding Track Selector List (5 cols) */}
          <div
            role="tablist"
            aria-label="Innovation tracks"
            className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10"
          >
            {TECHNICAL_TRACKS.map((track) => {
              const Icon = getIcon(track.iconName);
              const isSelected = track.id === activeId;
              return (
                <button
                  key={track.id}
                  id={`home-track-tab-${track.id}`}
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`home-track-panel-${track.id}`}
                  type="button"
                  onClick={() => {
                    sound?.playClick();
                    haptics?.light();
                    setActiveId(track.id);
                  }}
                  className="relative w-full min-h-[60px] py-4 px-3.5 text-left flex items-center justify-between gap-4 transition-colors duration-200 group active:scale-[0.98]"
                >
                  {isSelected && (
                    <>
                      <motion.span
                        layoutId="tracks-active-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 bg-white/[0.06] pointer-events-none"
                      />
                      <motion.span
                        layoutId="tracks-active-bar"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute left-0 top-1 bottom-1 w-1 rounded-r-full bg-gradient-to-b from-cyber-magenta via-purple-400 to-sky-400 pointer-events-none"
                      />
                    </>
                  )}

                  <div className="relative z-10 flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border transition-all duration-200 ${isSelected
                          ? 'bg-white text-slate-950 border-white shadow-md shadow-purple-500/25 scale-105'
                          : 'bg-[#0f0f15] text-slate-400 border-white/10 group-hover:text-white group-hover:border-purple-500/35'
                        }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className={`text-[11px] font-mono block transition-colors ${isSelected ? 'text-purple-300' : 'text-slate-400'}`}>
                        TRACK {track.number}
                      </span>
                      <span className={`font-display font-bold text-sm sm:text-base block truncate transition-colors ${isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                        {track.shortTitle}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className={`relative z-10 w-4 h-4 shrink-0 transition-transform duration-200 ${isSelected ? 'text-purple-400 translate-x-1' : 'text-slate-600 group-hover:text-slate-300 group-hover:translate-x-0.5'}`} />
                </button>
              );
            })}
          </div>

          {/* Right: Spotlight Reference AWS Architecture Blueprint + Official Problem Statements */}
          <SpotlightCard
            enableTilt={false}
            beamBorder={true}
            spotlightColor="rgba(118, 48, 217, 0.2)"
            borderColor="rgba(238, 5, 242, 0.42)"
            className="min-w-0 lg:col-span-7 border border-white/15 bg-[#0d0d13]/94 p-4 sm:p-8 shadow-2xl shadow-black/60"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTrack.id}
                id={`home-track-panel-${activeTrack.id}`}
                role="tabpanel"
                aria-labelledby={`home-track-tab-${activeTrack.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className="space-y-6"
              >
                <div className="space-y-2 border-b border-white/10 pb-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-mono text-purple-300 font-semibold">
                      TRACK {activeTrack.number} · {activeTrack.recommendedStacks.slice(0, 3).join(' · ')}
                    </span>
                    <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-beacon" />
                      3 Problems Published
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-black text-white">
                    <Link href={`/tracks/${activeTrack.id}`} className="hover:text-purple-200 transition-colors">
                      {activeTrack.title}
                    </Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {activeTrack.shortDescription}
                  </p>
                </div>

                {/* Animated Live Reference Architecture Diagram */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-sky-400" />
                      <span>Reference Cloud Flow</span>
                    </div>
                    <span className="text-[10px] text-sky-400/90 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                      REFERENCE FLOW
                    </span>
                  </div>

                  {/* Subtle Animated Pipeline Trace */}
                  <div className="hidden sm:block h-[1px] w-full bg-white/10 relative overflow-hidden">
                    <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-sky-400 to-cyber-magenta animate-data-packet" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-stretch text-xs font-mono">
                    <div className="p-3 rounded-xl bg-[#07070b] border border-white/10 hover:border-white/25 transition-all hover:-translate-y-0.5 flex flex-col justify-between">
                      <span className="text-[10px] text-slate-400">01 INGRESS</span>
                      <span className="text-white font-semibold mt-1">{diagram.ingress}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#12101c] border border-purple-500/40 hover:border-purple-400/65 transition-all hover:-translate-y-0.5 flex flex-col justify-between sm:col-span-2">
                      <span className="text-[10px] text-purple-300">02 COMPUTE &amp; ORCHESTRATION</span>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {diagram.core.map((node) => (
                          <span key={node} className="px-2 py-0.5 rounded bg-black/60 border border-white/15 text-white text-[11px]">
                            {node}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#07070b] border border-white/10 hover:border-emerald-500/40 transition-all hover:-translate-y-0.5 flex flex-col justify-between">
                      <span className="text-[10px] text-emerald-400">03 STATE / OUTPUT</span>
                      <span className="text-slate-200 font-medium mt-1 text-[11px] leading-snug">
                        {diagram.storage} → {diagram.output}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sleek Special PS Announcement for Open Innovation */}
                {activeTrack.id === 'open-enterprise' && (
                  <div className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-r from-amber-500/20 via-purple-500/15 to-slate-950/85 border border-amber-500/35 text-xs flex items-center gap-3 shadow-md shadow-amber-950/20">
                    <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-amber-300" />
                    </div>
                    <div className="leading-snug text-slate-200">
                      <span className="font-mono font-bold text-amber-300 mr-1.5 uppercase text-[11px] tracking-wider">Dec 31 Drop:</span>
                      <span>Additional Problem Statements release on <strong>December 31st</strong> with special evaluation weight.</span>
                    </div>
                  </div>
                )}

                {/* Clickable List of Official Problem Statements for this Track */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                    Official Challenges in This Track
                  </span>
                  <div className="divide-y divide-white/10 border-y border-white/10">
                    {activeStatements.map((ps) => (
                      <Link
                        key={ps.id}
                        href={`/tracks/${ps.id.toLowerCase()}`}
                        data-cursor-label="SPEC"
                        onClick={() => {
                          sound?.playClick();
                          haptics?.light();
                        }}
                        className="min-h-[48px] py-3 px-2.5 flex items-center justify-between gap-4 hover:bg-white/[0.04] active:bg-white/[0.08] transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-purple-950/60 border border-purple-500/30 text-purple-300 group-hover:border-purple-400 transition-colors shrink-0">
                            {ps.id}
                          </span>
                          <span className="text-sm font-medium text-white group-hover:text-purple-200 line-clamp-2 sm:truncate leading-snug transition-colors">
                            {ps.title}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400 group-hover:text-white shrink-0 inline-flex items-center gap-1">
                          <span>Spec</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>
        </div>

        {/* Crawlable Full Challenge Index (All 15 Problem Statements) */}
        <div className="mt-10 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-300">
                All 15 Official Challenge Statements (PS01 – PS15)
              </span>
              <span className="text-[11px] font-mono text-amber-300 bg-amber-500/10 border border-amber-500/25 px-2.5 py-0.5 rounded-full hidden sm:inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>More PS coming Dec 31st (Special Value)</span>
              </span>
            </div>
            <Link
              href="/tracks"
              className="min-h-[44px] py-2 text-xs font-mono text-slate-400 hover:text-white inline-flex items-center gap-1 transition-colors link-underline-sweep"
            >
              <span>View Full Problem Specifications</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {PROBLEM_STATEMENTS.map((ps) => (
              <Link
                key={ps.id}
                href={`/tracks/${ps.id.toLowerCase()}`}
                className="min-w-0 min-h-[44px] p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-purple-500/40 transition-colors group block"
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-xs font-mono font-bold text-purple-300">{ps.id}</span>
                  <span className="text-[10px] font-mono text-slate-400 shrink-0">{ps.category === 'Software' ? 'SW' : 'Hybrid'}</span>
                </div>
                <div className="text-xs font-medium text-slate-200 group-hover:text-white line-clamp-2 leading-snug">
                  {ps.title}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
