'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { EVENT_CONFIG } from '@/lib/config';
import {
  Clock,
  Maximize,
  Minimize,
  GitCommit,
  Trophy,
  Radio,
  Users,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export default function StageScreenMode() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 48,
    minutes: 0,
    seconds: 0
  });

  const [activeAnnouncement, setActiveAnnouncement] = useState(
    '★ ONLINE ROUND REGISTRATION OPEN: Register your squad and submit your cloud architecture abstract.'
  );
  const [telemetry, setTelemetry] = useState<{
    totalCommits: number;
    activeTeams: number;
    recentCommits: Array<{ teamCode: string; message: string; committedAt: string; afterFreeze: boolean }>;
  }>({ totalCommits: 0, activeTeams: 0, recentCommits: [] });

  useEffect(() => {
    const targetDate = new Date(EVENT_CONFIG.dates.codeFreezeDate).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const diff = Math.max(0, targetDate - now);
      setTimeLeft({
        hours: Math.floor(diff / (1000 * 60 * 60)),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const loadTelemetry = async () => {
      try {
        const [ghRes, flagsRes] = await Promise.all([
          fetch('/api/v1/github/webhook', { cache: 'no-store' }),
          fetch('/api/v1/flags', { cache: 'no-store' }),
        ]);
        const [data, flagsData] = await Promise.all([
          ghRes.json().catch(() => null),
          flagsRes.json().catch(() => null),
        ]);
        if (!cancelled && ghRes.ok && data?.success) {
          setTelemetry({
            totalCommits: data.totalCommits || 0,
            activeTeams: Array.isArray(data.teamStats)
              ? data.teamStats.filter((team: { commitCount: number }) => team.commitCount > 0).length
              : 0,
            recentCommits: Array.isArray(data.recentCommits) ? data.recentCommits.slice(0, 5) : [],
          });
        }
        if (!cancelled && flagsRes.ok && flagsData?.success && flagsData.flags?.announcementBanner) {
          setActiveAnnouncement(flagsData.flags.announcementBanner);
        }
      } catch {
        // Keep the last verified snapshot visible during a temporary network interruption.
      }
    };

    loadTelemetry();
    const interval = setInterval(loadTelemetry, 15_000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => { });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => { });
      setIsFullscreen(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 sm:p-10 flex flex-col justify-between font-sans selection:bg-aws-orange selection:text-black overflow-hidden relative">
      <div className="absolute inset-0 tech-grid-pattern opacity-40 pointer-events-none" />

      {/* Top Header Bar */}
      <header className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
        <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0">
          <div className="relative w-12 h-12 flex-shrink-0">
            <Image
              src="/assets/kairos-hourglass.png"
              alt="KAIROS 2027"
              fill
              className="object-contain filter drop-shadow-lg"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-black text-2xl text-white">
                KAIROS 2027 Stage Broadcast
              </h1>
              <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-gradient-to-r from-purple-700 to-purple-900 text-black">
                GRAND FINALE
              </span>
              <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
                <span>STAGE LIVE</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              AWS Student Builder Group (SIST Chapter) • Sathyabama Indoor Auditorium
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <span className="text-[11px] font-mono text-slate-400 block ">ARENA SCALE</span>
            <span className="text-sm font-mono font-bold text-purple-300 block">75 Teams | 225–375 Builders | National Finale</span>
          </div>
          <button
            onClick={toggleFullscreen}
            className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
          </button>
          <Link
            href="/"
            className="text-xs font-mono text-slate-400 hover:text-white px-3 py-2 rounded-xl border border-white/10"
          >
            Exit Stage
          </Link>
        </div>
      </header>

      {/* Main Center Display: Mega Countdown & Status */}
      <main id="main-content" className="relative z-10 py-8 text-center space-y-8 flex-grow flex flex-col justify-center">

        {/* Stage Announcement Marquee */}
        <div className="max-w-4xl mx-auto w-full p-3.5 rounded-2xl bg-aws-squidInk/90 border border-purple-500/40 text-purple-300 font-mono text-xs sm:text-sm shadow-xl flex items-center justify-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-700 to-purple-900 animate-ping" />
          <span className="font-bold ">{activeAnnouncement}</span>
        </div>

        {/* Giant Countdown Clock */}
        <div className="space-y-4">
          <span className="text-xs sm:text-sm font-mono   text-slate-400 block font-bold">
            COUNTDOWN TO HARD CODE FREEZE (12:15 PM IST)
          </span>

          <div className="flex items-center justify-center gap-1.5 min-[400px]:gap-3 sm:gap-6 font-mono font-black text-2xl min-[400px]:text-4xl sm:text-7xl lg:text-9xl text-white ">
            <div className="p-2.5 min-[400px]:p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-950/90 border-2 border-purple-500/40 shadow-2xl shadow-purple-900/30 min-w-[78px] min-[400px]:min-w-[100px] sm:min-w-[200px]">
              <span className="block text-purple-400">{String(timeLeft.hours).padStart(2, '0')}</span>
              <span className="text-xs sm:text-sm text-slate-500 font-sans  block font-bold mt-2">HOURS</span>
            </div>
            <span className="text-purple-400/60 animate-pulse">:</span>
            <div className="p-2.5 min-[400px]:p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-950/90 border-2 border-purple-500/40 shadow-2xl shadow-purple-900/30 min-w-[78px] min-[400px]:min-w-[100px] sm:min-w-[200px]">
              <span className="block text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
              <span className="text-xs sm:text-sm text-slate-500 font-sans  block font-bold mt-2">MINUTES</span>
            </div>
            <span className="text-purple-400/60 animate-pulse">:</span>
            <div className="p-2.5 min-[400px]:p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-950/90 border-2 border-purple-500/40 shadow-2xl shadow-purple-900/30 min-w-[78px] min-[400px]:min-w-[100px] sm:min-w-[200px]">
              <span className="block text-purple-300">{String(timeLeft.seconds).padStart(2, '0')}</span>
              <span className="text-xs sm:text-sm text-slate-500 font-sans  block font-bold mt-2">SECONDS</span>
            </div>
          </div>
        </div>

        {/* Active Honors Strip */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono pt-4">
          <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-400">Grand National Champion: </span>
            <span className="text-purple-400 font-bold">Gold Monolith Trophy &amp; Honors</span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-400">5 Track Champions: </span>
            <span className="text-emerald-400 font-bold">Domain Excellence Citations</span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-400">Podium Honors: </span>
            <span className="text-purple-400 font-bold">National Accolades &amp; Trophies</span>
          </div>
        </div>

      </main>

      {/* Bottom Footer: Live Git Commit Telemetry Ticker */}
      <footer className="relative z-10 border-t border-white/15 pt-4 space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-slate-400">
          <span className="flex flex-wrap items-center gap-1.5 text-sky-400">
            <GitCommit className="w-4 h-4 shrink-0" />
            <strong className="text-white">LIVE COMMIT TELEMETRY</strong> <span>(Automated Webhook Ingestion)</span>
          </span>
          <span>{telemetry.activeTeams} teams reporting • {telemetry.totalCommits} verified commits</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {telemetry.recentCommits.length === 0 && (
            <div className="sm:col-span-2 lg:col-span-5 p-2 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-400 text-center">
              Awaiting signed GitHub push webhooks. No commit telemetry has been recorded yet.
            </div>
          )}
          {telemetry.recentCommits.map((commit, i) => (
            <div key={i} className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono truncate">
              <span className="text-purple-400 font-bold mr-1.5">{commit.teamCode}:</span>
              <span className={commit.afterFreeze ? 'text-rose-300' : 'text-slate-300'}>{commit.message}</span>
            </div>
          ))}
        </div>
      </footer>

    </div>
  );
}
