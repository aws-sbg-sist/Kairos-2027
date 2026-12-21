'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, MapPin, ExternalLink, X } from 'lucide-react';
import { Logo25DAnimation } from './Logo25DAnimation';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';
import { LayeredParallax } from '@/components/animation/LayeredParallax';
import { KineticText } from '@/components/animation/KineticText';
import { MagneticButton } from '@/components/animation/MagneticButton';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KonfHubBrandMark } from '@/components/partners/KonfHubBrandMark';
import { EVENT_CONFIG, KONFHUB_PARTNER, ELEVENLABS_SPONSOR } from '@/lib/config';
import { trackKairosEvent } from '@/lib/analytics';

export const HeroSection: React.FC = () => {

  return (
    <section className="relative pt-24 sm:pt-28 pb-12 sm:pb-20 overflow-hidden">
      <LayeredParallax />

      {/* Intense Hero Volumetric Stage Halo (Pure Soft Gradient) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[min(1000px,98vw)] h-[460px] rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(238, 5, 242, 0.22) 0%, rgba(118, 48, 217, 0.15) 42%, rgba(5, 17, 242, 0.08) 68%, transparent 80%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 min-w-0 space-y-5 text-center lg:text-left">
            <ScrollReveal direction="down" distance={14} immediate={true}>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-purple-950/92 border border-purple-400/40 text-xs font-mono text-purple-200 shadow-lg shadow-purple-950/60">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-beacon" />
                <span>AWS Student Builder Group, SIST · Chennai</span>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={16} delay={0.05} immediate={true}>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-4 lg:gap-3.5 xl:gap-5 my-1">
                <div className="relative w-[220px] sm:w-[228px] lg:w-[216px] xl:w-[268px] aspect-[1.618/1] shrink-0">
                  <Image
                    src="/assets/kairos-logo.png"
                    alt="KAIROS 2027, 48-Hour Hackathon at Sathyabama IST, Chennai"
                    fill
                    sizes="(min-width: 1280px) 268px, (min-width: 1024px) 216px, (min-width: 640px) 228px, 220px"
                    priority
                    className="object-contain object-center lg:object-left"
                  />
                </div>

                <span
                  aria-hidden="true"
                  className="hidden sm:block h-24 xl:h-28 w-px bg-white/20 shrink-0"
                />

                <div className="flex items-center justify-center gap-3 sm:gap-3 lg:gap-2.5 xl:gap-3 shrink-0">
                  <a
                    href={EVENT_CONFIG.organizer.institutionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Sathyabama Institute of Science and Technology"
                    onClick={() => sound?.playClick()}
                    className="relative w-[104px] h-[104px] sm:w-[116px] sm:h-[116px] lg:w-[112px] lg:h-[112px] xl:w-[144px] xl:h-[144px] rounded-2xl bg-white ring-1 ring-white/20 shadow-xl shadow-black/40 p-1.5 shrink-0 overflow-hidden transition-transform duration-200 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-400"
                  >
                    <Image
                      src="/assets/sist-logo.png"
                      alt="Sathyabama Institute of Science and Technology"
                      fill
                      sizes="(min-width: 1280px) 144px, (min-width: 1024px) 112px, (min-width: 640px) 116px, 104px"
                      priority
                      className="object-contain p-1"
                    />
                  </a>

                  <X
                    className="w-5 h-5 sm:w-6 sm:h-6 text-purple-300/90 shrink-0 stroke-[2.25]"
                    aria-hidden="true"
                  />

                  <a
                    href={EVENT_CONFIG.organizer.meetupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="AWS Student Builder Group, Sathyabama IST"
                    onClick={() => sound?.playClick()}
                    className="relative w-[104px] h-[104px] sm:w-[116px] sm:h-[116px] lg:w-[112px] lg:h-[112px] xl:w-[144px] xl:h-[144px] rounded-2xl bg-[#161D26] ring-1 ring-purple-400/35 shadow-xl shadow-black/40 shrink-0 overflow-hidden transition-transform duration-200 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-400"
                  >
                    <Image
                      src="/assets/aws-sbg-logo.png"
                      alt="AWS Student Builder Group, SIST Chapter"
                      fill
                      sizes="(min-width: 1280px) 144px, (min-width: 1024px) 112px, (min-width: 640px) 116px, 104px"
                      priority
                      className="object-cover"
                    />
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <h1 id="hero-headline" className="text-3xl sm:text-4xl lg:text-[2.85rem] font-display font-black tracking-tight text-white leading-[1.1]">
              <KineticText
                as="span"
                immediate={true}
                delay={0.08}
                text="KAIROS 2027 — National 48-Hour Student Hackathon in India"
                className="justify-center lg:justify-start"
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="gradient-text-kairos text-glow-kairos text-lg sm:text-xl font-display font-bold tracking-tight"
            >
              Build your next big idea. AWS Cloud encouraged, not mandatory.
            </motion.p>

            <ScrollReveal direction="up" distance={16} delay={0.18} immediate={true}>
              <p id="hero-description" className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto lg:mx-0 leading-relaxed speakable-answer">
                Hosted at Sathyabama Indoor Stadium, Chennai (Jan 22–24, 2027; check-in Jan 22 at 9:30 AM IST, 48-hour competition clock 12:15 PM–12:15 PM IST, valedictory follows) for undergraduate &amp; postgraduate engineering and technology students across India. Two-stage format: Online Round Open Innovation ({EVENT_CONFIG.fees.onlineRound.display}, cutoff Jan 5, 2027 at 11:59 PM IST) → Offline Grand Finale with multiple tracks revealed in person ({EVENT_CONFIG.fees.offlineRound.display}). 75 finalist teams (225–375 expected builders) · ₹14 lakh combined prize value (cash prizes, technology credits &amp; sponsor rewards) · Official Sponsor: {ELEVENLABS_SPONSOR.name}.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={16} delay={0.25} immediate={true}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-1">
                <MagneticButton pullStrength={7} className="w-full sm:w-auto">
                  <a
                    href={KONFHUB_PARTNER.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="KONFHUB"
                    onClick={() => {
                      sound?.playClick();
                      haptics?.heavy();
                      trackKairosEvent('konfhub_registration_click', { source: 'hero_cta' });
                    }}
                    className="cyber-beam-border w-full sm:w-auto min-w-0 px-7 py-3.5 rounded-xl text-base font-bold text-white btn-primary-themed shadow-2xl shadow-purple-900/55 flex items-center justify-center gap-2 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-400 shine-hover group"
                  >
                    <span>Register on KonfHub</span>
                    <ExternalLink className="w-4 h-4 text-purple-100 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </MagneticButton>
                <Link
                  href="#tracks"
                  data-cursor-label="TRACKS"
                  onClick={() => sound?.playClick()}
                  className="min-h-[48px] px-5 py-3 rounded-xl text-sm font-semibold text-purple-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-purple-400/50 inline-flex items-center justify-center gap-2 transition-all shine-hover group"
                >
                  <span>Explore Competition Format</span>
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={14} delay={0.29} immediate={true}>
              <div className="flex items-center justify-center lg:justify-start pt-0.5">
                <a
                  href={KONFHUB_PARTNER.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound?.playClick()}
                  className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-sky-400/40 transition-colors"
                >
                  <span className="text-[11px] font-mono uppercase tracking-wider text-sky-300 font-semibold">
                    Official Registration Partner
                  </span>
                  <KonfHubBrandMark size="xs" variant="dark" withSurface={false} className="!px-0 !py-0 [&>img]:!w-[76px] [&>img]:!h-[38px]" />
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={14} delay={0.32} immediate={true}>
              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-4 text-xs sm:text-sm text-slate-300 pt-1">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
                  <Calendar className="w-4 h-4 text-purple-400 shrink-0" />
                  Jan 22–24, 2027 · 48-Hr Build Clock
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                  Sathyabama Indoor Stadium, Chennai
                </span>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal
            direction="none"
            scale={0.92}
            delay={0.15}
            immediate={true}
            className="lg:col-span-5 min-w-0 flex items-center justify-center"
          >
            <div className="relative w-full aspect-square max-w-[280px] sm:max-w-[340px] lg:max-w-[420px]">
              <Logo25DAnimation />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
