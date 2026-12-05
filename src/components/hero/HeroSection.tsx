'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, MapPin, Clock, Sparkles } from 'lucide-react';
import { Logo25DAnimation } from './Logo25DAnimation';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';
import { LayeredParallax } from '@/components/animation/LayeredParallax';
import { KineticText } from '@/components/animation/KineticText';
import { MagneticButton } from '@/components/animation/MagneticButton';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { useRegistrationWindow } from '@/hooks/useRegistrationWindow';

export const HeroSection: React.FC = () => {
  const { isOpen: regOpen } = useRegistrationWindow();

  return (
    <section className="relative pt-24 sm:pt-28 pb-12 sm:pb-20 overflow-hidden">
      <LayeredParallax />

      {/* Intense Hero Volumetric Stage Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[min(900px,95vw)] h-[420px] rounded-full blur-[120px] opacity-40"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(238, 5, 242, 0.35) 0%, rgba(118, 48, 217, 0.25) 45%, rgba(5, 17, 242, 0.14) 75%, transparent 100%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 min-w-0 space-y-5 text-center lg:text-left">
            <ScrollReveal direction="down" distance={14} immediate={true}>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-purple-950/70 border border-purple-400/40 text-xs font-mono text-purple-200 shadow-lg shadow-purple-950/60 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-beacon" />
                <span>AWS Student Builder Group, SIST · Chennai</span>
                <Sparkles className="w-3.5 h-3.5 text-cyber-magenta" />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={16} delay={0.05} immediate={true}>
              <div className="relative w-[220px] sm:w-[280px] md:w-[320px] aspect-[1.618/1] mx-auto lg:mx-0 my-1">
                <Image
                  src="/assets/kairos-logo.png"
                  alt="KAIROS 2027, 48-Hour Hackathon at Sathyabama IST, Chennai"
                  fill
                  sizes="(min-width: 768px) 320px, (min-width: 640px) 280px, 220px"
                  priority
                  className="object-contain object-center lg:object-left filter drop-shadow-[0_0_28px_rgba(238,5,242,0.55)]"
                />
              </div>
            </ScrollReveal>

            <h1 id="hero-headline" className="text-3xl sm:text-5xl lg:text-[3.35rem] font-display font-black tracking-tight text-white leading-[1.08]">
              <KineticText
                as="span"
                immediate={true}
                delay={0.08}
                text="Build your next big idea."
                className="block justify-center lg:justify-start"
              />
              <motion.span
                initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="gradient-text-kairos text-glow-kairos block mt-1"
              >
                Live on AWS.
              </motion.span>
            </h1>

            <ScrollReveal direction="up" distance={16} delay={0.18} immediate={true}>
              <p id="hero-description" className="text-base sm:text-lg text-slate-200 max-w-xl mx-auto lg:mx-0 leading-relaxed speakable-answer">
                A 48-hour hackathon in Chennai, Tamil Nadu on January 22–24, 2027 at Sathyabama Indoor Stadium. Five AWS Cloud &amp; AI tracks, teams of 3–5, and free student registration.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={16} delay={0.25} immediate={true}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-1">
                <MagneticButton pullStrength={7} className="w-full sm:w-auto">
                  <Link
                    href="/register"
                    data-cursor-label={regOpen ? 'REGISTER' : '12 AM IST'}
                    onClick={() => {
                      sound?.playClick();
                      haptics?.heavy();
                    }}
                    className="cyber-beam-border w-full sm:w-auto min-w-0 px-7 py-3.5 rounded-xl text-base font-bold text-white btn-primary-themed shadow-2xl shadow-purple-900/55 flex items-center justify-center gap-2 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-400 shine-hover group"
                  >
                    {regOpen ? (
                      <>
                        <span>Register Interest Now</span>
                        <ArrowRight className="w-4 h-4 text-purple-100 shrink-0 group-hover:translate-x-1 transition-transform" />
                      </>
                    ) : (
                      <>
                        <Clock className="w-4 h-4 text-purple-200 shrink-0" />
                        <span>Register (Opens Tonight 12 AM IST)</span>
                      </>
                    )}
                  </Link>
                </MagneticButton>
                <Link
                  href="#tracks"
                  data-cursor-label="TRACKS"
                  onClick={() => sound?.playClick()}
                  className="min-h-[48px] px-5 py-3 rounded-xl text-sm font-semibold text-purple-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-purple-400/50 inline-flex items-center justify-center gap-2 transition-all shine-hover group"
                >
                  <span>Explore the five tracks</span>
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={14} delay={0.32} immediate={true}>
              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-4 text-xs sm:text-sm text-slate-300 pt-1">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
                  <Calendar className="w-4 h-4 text-purple-400 shrink-0" />
                  January 22–24, 2027 · 48 Hours Non-Stop
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                  Sathyabama IST, Chennai, Tamil Nadu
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
