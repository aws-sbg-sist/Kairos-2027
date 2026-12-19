'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { EVENT_CONFIG, EVENT_SCHEDULE } from '@/lib/config';
import { Calendar, Clock, Download, AlertCircle, Shield } from 'lucide-react';
import { sound } from '@/lib/audio';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';

export const ScheduleSection: React.FC = () => {
  const [selectedDayIdx, setSelectedDayIdx] = useState(0); // Day 1 default
  const activeDay = EVENT_SCHEDULE[selectedDayIdx];

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'HACK LIVE':
      case 'DEADLINE':
        return 'bg-purple-950/60 text-purple-300 border-purple-500/40';
      case 'EVALUATION':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'MEALS':
      case 'ENERGY DROP':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'CEREMONY':
        return 'bg-sky-500/20 text-sky-300 border-sky-500/40';
      case 'SECURITY':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <section id="schedule" className="relative py-8 lg:py-14 overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <ScrollReveal direction="down" distance={16} immediate={true}>
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono text-purple-300 bg-aws-squidInk/90 border border-purple-500/30 shadow-md backdrop-blur-md">
              <div className="relative w-5 h-5 rounded overflow-hidden">
                <Image
                  src="/assets/schedule.png"
                  alt=""
                  fill
                  sizes="20px"
                  className="object-contain"
                />
              </div>
              <span>Online Round → Offline Grand Finale Agenda</span>
            </div>
          </ScrollReveal>

          <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            <KineticText as="span" immediate={true} text="Event Schedule &" className="justify-center mr-2" />
            <span className="gradient-text-kairos text-glow-kairos">48-Hour Clock</span>
          </h1>

          <ScrollReveal direction="up" distance={20} delay={0.14} immediate={true}>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
              All times are in Asia/Kolkata (IST). Registration opened {EVENT_CONFIG.dates.registrationOpenedDisplay}; Online Round cutoff is {EVENT_CONFIG.dates.onlineRoundDeadlineDisplay}. At the venue, check-in opens Jan 22 at 9:30 AM IST, the 48-hour competition clock runs Jan 22 (12:15 PM IST) – Jan 24 (12:15 PM IST), and valedictory/concluding activities follow after the clock ends.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={16} delay={0.2} immediate={true}>
            <div className="pt-2 flex items-center justify-center gap-3">
              <a
                href="/api/calendar"
                download="KAIROS_2027_Schedule.ics"
                onClick={() => sound?.playClick()}
                className="cyber-beam-border min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-aws-squidInk/90 hover:bg-slate-800 border border-purple-500/35 text-purple-200 hover:text-white transition-colors shadow-lg group shine-hover"
              >
                <Download className="w-3.5 h-3.5 text-purple-400 group-hover:translate-y-0.5 transition-transform" />
                <span>Add to Apple / Google / Outlook Calendar (.ics)</span>
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Tentative Schedule Callout Banner */}
        <ScrollReveal direction="up" distance={12} delay={0.24} immediate={true}>
          <div className="max-w-4xl mx-auto mb-8 p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 shadow-lg shadow-amber-950/20 flex items-start sm:items-center gap-3.5 text-amber-200">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
              <AlertCircle className="w-4 h-4 text-amber-300" />
            </div>
            <div className="text-xs sm:text-sm leading-relaxed">
              <strong className="font-mono font-bold text-amber-300 uppercase tracking-wider block sm:inline sm:mr-2">Tentative Schedule Notice:</strong>
              <span>This timetable is tentative and can change anytime according to circumstances and operational requirements.</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Day Tabs */}
        <div
          role="tablist"
          aria-label="Hackathon Schedule Days"
          className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mb-10 max-w-4xl mx-auto"
        >
          {EVENT_SCHEDULE.map((day, idx) => {
            const isActive = idx === selectedDayIdx;
            return (
              <button
                key={day.day}
                id={`schedule-tab-${day.day}`}
                role="tab"
                aria-selected={isActive}
                aria-controls={`schedule-panel-${day.day}`}
                type="button"
                onClick={() => {
                  sound?.playClick();
                  setSelectedDayIdx(idx);
                }}
                className={`p-4 sm:p-5 rounded-2xl text-left transition-colors duration-200 relative select-none overflow-hidden ${isActive
                  ? 'cyber-beam-border bg-aws-squidInk/95 border border-purple-500/60 shadow-xl shadow-purple-900/35 scale-[1.02]'
                  : 'bg-aws-card/80 border border-slate-700/60 hover:border-purple-500/40 hover:bg-slate-900/80'
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="schedule-day-active"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    className="absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-cyber-magenta via-purple-400 to-sky-400 pointer-events-none"
                  />
                )}
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-mono text-purple-400 block font-bold">
                    DAY {day.day}
                  </span>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-slate-950/80 text-slate-300 border border-white/10">
                    {day.tag}
                  </span>
                </div>
                <span className="text-base sm:text-lg font-bold text-white block">
                  {day.dayName.split(':')[1]?.trim() || day.dayName}
                </span>
                <span className="text-xs text-slate-400 block truncate mt-0.5">
                  {day.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Horizontal Event Journey Container */}
        <h2 className="sr-only">Daily Timeline &amp; Milestone Breakdown</h2>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay.day}
            id={`schedule-panel-${activeDay.day}`}
            role="tabpanel"
            aria-labelledby={`schedule-tab-${activeDay.day}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="space-y-6"
          >
            {/* Timeline Progress Bar / Header Banner */}
            <div className="p-4 rounded-2xl bg-aws-card/90 border border-purple-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono">
              <div className="flex flex-wrap items-center gap-2 text-slate-200">
                <Calendar className="w-4 h-4 text-purple-400 shrink-0" />
                <span className="font-bold text-white">{activeDay.dayName}</span>
                <span className="text-slate-500">•</span>
                <span className="text-purple-300">{activeDay.title}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-slate-400">
                <Clock className="w-3.5 h-3.5 text-sky-400" />
                <span>{activeDay.events.length} Scheduled Milestones</span>
              </div>
            </div>

            {/* Horizontal Timeline Track */}
            <div tabIndex={0} role="region" aria-label="Daily timeline milestones" className="overflow-x-auto pb-4 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-thin">
              <div className="flex gap-4 min-w-max">
                {activeDay.events.map((milestone, idx) => {
                  const badgeClass = getCategoryBadgeClass(milestone.category);
                  const isCheckpoint = milestone.title.toLowerCase().includes('checkpoint');
                  const isFreeze = milestone.title.toLowerCase().includes('freeze') || milestone.title.toLowerCase().includes('commences');

                  return (
                    <SpotlightCard
                      key={idx}
                      enableTilt={true}
                      maxTilt={5}
                      spotlightColor="rgba(238, 5, 242, 0.15)"
                      borderColor={isFreeze ? 'rgba(238, 5, 242, 0.5)' : isCheckpoint ? 'rgba(118, 48, 217, 0.4)' : 'rgba(255, 255, 255, 0.1)'}
                      className={`w-[290px] sm:w-[320px] p-5 rounded-2xl border transition-colors flex flex-col justify-between shrink-0 ${isFreeze
                        ? 'bg-gradient-to-b from-purple-950/60 to-slate-950 border-purple-500/50 shadow-lg shadow-purple-900/30'
                        : isCheckpoint
                          ? 'bg-aws-card/90 border-purple-500/30'
                          : 'bg-aws-card/70 border-slate-700/60'
                        }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-purple-400" />
                            <span>{milestone.time}</span>
                          </span>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border font-semibold ${badgeClass}`}>
                            {milestone.category}
                          </span>
                        </div>

                        <h3 className="text-base font-display font-bold text-white leading-snug">
                          {milestone.title}
                        </h3>

                        <p className="text-sm text-slate-200 leading-relaxed">
                          {milestone.desc}
                        </p>
                      </div>

                      <div className="pt-3 mt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-300">
                        <span>Milestone 0{idx + 1}</span>
                        {isCheckpoint && (
                          <span className="text-purple-300 font-bold flex items-center gap-1">
                            <Shield className="w-3 h-3 text-purple-400" />
                            Scored Checkpoint
                          </span>
                        )}
                        {isFreeze && (
                          <span className="text-purple-300 font-bold flex items-center gap-1">
                            <AlertCircle className="w-3 h-3 text-purple-400" />
                            Critical Milestone
                          </span>
                        )}
                      </div>
                    </SpotlightCard>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Full Venue Timetable (IST) */}
        <div className="mt-12 overflow-x-auto" tabIndex={0} role="region" aria-label="Complete venue event timetable">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h2 className="text-xl font-bold font-display text-white">
              Complete Offline Finale Timetable (Check-In, 48-Hour Clock &amp; Valedictory · IST)
            </h2>
          </div>
          <table className="w-full text-left border-collapse border border-slate-800 rounded-2xl overflow-hidden text-sm">
            <caption className="sr-only">KAIROS 2027 Offline Grand Finale Timetable covering check-in, the 48-hour competition clock, and post-clock valedictory ceremony</caption>
            <thead>
              <tr className="bg-slate-950 border-b border-slate-800 text-xs font-mono text-purple-300 uppercase tracking-wider">
                <th scope="col" className="px-4 py-3">Day</th>
                <th scope="col" className="px-4 py-3">IST Time</th>
                <th scope="col" className="px-4 py-3">Milestone</th>
                <th scope="col" className="px-4 py-3">Category</th>
                <th scope="col" className="px-4 py-3">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 bg-slate-900/60 text-xs">
              {EVENT_SCHEDULE.flatMap((day) =>
                day.events.map((evt, idx) => (
                  <tr key={`${day.day}-${idx}`} className="hover:bg-purple-950/20 transition-colors">
                    <td className="px-4 py-3 font-mono font-semibold text-slate-300 whitespace-nowrap">{day.dayName.split(':')[0]}</td>
                    <td className="px-4 py-3 font-mono text-purple-300 font-bold whitespace-nowrap">{evt.time}</td>
                    <td className="px-4 py-3 font-semibold text-white">{evt.title}</td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded border border-purple-500/30 bg-purple-950/40 text-purple-300">
                        {evt.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-300 max-w-md">{evt.desc}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
