'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  Gift,
  MapPin,
  ShieldCheck,
  Ticket,
  Trophy,
  Users,
} from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { MagneticButton } from '@/components/animation/MagneticButton';
import { KonfHubBrandMark } from '@/components/partners/KonfHubBrandMark';
import { ElevenLabsBrandMark } from '@/components/sponsors/ElevenLabsBrandMark';
import { ProXCBrandMark } from '@/components/partners/ProXCBrandMark';
import { EventopiaBrandMark } from '@/components/partners/EventopiaBrandMark';
import { GeeksforGeeksBrandMark } from '@/components/partners/GeeksforGeeksBrandMark';
import { AUTHORITATIVE_PRIZE_DESCRIPTION, ELEVENLABS_SPONSOR, EVENTOPIA_PARTNER, EVENT_CONFIG, GEEKSFORGEEKS_PARTNER, KONFHUB_PARTNER, PROXC_PARTNER } from '@/lib/config';
import { trackKairosEvent } from '@/lib/analytics';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-transparent text-slate-100 flex flex-col justify-between relative overflow-x-clip">
      <Navbar />

      <main id="main-content" className="pt-28 pb-24 flex-1 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Breadcrumb */}
          <div className="flex flex-wrap items-center gap-2 mb-6 text-xs text-slate-400">
            <Link href="/" className="hover:text-slate-200">
              Home
            </Link>
            <span>/</span>
            <span className="text-sky-300 font-mono">Register via KonfHub</span>
          </div>

          <ScrollReveal direction="up" distance={16} immediate={true}>
            <div className="text-center space-y-4 mb-10">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 text-xs font-mono font-bold uppercase tracking-wider">
                <Ticket className="w-3.5 h-3.5 text-sky-300" />
                <span>Official Registration Partner · KonfHub</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white">
                <KineticText
                  as="span"
                  immediate={true}
                  text="Register for KAIROS 2027"
                  className="block justify-center"
                />
                <span className="gradient-text-kairos text-glow-kairos block mt-1">
                  Exclusively on KonfHub
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
                KonfHub is the Official Registration Partner for KAIROS 2027 (not an event sponsor). Registration opened {EVENT_CONFIG.dates.registrationOpenedDisplay} and Online Round closes {EVENT_CONFIG.dates.onlineRoundDeadlineDisplay}. Online Round fee: <strong className="text-white">{EVENT_CONFIG.fees.onlineRound.display}</strong> · Offline Grand Finale fee (selected finalists): <strong className="text-white">{EVENT_CONFIG.fees.offlineRound.display}</strong>.
              </p>
            </div>
          </ScrollReveal>

          {/* Primary Single-Option KonfHub Card */}
          <ScrollReveal direction="up" distance={18} delay={0.05} immediate={true}>
            <SpotlightCard
              enableTilt={true}
              beamBorder={true}
              maxTilt={2}
              spotlightColor="rgba(56, 189, 248, 0.18)"
              borderColor="rgba(56, 189, 248, 0.45)"
              className="rounded-3xl border border-white/15 bg-[#0d0d14]/95 p-7 sm:p-10 shadow-2xl mb-8"
            >
              <div className="flex flex-col items-center text-center space-y-6">
                <a
                  href={KONFHUB_PARTNER.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open KAIROS 2027 official KonfHub page"
                  onClick={() => sound?.playClick()}
                  className="transition-transform hover:scale-[1.03] rounded-2xl"
                >
                  <KonfHubBrandMark size="lg" variant="dark" />
                </a>

                <div className="space-y-2 max-w-xl">
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-white">
                    Official Event Registration Portal
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    All KAIROS 2027 team and participant registrations are processed solely through KonfHub. Click below to open <span className="font-mono text-sky-300">konfhub.com/kairos-2027</span>.
                  </p>
                </div>

                <MagneticButton pullStrength={7}>
                  <a
                    href={KONFHUB_PARTNER.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="KONFHUB"
                    onClick={() => {
                      sound?.playClick();
                      haptics?.heavy();
                      trackKairosEvent('konfhub_registration_click', { source: 'register_page' });
                    }}
                    className="cyber-beam-border min-h-[54px] px-8 sm:px-10 py-4 rounded-2xl text-sm sm:text-base font-bold text-white btn-primary-themed shadow-2xl shadow-purple-900/50 inline-flex items-center justify-center gap-2.5 shine-hover group"
                  >
                    <span>Register on KonfHub</span>
                    <ExternalLink className="w-4 h-4 text-purple-100 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </MagneticButton>

                <div className="text-xs font-mono text-slate-400">
                  Official URL:{' '}
                  <a
                    href={KONFHUB_PARTNER.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-300 hover:text-white underline underline-offset-4"
                  >
                    https://konfhub.com/kairos-2027
                  </a>
                </div>

                {/* Key Event Snapshot */}
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-6 border-t border-white/10 text-left">
                  <div className="p-3.5 rounded-2xl bg-slate-950/85 border border-white/10 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-purple-300">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>ONLINE &amp; FINALE</span>
                    </div>
                    <div className="text-sm font-bold text-white">Cutoff Jan 5 · Finale Jan 22–24</div>
                    <div className="text-[11px] text-slate-400">11:59 PM IST · 48h clock Jan 22–24</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-950/85 border border-white/10 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-sky-300">
                      <Users className="w-3.5 h-3.5" />
                      <span>STAGE FEES (3–5 / TEAM)</span>
                    </div>
                    <div className="text-sm font-bold text-white">₹400/team · ₹400/person</div>
                    <div className="text-[11px] text-slate-400">Online team fee · Offline per person</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-950/85 border border-white/10 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-amber-300">
                      <Trophy className="w-3.5 h-3.5" />
                      <span>COMBINED PRIZE VALUE</span>
                    </div>
                    <div className="text-sm font-bold text-white">₹14 Lakh Total Value</div>
                    <div className="text-[11px] text-slate-400">Cash, tech credits &amp; rewards</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-950/85 border border-white/10 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-300">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>VENUE &amp; FINALISTS</span>
                    </div>
                    <div className="text-sm font-bold text-white">75 Finalist Teams</div>
                    <div className="text-[11px] text-slate-400">Sathyabama Indoor Stadium, Chennai</div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* Official Ecosystem Partner (PROXC) & Official Sponsor (ElevenLabs) */}
          <ScrollReveal direction="up" distance={16} delay={0.1}>
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#FF9100]/25 bg-[#0d0d13]/90 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <ProXCBrandMark size="xs" variant="dark" />
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#FFB34D]">
                      <span>{PROXC_PARTNER.role} · {PROXC_PARTNER.name}</span>
                    </div>
                    <p className="text-xs text-slate-300">
                      Internship and job opportunities for all participants (based on performance) and direct startup connections via PROXC.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <Link
                    href="/sponsors#proxc"
                    onClick={() => sound?.playClick()}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-xs font-mono font-semibold text-slate-200 hover:text-white transition"
                  >
                    <span>Partner Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FF9100]" />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-[#1e956c]/30 bg-[#0d0d13]/90 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <a
                    href={GEEKSFORGEEKS_PARTNER.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit GeeksforGeeks — Official Platform Partner"
                    className="self-start shrink-0 rounded-2xl transition-transform hover:scale-[1.02]"
                  >
                    <GeeksforGeeksBrandMark size="xs" />
                  </a>
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#6ee7b7]">
                      <span>{GEEKSFORGEEKS_PARTNER.role} · {GEEKSFORGEEKS_PARTNER.name}</span>
                    </div>
                    <p className="text-xs text-slate-300">
                      Official Platform Partner conducting a coding contest alongside KAIROS 2027.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <Link
                    href="/sponsors#geeksforgeeks"
                    onClick={() => sound?.playClick()}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-xs font-mono font-semibold text-slate-200 hover:text-white transition"
                  >
                    <span>Partner Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#34d399]" />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E7CDFF]/25 bg-[#0d0d13]/90 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <a
                    href={EVENTOPIA_PARTNER.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Eventopia.in — Official Media Partner"
                    className="self-start shrink-0 rounded-2xl transition-transform hover:scale-[1.02]"
                  >
                    <EventopiaBrandMark size="xs" variant="dark" />
                  </a>
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#E7CDFF]">
                      <span>{EVENTOPIA_PARTNER.role} · {EVENTOPIA_PARTNER.name}</span>
                    </div>
                    <p className="text-xs text-slate-300">
                      Official Media Partner recognition featuring{' '}
                      <a
                        href={EVENTOPIA_PARTNER.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#E7CDFF] hover:text-white underline underline-offset-2 font-semibold"
                      >
                        {EVENTOPIA_PARTNER.name}
                      </a>{' '}
                      — connecting students across India with hackathons, fests, and tech events.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <Link
                    href="/sponsors#eventopia"
                    onClick={() => sound?.playClick()}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-xs font-mono font-semibold text-slate-200 hover:text-white transition"
                  >
                    <span>Partner Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E7CDFF]" />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-white/12 bg-[#0d0d13]/90 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <ElevenLabsBrandMark size="xs" variant="dark" />
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-300">
                      <Gift className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{ELEVENLABS_SPONSOR.badge} · ElevenLabs</span>
                    </div>
                    <p className="text-xs text-slate-300">
                      {ELEVENLABS_SPONSOR.name} is the confirmed official sponsor of KAIROS 2027. {AUTHORITATIVE_PRIZE_DESCRIPTION}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <Link
                    href="/sponsors#elevenlabs"
                    onClick={() => sound?.playClick()}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-xs font-mono font-semibold text-slate-200 hover:text-white transition"
                  >
                    <span>Sponsor Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-purple-400" />
                  </Link>
                  <Link
                    href="/rules"
                    onClick={() => sound?.playClick()}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-xs font-mono font-semibold text-slate-200 hover:text-white transition"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Rules</span>
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </main>

      <Footer />
    </div>
  );
}
