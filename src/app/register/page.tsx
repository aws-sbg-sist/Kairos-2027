'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import {
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  AlertCircle,
  Clock,
  Users,
  MessageCircle,
  Copy,
  Check,
  ShieldCheck,
  Cloud,
  Instagram,
  BookOpen,
  Gift,
  PlayCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { EVENT_CONFIG, ELEVENLABS_SPONSOR, getIndividualRegistrationStatus } from '@/lib/config';
import { ElevenLabsBrandMark } from '@/components/sponsors/ElevenLabsBrandMark';
import { useRegistrationWindow } from '@/hooks/useRegistrationWindow';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

type RegStep = 1 | 2 | 3;

function formatCountdown(ms: number) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return {
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export default function RegisterPage() {
  // Server-synchronized midnight gate state (shared singleton request via hook)
  const regWindow = useRegistrationWindow();
  const initialStatus = getIndividualRegistrationStatus();
  const [isGateOpen, setIsGateOpen] = useState<boolean>(regWindow.isOpen);
  const [opensAtIso, setOpensAtIso] = useState<string>(regWindow.opensAt);
  const [serverOffsetMs, setServerOffsetMs] = useState<number>(regWindow.serverOffsetMs);
  const [remainingMs, setRemainingMs] = useState<number>(() => {
    if (regWindow.isOpen) return 0;
    const targetMs = new Date(regWindow.opensAt).getTime();
    return Number.isFinite(targetMs)
      ? Math.max(0, targetMs - (Date.now() + regWindow.serverOffsetMs))
      : initialStatus.remainingMs;
  });

  // 3-Step Registration Flow state
  const [step, setStep] = useState<RegStep>(1);
  const [registrationId, setRegistrationId] = useState<string>('');

  // Step 1 Form Data (strictly the 7 requested individual interest fields)
  const [formData, setFormData] = useState({
    fullName: '',
    yearOfStudy: '',
    institution: '',
    departmentAndCourse: '',
    previousHackathonExperience: '' as '' | 'Yes' | 'No',
    email: '',
    phone: '',
  });
  const [step1Error, setStep1Error] = useState('');
  const [step1Loading, setStep1Loading] = useState(false);

  // Step 2 Verification Gate Data (persist visited links across session/tab switches)
  const [meetupClicked, setMeetupClicked] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return (
        sessionStorage.getItem('kairos_step2_meetup_visited') === '1' ||
        localStorage.getItem('kairos_step2_meetup_visited') === '1'
      );
    } catch {
      return false;
    }
  });
  const [awsBuilderClicked, setAwsBuilderClicked] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return (
        sessionStorage.getItem('kairos_step2_aws_visited') === '1' ||
        localStorage.getItem('kairos_step2_aws_visited') === '1'
      );
    } catch {
      return false;
    }
  });
  const [meetupProfile, setMeetupProfile] = useState('');
  const [awsBuilderId, setAwsBuilderId] = useState('');
  const [confirmedMeetup, setConfirmedMeetup] = useState(false);
  const [confirmedAwsBuilder, setConfirmedAwsBuilder] = useState(false);
  const [step2Error, setStep2Error] = useState('');
  const [step2Loading, setStep2Loading] = useState(false);

  // Step 3 Final Confirmation & WhatsApp Invite (returned ONLY by server after Step 2)
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  // Sync local gate state from the deduplicated shared flags hook
  useEffect(() => {
    setServerOffsetMs(regWindow.serverOffsetMs);
    if (regWindow.opensAt) setOpensAtIso(regWindow.opensAt);
    setIsGateOpen(regWindow.isOpen);
    if (regWindow.isOpen) {
      setRemainingMs(0);
    } else {
      const targetMs = new Date(regWindow.opensAt).getTime();
      if (Number.isFinite(targetMs)) {
        setRemainingMs(Math.max(0, targetMs - (Date.now() + regWindow.serverOffsetMs)));
      }
    }
  }, [regWindow.isOpen, regWindow.opensAt, regWindow.serverOffsetMs]);

  // Fetch existing authenticated registration session on mount
  useEffect(() => {
    let active = true;

    fetch('/api/v1/register', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.success || !data.authenticated) return;
        if (data.registrationId) setRegistrationId(data.registrationId);
        setFormData((prev) => ({
          ...prev,
          fullName: data.fullName || prev.fullName,
          email: data.email || prev.email,
          institution: data.institution || prev.institution,
          departmentAndCourse: data.departmentAndCourse || prev.departmentAndCourse,
          yearOfStudy: data.yearOfStudy || prev.yearOfStudy,
          previousHackathonExperience:
            data.previousHackathonExperience || prev.previousHackathonExperience,
        }));

        if (data.step === 3) {
          if (data.whatsappUrl) setWhatsappUrl(data.whatsappUrl);
          setStep(3);
        } else if (data.step === 2) {
          setStep(2);
        }
      })
      .catch(() => {
        // Anonymous visitor begins cleanly on Step 1
      });

    return () => {
      active = false;
    };
  }, []);

  // Live countdown ticker until 12:00 AM IST midnight unlock
  useEffect(() => {
    if (isGateOpen) return;

    const targetMs = new Date(opensAtIso).getTime();
    if (isNaN(targetMs)) {
      setIsGateOpen(true);
      setRemainingMs(0);
      return;
    }

    const tick = () => {
      const syncedNow = Date.now() + serverOffsetMs;
      const diff = targetMs - syncedNow;
      if (diff <= 0) {
        setRemainingMs(0);
        setIsGateOpen(true);
      } else {
        setRemainingMs(diff);
      }
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [isGateOpen, opensAtIso, serverOffsetMs]);

  const fireCelebration = useCallback(() => {
    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#a855f7', '#ee05f2', '#38bdf8', '#34d399'],
      });
    } catch {
      // Ignore confetti issues in headless browsers
    }
  }, []);

  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep1Error('');

    if (!formData.yearOfStudy) {
      setStep1Error('Please select your current year of study.');
      return;
    }

    if (!formData.previousHackathonExperience) {
      setStep1Error('Please select Yes or No for previous hackathon experience.');
      return;
    }

    const digits = formData.phone.replace(/\D/g, '').length;
    if (digits < 7) {
      setStep1Error('Please enter a valid 10-digit mobile / WhatsApp number.');
      return;
    }

    setStep1Loading(true);
    sound?.playClick();
    haptics?.medium();

    try {
      const res = await fetch('/api/v1/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          yearOfStudy: formData.yearOfStudy,
          institution: formData.institution.trim(),
          departmentAndCourse: formData.departmentAndCourse.trim(),
          previousHackathonExperience: formData.previousHackathonExperience,
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        if (data.code === 'REGISTRATIONS_LOCKED') {
          setIsGateOpen(false);
        }
        setStep1Error(data.error || 'Could not record your details. Please review and try again.');
        return;
      }

      if (data.registrationId) setRegistrationId(data.registrationId);
      sound?.playSuccess?.();
      setStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setStep1Error('Network error while saving your details. Please check your connection and try again.');
    } finally {
      setStep1Loading(false);
    }
  };

  const canProceedToStep3 =
    meetupClicked &&
    awsBuilderClicked &&
    meetupProfile.trim().length >= 2 &&
    awsBuilderId.trim().length >= 2 &&
    confirmedMeetup &&
    confirmedAwsBuilder;

  const handleStep2Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep2Error('');

    if (!meetupClicked) {
      setStep2Error('Please open the official Meetup.com link above to join and RSVP first.');
      return;
    }
    if (!awsBuilderClicked) {
      setStep2Error('Please open the AWS Builder ID invite link above to create your Builder ID first.');
      return;
    }
    if (!meetupProfile.trim()) {
      setStep2Error('Please enter your Meetup profile URL or username.');
      return;
    }
    if (!awsBuilderId.trim()) {
      setStep2Error('Please enter the email or handle used for your AWS Builder ID.');
      return;
    }
    if (!confirmedMeetup || !confirmedAwsBuilder) {
      setStep2Error('Please check both confirmation boxes to unlock the final WhatsApp group step.');
      return;
    }

    setStep2Loading(true);
    sound?.playClick();
    haptics?.heavy();

    try {
      const res = await fetch('/api/v1/register/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          meetupClicked,
          awsBuilderClicked,
          meetupProfile: meetupProfile.trim(),
          awsBuilderId: awsBuilderId.trim(),
          confirmedMeetup,
          confirmedAwsBuilder,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        if (data.code === 'STEP1_SESSION_REQUIRED') {
          setStep(1);
        }
        setStep2Error(data.error || 'Verification failed. Please double-check your Meetup & AWS Builder ID details.');
        return;
      }

      if (data.registrationId) setRegistrationId(data.registrationId);
      if (data.whatsappUrl) setWhatsappUrl(data.whatsappUrl);
      sound?.playSuccess?.();
      setStep(3);
      fireCelebration();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setStep2Error('Network error while completing verification. Please try again.');
    } finally {
      setStep2Loading(false);
    }
  };

  const handleCopyWhatsappLink = async () => {
    if (!whatsappUrl) return;
    try {
      await navigator.clipboard.writeText(whatsappUrl);
      setCopiedLink(true);
      sound?.playClick();
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  const countdown = formatCountdown(remainingMs);

  const stepsMeta = [
    { num: 1, title: 'Your Details', sub: 'Individual interest' },
    { num: 2, title: 'Meetup & AWS ID', sub: '2 required signups' },
    { num: 3, title: 'WhatsApp Group', sub: 'Official community' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-aws-snow relative overflow-x-hidden">
      <Navbar />

      <main id="main-content" className="flex-grow pt-28 sm:pt-32 pb-24 relative z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center space-y-3 mb-8 sm:mb-10">
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono shadow-md border ${
                isGateOpen
                  ? 'text-emerald-300 bg-emerald-950/50 border-emerald-500/40'
                  : 'text-purple-200 bg-purple-950/60 border-purple-500/40'
              }`}
            >
              {isGateOpen ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Interest Intake Live</span>
                </>
              ) : (
                <>
                  <Clock className="w-3.5 h-3.5 text-purple-300" />
                  <span>Opening Tonight at 12:00 AM IST</span>
                </>
              )}
            </div>

            <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
              Register Your Interest for <span className="gradient-text-kairos">KAIROS 2027</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
              Register your interest below and join the WhatsApp group in Step 3 to receive further updates and instructions.
            </p>
          </div>

          {!isGateOpen ? (
            /* Countdown Card prior to 12:00 AM IST Midnight */
            <div className="p-6 sm:p-10 rounded-3xl bg-aws-card border-2 border-purple-500/40 shadow-2xl space-y-8 text-center relative overflow-hidden">
              <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 bg-purple-600/15 rounded-full blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl" />

              <div className="relative z-10 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-purple-500/20 border border-purple-400/40 text-purple-300 mx-auto flex items-center justify-center shadow-lg">
                  <Clock className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-purple-300 font-bold block">
                    Opens Tonight · 12:00 AM IST
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-display font-black text-white">
                    Interest Portal Unlocks at Midnight
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
                    Keep your college details, email, and phone number ready. Register your interest at 12:00 AM IST and join the WhatsApp group in Step 3 to receive further updates and instructions.
                  </p>
                </div>

                {/* Live Countdown */}
                <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto pt-2">
                  {[
                    { label: 'Hours', val: countdown.hours },
                    { label: 'Minutes', val: countdown.minutes },
                    { label: 'Seconds', val: countdown.seconds },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="p-4 rounded-2xl bg-aws-squidInk border border-purple-500/30 shadow-inner"
                    >
                      <span className="font-mono font-black text-3xl sm:text-4xl text-white tabular-nums block">
                        {item.val}
                      </span>
                      <span className="text-[11px] font-mono text-purple-300 uppercase tracking-wider">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Preview of the 3-step individual journey */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left pt-2">
                {stepsMeta.map((s) => (
                  <div
                    key={s.num}
                    className="p-4 rounded-2xl bg-aws-squidInk/90 border border-white/10 space-y-1"
                  >
                    <span className="text-[11px] font-mono font-bold text-purple-300">
                      STEP 0{s.num}
                    </span>
                    <div className="text-sm font-bold text-white">{s.title}</div>
                    <p className="text-xs text-slate-400">{s.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <h2 className="sr-only">Interest Onboarding Progress &amp; Form</h2>
              {/* 3-Step Visual Stepper */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-4 p-1.5 sm:p-3 rounded-2xl bg-aws-squidInk/95 border border-white/10">
                {stepsMeta.map((s) => {
                  const isActive = step === s.num;
                  const isCompleted = step > s.num;
                  return (
                    <div
                      key={s.num}
                      className={`px-1.5 sm:px-4 py-2 sm:py-2.5 rounded-xl flex flex-col sm:flex-row items-center text-center sm:text-left gap-1.5 sm:gap-2.5 transition-all ${
                        isActive
                          ? 'bg-purple-950/80 border border-purple-400/60 shadow-md shadow-purple-950/60'
                          : isCompleted
                          ? 'bg-emerald-950/40 border border-emerald-500/40'
                          : 'bg-white/[0.02] border border-white/5'
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                          isCompleted
                            ? 'bg-emerald-500 text-slate-950'
                            : isActive
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {isCompleted ? <Check className="w-4 h-4" /> : s.num}
                      </div>
                      <div className="w-full sm:w-auto min-w-0">
                        <div className={`text-[11px] sm:text-sm font-bold leading-tight sm:truncate ${isActive || isCompleted ? 'text-white' : 'text-slate-300'}`}>
                          {s.title}
                        </div>
                        <div className="text-[10px] sm:text-[11px] font-mono text-slate-400 truncate hidden sm:block">
                          {s.sub}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* ================================================================= */}
              {/* PAGE 1: INDIVIDUAL DETAILS (7 FIELDS)                              */}
              {/* ================================================================= */}
              <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="register-step-1"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="cyber-beam-border p-5 sm:p-8 lg:p-10 rounded-3xl bg-aws-card/95 border border-purple-500/30 shadow-2xl space-y-6"
                >
                  <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-purple-300 shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      <strong className="text-white block mb-0.5">
                        Step 1 of 3: Register Your Interest
                      </strong>
                      No team is required right now. Complete Step 1, finish Step 2, and join the WhatsApp group in Step 3 to receive further updates and instructions.
                    </div>
                  </div>

                  {step1Error && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs sm:text-sm flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>{step1Error}</span>
                    </div>
                  )}

                  <form onSubmit={handleStep1Submit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      {/* 1. Name */}
                      <div className="sm:col-span-2 space-y-1.5">
                        <label htmlFor="fullName" className="text-xs font-mono text-slate-200 block">
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Aarav Sharma"
                          className="w-full px-4 py-3 rounded-xl glass-input text-sm"
                        />
                      </div>

                      {/* 2. Email Address */}
                      <div className="space-y-1.5">
                        <label htmlFor="email" className="text-xs font-mono text-slate-200 block">
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@college.edu"
                          className="w-full px-4 py-3 rounded-xl glass-input text-sm"
                        />
                      </div>

                      {/* 3. Phone Number */}
                      <div className="space-y-1.5">
                        <label htmlFor="phone" className="text-xs font-mono text-slate-200 block">
                          Phone Number (WhatsApp) *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 rounded-xl glass-input text-sm"
                        />
                      </div>

                      {/* 4. College Name */}
                      <div className="sm:col-span-2 space-y-1.5">
                        <label htmlFor="institution" className="text-xs font-mono text-slate-200 block">
                          College Name *
                        </label>
                        <input
                          id="institution"
                          type="text"
                          required
                          autoComplete="organization"
                          value={formData.institution}
                          onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                          placeholder="e.g. Sathyabama Institute of Science and Technology"
                          className="w-full px-4 py-3 rounded-xl glass-input text-sm"
                        />
                      </div>

                      {/* 5. Year of Study */}
                      <div className="space-y-1.5">
                        <label htmlFor="yearOfStudy" className="text-xs font-mono text-slate-200 block">
                          Year of Study *
                        </label>
                        <select
                          id="yearOfStudy"
                          required
                          value={formData.yearOfStudy}
                          onChange={(e) => setFormData({ ...formData, yearOfStudy: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl glass-input text-sm bg-slate-900"
                        >
                          <option value="" disabled>Select your year of study</option>
                          <option value="1st Year">1st Year</option>
                          <option value="2nd Year">2nd Year</option>
                          <option value="3rd Year">3rd Year</option>
                          <option value="4th Year">4th Year</option>
                          <option value="Postgraduate / Masters">Postgraduate / Masters</option>
                        </select>
                      </div>

                      {/* 6. Department and Course */}
                      <div className="space-y-1.5">
                        <label htmlFor="departmentAndCourse" className="text-xs font-mono text-slate-200 block">
                          Department and Course *
                        </label>
                        <input
                          id="departmentAndCourse"
                          type="text"
                          required
                          value={formData.departmentAndCourse}
                          onChange={(e) =>
                            setFormData({ ...formData, departmentAndCourse: e.target.value })
                          }
                          placeholder="e.g. B.E. CSE / B.Tech AI & DS"
                          className="w-full px-4 py-3 rounded-xl glass-input text-sm"
                        />
                      </div>

                      {/* 7. Previous Hackathon Experience (Yes/No) */}
                      <div className="sm:col-span-2 space-y-2">
                        <span id="prev-exp-label" className="text-xs font-mono text-slate-200 block">
                          Previous Hackathon Experience *
                        </span>
                        <div role="radiogroup" aria-labelledby="prev-exp-label" className="grid grid-cols-2 gap-3">
                          {(['Yes', 'No'] as const).map((option) => {
                            const selected = formData.previousHackathonExperience === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                onClick={() => {
                                  sound?.playClick();
                                  setFormData({
                                    ...formData,
                                    previousHackathonExperience: option,
                                  });
                                }}
                                className={`min-h-[48px] px-4 py-3 rounded-xl border text-sm font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                                  selected
                                    ? 'bg-purple-600/30 border-purple-400 text-white shadow-md shadow-purple-950/50'
                                    : 'bg-aws-squidInk border-white/15 text-slate-300 hover:border-purple-500/40 hover:text-white'
                                }`}
                              >
                                <span
                                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                    selected
                                      ? 'border-purple-300 bg-purple-400'
                                      : 'border-slate-500'
                                  }`}
                                >
                                  {selected && <span className="w-1.5 h-1.5 rounded-full bg-slate-950" />}
                                </span>
                                <span>
                                  {option === 'Yes' ? 'Yes, I have participated before' : 'No, this will be my first'}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10">
                      <button
                        type="submit"
                        disabled={step1Loading}
                        className="w-full min-h-[52px] py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base text-white btn-primary-themed shadow-xl shadow-purple-900/40 flex items-center justify-center gap-2 transition-transform active:scale-[0.98] disabled:opacity-60"
                      >
                        {step1Loading ? (
                          <span>Saving Your Details...</span>
                        ) : (
                          <>
                            <span>Save Details &amp; Proceed to Step 2</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* ================================================================= */}
              {/* PAGE 2: MEETUP.COM + AWS BUILDER ID GATE                          */}
              {/* ================================================================= */}
              {step === 2 && (
                <motion.div
                  key="register-step-2"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="cyber-beam-border p-5 sm:p-8 lg:p-10 rounded-3xl bg-aws-card/95 border border-purple-500/35 shadow-2xl space-y-6"
                >
                  <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-xs sm:text-sm text-emerald-200">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      <span>
                        Step 1 Saved for <strong className="text-white">{formData.fullName}</strong>{' '}
                        (<span className="font-mono">{formData.email}</span>)
                      </span>
                    </div>
                    {registrationId && (
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        REF: {registrationId}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="text-xl sm:text-2xl font-display font-black text-white">
                      Step 2 of 3: Meetup &amp; AWS Builder ID
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Complete both signups below to move to Step 3 and join the KAIROS 2027 WhatsApp group for further updates and instructions.
                    </p>
                  </div>

                  {step2Error && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs sm:text-sm flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>{step2Error}</span>
                    </div>
                  )}

                  <form onSubmit={handleStep2Submit} className="space-y-5">
                    {/* Action 1: Meetup.com */}
                    <div
                      className={`p-5 rounded-2xl border space-y-4 transition-colors ${
                        meetupClicked && confirmedMeetup && meetupProfile.trim()
                          ? 'bg-emerald-950/20 border-emerald-500/45'
                          : 'bg-aws-squidInk border-white/15'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 flex items-center justify-center shrink-0">
                            <Users className="w-4 h-4" />
                          </div>
                          <div>
                            <h3 className="text-sm sm:text-base font-bold text-white">
                              1. Register on Meetup.com (AWS SBG SIST)
                            </h3>
                            <p className="text-xs text-slate-400">
                              Open our official Meetup chapter page, join the group, and RSVP for the event.
                            </p>
                          </div>
                        </div>

                        <a
                          href={EVENT_CONFIG.organizer.meetupUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            sound?.playClick();
                            setMeetupClicked(true);
                            try {
                              sessionStorage.setItem('kairos_step2_meetup_visited', '1');
                              localStorage.setItem('kairos_step2_meetup_visited', '1');
                            } catch {}
                          }}
                          className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 transition-all ${
                            meetupClicked
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                              : 'bg-purple-600 hover:bg-purple-500 text-white shadow-md'
                          }`}
                        >
                          <span>{meetupClicked ? 'Opened Meetup' : 'Open Meetup Page'}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="meetupProfile" className="text-xs font-mono text-slate-300 block">
                          Your Meetup Profile URL or Username *
                        </label>
                        <input
                          id="meetupProfile"
                          type="text"
                          required
                          value={meetupProfile}
                          onChange={(e) => setMeetupProfile(e.target.value)}
                          placeholder="e.g. https://www.meetup.com/members/12345678/ or @username"
                          className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm font-mono"
                        />
                      </div>

                      <label className="flex items-start gap-2.5 cursor-pointer text-xs sm:text-sm text-slate-200 select-none">
                        <input
                          type="checkbox"
                          checked={confirmedMeetup}
                          onChange={(e) => setConfirmedMeetup(e.target.checked)}
                          className="mt-0.5 w-4 h-4 rounded border-slate-500 accent-purple-500"
                        />
                        <span>
                          I confirm that I have joined{' '}
                          <strong className="text-white">AWS SBG at Sathyabama IST</strong> on Meetup.com.
                        </span>
                      </label>
                    </div>

                    {/* Action 2: AWS Builder ID */}
                    <div
                      className={`p-5 rounded-2xl border space-y-4 transition-colors ${
                        awsBuilderClicked && confirmedAwsBuilder && awsBuilderId.trim()
                          ? 'bg-emerald-950/20 border-emerald-500/45'
                          : 'bg-aws-squidInk border-white/15'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-300 flex items-center justify-center shrink-0">
                            <Cloud className="w-4 h-4" />
                          </div>
                          <div>
                            <h3 className="text-sm sm:text-base font-bold text-white">
                              2. Create Your AWS Builder ID
                            </h3>
                            <p className="text-xs text-slate-400">
                              Use our official invite link to create your AWS Builder ID account.
                            </p>
                          </div>
                        </div>

                        <a
                          href={EVENT_CONFIG.organizer.awsBuilderInviteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            sound?.playClick();
                            setAwsBuilderClicked(true);
                            try {
                              sessionStorage.setItem('kairos_step2_aws_visited', '1');
                              localStorage.setItem('kairos_step2_aws_visited', '1');
                            } catch {}
                          }}
                          className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 transition-all ${
                            awsBuilderClicked
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                              : 'bg-sky-600 hover:bg-sky-500 text-white shadow-md'
                          }`}
                        >
                          <span>{awsBuilderClicked ? 'Opened AWS Invite' : 'Create AWS Builder ID'}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="awsBuilderId" className="text-xs font-mono text-slate-300 block">
                          Your AWS Builder ID Email or Handle *
                        </label>
                        <input
                          id="awsBuilderId"
                          type="text"
                          required
                          value={awsBuilderId}
                          onChange={(e) => setAwsBuilderId(e.target.value)}
                          placeholder="e.g. aarav@gmail.com or https://community.aws/@handle"
                          className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm font-mono"
                        />
                      </div>

                      <label className="flex items-start gap-2.5 cursor-pointer text-xs sm:text-sm text-slate-200 select-none">
                        <input
                          type="checkbox"
                          checked={confirmedAwsBuilder}
                          onChange={(e) => setConfirmedAwsBuilder(e.target.checked)}
                          className="mt-0.5 w-4 h-4 rounded border-slate-500 accent-sky-500"
                        />
                        <span>
                          I confirm that I have created my <strong className="text-white">AWS Builder ID</strong> using the invite link above.
                        </span>
                      </label>
                    </div>

                    {/* Gate Status & Final Unlock Submit */}
                    <div className="pt-2 space-y-3">
                      {!canProceedToStep3 && (
                        <div className="p-3 rounded-xl bg-amber-950/35 border border-amber-500/30 text-amber-200 text-xs font-mono flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                          <span>
                            Complete both actions above (visit both links, fill both fields, and check both boxes) to reveal the WhatsApp group link.
                          </span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={!canProceedToStep3 || step2Loading}
                        className="w-full min-h-[52px] py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base text-white btn-primary-themed shadow-xl shadow-purple-900/40 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed"
                      >
                        {step2Loading ? (
                          <span>Saving Verification...</span>
                        ) : (
                          <>
                            <span>Proceed to Step 3: WhatsApp Group</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* ================================================================= */}
              {/* PAGE 3: FINAL CONFIRMATION & WHATSAPP GROUP INVITE                */}
              {/* ================================================================= */}
              {step === 3 && (
                <motion.div
                  key="register-step-3"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="cyber-beam-border p-6 sm:p-10 rounded-3xl bg-aws-card/95 border-2 border-emerald-500/50 shadow-2xl space-y-8 text-center relative overflow-hidden"
                >
                  <div
                    className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(16, 185, 129, 0.16) 0%, transparent 70%)' }}
                  />

                  <div className="relative z-10 space-y-3">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40 shadow-lg">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>

                    {registrationId && (
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-950/70 text-emerald-300 border border-emerald-500/40">
                        REFERENCE ID: {registrationId}
                      </span>
                    )}

                    <h2 className="text-2xl sm:text-4xl font-display font-black text-white">
                      You&apos;re In{formData.fullName ? `, ${formData.fullName.split(' ')[0]}` : ''}!
                    </h2>

                    <p className="text-sm sm:text-base text-slate-300 max-w-lg mx-auto leading-relaxed">
                      Your interest details, Meetup membership, and AWS Builder ID setup have been recorded. Join the WhatsApp group below in Step 3 to receive further updates and instructions.
                    </p>
                  </div>

                  {/* Official WhatsApp Group Card */}
                  <div className="relative z-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-emerald-950/60 via-aws-squidInk to-purple-950/40 border border-emerald-500/50 space-y-5 max-w-xl mx-auto shadow-xl">
                    <div className="flex items-center justify-center gap-2 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider">
                      <MessageCircle className="w-4 h-4" />
                      <span>Final Step · Official Announcement Channel</span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white">
                        Join the KAIROS 2027 WhatsApp Group
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        Join the WhatsApp group in Step 3 below to receive further updates and instructions on Online Round announcements, Open Innovation (Software &amp; Hardware), and team formation.
                      </p>
                    </div>

                    {whatsappUrl ? (
                      <div className="space-y-3 pt-1">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            sound?.playClick();
                            haptics?.heavy();
                          }}
                          className="w-full min-h-[52px] px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm sm:text-base shadow-lg shadow-emerald-950/60 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                        >
                          <MessageCircle className="w-5 h-5" />
                          <span>Join WhatsApp Group Now</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>

                        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-black/40 border border-white/10">
                          <code className="text-[11px] sm:text-xs font-mono text-slate-300 truncate flex-1 text-left px-1">
                            {whatsappUrl}
                          </code>
                          <button
                            type="button"
                            onClick={handleCopyWhatsappLink}
                            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-mono font-semibold inline-flex items-center gap-1 shrink-0 transition-colors"
                          >
                            {copiedLink ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 rounded-xl bg-black/35 border border-emerald-500/30 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        Your verification is complete. Check your confirmation email or contact{' '}
                        <a href="mailto:sistawscc@gmail.com" className="text-emerald-300 underline">
                          sistawscc@gmail.com
                        </a>{' '}
                        for the direct community invite link.
                      </div>
                    )}
                  </div>

                  {/* Optional Club Instagram Follow Card */}
                  <div className="relative z-10 p-4 sm:p-5 rounded-2xl bg-purple-950/30 border border-purple-500/35 max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-fuchsia-500/15 border border-fuchsia-400/30 text-fuchsia-300 flex items-center justify-center shrink-0">
                        <Instagram className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-white">
                          Follow AWS SBG SIST on Instagram
                        </p>
                        <p className="text-[11px] sm:text-xs text-slate-300 font-mono">
                          Workshops, hackathon updates &amp; highlights ·{' '}
                          <span className="text-fuchsia-300 font-semibold">
                            {EVENT_CONFIG.socialHandles.instagram}
                          </span>
                        </p>
                      </div>
                    </div>

                    <a
                      href={EVENT_CONFIG.socialHandles.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        sound?.playClick();
                        haptics?.medium();
                      }}
                      className="min-h-[40px] px-4 py-2 rounded-xl bg-gradient-to-r from-fuchsia-600/90 to-purple-600/90 hover:from-fuchsia-500 hover:to-purple-500 text-white font-bold text-xs inline-flex items-center gap-1.5 shrink-0 shadow-md shadow-purple-950/40 transition-all active:scale-[0.98]"
                    >
                      <span>Follow {EVENT_CONFIG.socialHandles.instagram}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  {/* ElevenLabs Participant Perks & Hacker Guide Card */}
                  <div className="relative z-10 p-5 sm:p-6 rounded-2xl bg-slate-950/85 border border-sky-400/35 max-w-xl mx-auto text-left space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <ElevenLabsBrandMark size="xs" variant="dark" />
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 text-[11px] font-mono font-bold self-start sm:self-auto">
                        <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Participant Perks · $22 Value</span>
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-base sm:text-lg font-display font-bold text-white">
                        Claim Your Free ElevenLabs Creator Tier (131k Credits)
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Every registered KAIROS 2027 participant receives 1 month free of ElevenLabs Creator Tier ($22 value, 131k credits), plus a chance to win 3 months of Pro Tier (Overall Winners) or Scale Tier ($897/member, Best Project Built with ElevenLabs). Redeem via the <strong className="text-white">#coupon-codes</strong> channel in the ElevenLabs Discord using your registration email.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                      <a
                        href={ELEVENLABS_SPONSOR.hackerGuideUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white inline-flex items-center gap-1.5 transition"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                        <span>Hacker Guide</span>
                        <ExternalLink className="w-3 h-3 text-slate-400" aria-hidden="true" />
                      </a>
                      <a
                        href={ELEVENLABS_SPONSOR.discordUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] px-3.5 py-2 rounded-xl bg-indigo-600/25 hover:bg-indigo-600/40 border border-indigo-400/40 text-indigo-100 inline-flex items-center gap-1.5 transition"
                      >
                        <span>ElevenLabs Discord</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                      <a
                        href={ELEVENLABS_SPONSOR.redemptionVideoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/15 text-slate-200 inline-flex items-center gap-1.5 transition"
                      >
                        <PlayCircle className="w-3.5 h-3.5 text-rose-300" aria-hidden="true" />
                        <span>Tutorial</span>
                      </a>
                      <Link
                        href="/sponsors#elevenlabs"
                        className="min-h-[40px] px-3 py-2 text-purple-300 hover:text-white inline-flex items-center gap-1 underline decoration-purple-400/40"
                      >
                        <span>Full Details →</span>
                      </Link>
                    </div>
                  </div>

                  <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 pt-2 text-xs font-mono">
                    <Link
                      href="/tracks"
                      className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 hover:text-white transition-colors"
                    >
                      Explore Open Innovation →
                    </Link>
                    <Link
                      href="/"
                      className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 hover:text-white transition-colors"
                    >
                      Return to Home
                    </Link>
                  </div>
                </motion.div>
              )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
