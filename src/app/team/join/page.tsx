'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { EVENT_CONFIG } from '@/lib/config';
import {
  Users,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Search,
  Shirt,
  Lock,
  Download
} from 'lucide-react';

function JoinTeamContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCode = searchParams.get('code') || '';
  const initialName = searchParams.get('name') || '';
  const initialEmail = searchParams.get('email') || '';
  const initialCollege = searchParams.get('college') || '';
  const initialMeetup = searchParams.get('meetup') || '';

  const [teamCode, setTeamCode] = useState(initialCode);
  const [formData, setFormData] = useState({
    name: initialName,
    email: initialEmail,
    phone: '',
    collegeRegNo: '',
    college: initialCollege,
    role: 'Frontend' as 'Frontend' | 'Backend' | 'AI / Cloud' | 'UI/UX',
    meetupProfileUrl: initialMeetup,
    tshirtSize: 'L' as 'S' | 'M' | 'L' | 'XL' | 'XXL',
    hoodieSize: 'L' as 'S' | 'M' | 'L' | 'XL' | 'XXL',
  });

  const [authLoading, setAuthLoading] = useState(true);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [targetTeam, setTargetTeam] = useState<any>(null);
  const [searching, setSearching] = useState(false);
  const [joining, setJoining] = useState(false);
  const [joinedSuccess, setJoinedSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/v1/student/me')
      .then(res => (res.status === 401 ? null : res.json()))
      .then(data => {
        if (data?.success && data.student) {
          const s = data.student;
          setSignedInEmail(s.email);
          setFormData(prev => ({
            ...prev,
            name: prev.name || s.fullName || '',
            email: s.email || prev.email,
            phone: prev.phone || s.phone || '',
            college: prev.college || s.institution || '',
            tshirtSize: (s.tshirtSize as any) || prev.tshirtSize,
          }));
        }
      })
      .catch(() => { })
      .finally(() => setAuthLoading(false));
  }, []);

  // Fetch team details if code is provided
  useEffect(() => {
    if (initialCode) {
      handleLookupTeam(initialCode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCode]);

  const handleLookupTeam = async (codeToSearch?: string) => {
    const code = (codeToSearch || teamCode).trim();
    if (!code) {
      setError('Please enter a valid Team Code.');
      return;
    }

    setSearching(true);
    setError('');

    try {
      const res = await fetch(`/api/v1/team?code=${encodeURIComponent(code)}`);
      const data = await res.json();
      if (res.ok && data.team) {
        setTargetTeam(data.team);
      } else {
        setError(data.error || 'Team not found. Verify the Team Code with your team leader.');
        setTargetTeam(null);
      }
    } catch (err) {
      setError('Unable to reach server. Please try again.');
    } finally {
      setSearching(false);
    }
  };

  const handleJoinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetTeam) {
      setError('Please search and verify your target team first.');
      return;
    }

    setJoining(true);
    setError('');

    try {
      const res = await fetch('/api/v1/team', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          teamCode: targetTeam.teamCode,
          member: formData
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setJoinedSuccess(true);
      } else {
        setError(data.error || 'Failed to join team.');
      }
    } catch (err: any) {
      setError(err.message || 'Error communicating with server.');
    } finally {
      setJoining(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-aws-canvas text-aws-snow">
      <Navbar />

      <main className="flex-grow pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="text-center space-y-3 mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono text-purple-300 bg-aws-squidInk border border-purple-500/30">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>Registrations Locked • Opening Soon</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
              Join an Existing <span className="gradient-text-kairos">Squad</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-lg mx-auto">
              Enter your squad's unique Team Code, submit your profile, and claim your place on the official roster.
            </p>
          </div>

          {!EVENT_CONFIG.registrationsOpen ? (
            <div className="p-8 sm:p-12 rounded-3xl bg-aws-card border-2 border-amber-500/40 shadow-2xl space-y-8 animate-fadeIn text-center">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-300 mx-auto flex items-center justify-center font-bold shadow-lg shadow-amber-900/20">
                <Lock className="w-8 h-8 text-amber-400" />
              </div>
              <div className="space-y-3 max-w-lg mx-auto">
                <span className="text-xs font-mono text-amber-400 font-bold tracking-wider uppercase block">
                  Roster Join Portal • Access Locked
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-black text-white">
                  Official Team Roster Submissions Opening Soon
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Joining existing squad rosters via team codes is temporarily locked for all participants while event timelines are finalized. Once registrations open, you can submit your details and join your squad.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={EVENT_CONFIG.downloads.pitchTemplatePptx}
                  download="KAIROS_2027_Round0_Pitch_Template.pptx"
                  className="px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-600 text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Pitch Template (.pptx)</span>
                </a>
                <Link
                  href="/tracks"
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors"
                >
                  Explore 5 Tracks
                </Link>
                <Link
                  href="/"
                  className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-semibold transition-colors"
                >
                  Return Home
                </Link>
              </div>
            </div>
          ) : authLoading ? (
            <div className="p-10 rounded-3xl bg-aws-card border border-slate-700/60 text-center text-xs font-mono text-slate-400">
              Checking verified builder session...
            </div>
          ) : !signedInEmail ? (
            <div className="p-8 rounded-3xl bg-aws-card border border-purple-500/40 text-center space-y-4 shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-500/30 text-purple-300 mx-auto flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-white">Builder Account Required</h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                Sign in or register first before joining a squad so your verified identity links cleanly to your team roster and pass.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="/register"
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-colors"
                >
                  Register Account →
                </Link>
                <Link
                  href="/login"
                  className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-semibold transition-colors"
                >
                  Sign In
                </Link>
              </div>
            </div>
          ) : !joinedSuccess ? (
            <div className="p-4 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl bg-aws-card border border-slate-700/60 shadow-xl space-y-8">

              {/* Step A: Team Code Lookup */}
              <div className="space-y-3">
                <label className="text-xs font-mono  text-purple-300 font-bold block">
                  1. Enter Team Code (Provided by Team Lead)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={teamCode}
                    onChange={e => setTeamCode(e.target.value.toUpperCase())}
                    placeholder="e.g. KAIROS-T001"
                    className="flex-grow px-4 py-3 rounded-xl glass-input font-mono font-bold text-base sm:text-lg tracking-wider text-purple-400 "
                  />
                  <button
                    type="button"
                    onClick={() => handleLookupTeam()}
                    disabled={searching}
                    className="px-6 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-700 to-purple-900 text-slate-950 hover:bg-purple-600 transition-colors flex items-center gap-1.5 flex-shrink-0"
                  >
                    <Search className="w-4 h-4" />
                    <span>{searching ? 'Looking up...' : 'Verify Team'}</span>
                  </button>
                </div>

                {error && (
                  <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2 mt-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
              </div>

              {/* Target Team Card Found */}
              {targetTeam && (
                <div className="p-5 rounded-2xl bg-aws-squidInk border border-purple-500/40 space-y-3 animate-fadeIn">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-gradient-to-r from-purple-700 to-purple-900 text-slate-950">
                      {targetTeam.teamCode}
                    </span>
                    <span className="text-xs font-mono text-emerald-400">
                      Roster: {targetTeam.members.length} / 6 Builders
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white font-display">
                    Team: {targetTeam.teamName}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2">
                    <strong>Abstract:</strong> {targetTeam.problemTitle}
                  </p>
                  <div className="pt-1 flex items-center gap-2 text-xs font-mono text-purple-300">
                    <span>Leader: {targetTeam.leaderEmail}</span>
                  </div>
                </div>
              )}

              {/* Step B: Member Registration Form */}
              {targetTeam && (
                <form onSubmit={handleJoinSubmit} className="space-y-6 pt-4 border-t border-white/10 animate-fadeIn">
                  <h3 className="text-xs font-mono  text-purple-300 font-bold">
                    2. Confirm Your Member Details & Official Swag Sizing
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Email Address *</label>
                      <input
                        type="email"
                        required
                        disabled={Boolean(signedInEmail)}
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@college.edu"
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm disabled:opacity-60"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-mono text-slate-300">Institution / College Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.college}
                        onChange={e => setFormData({ ...formData, college: e.target.value })}
                        placeholder="e.g. Sathyabama Institute of Science and Technology"
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">WhatsApp Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">College Register / Roll Number *</label>
                      <input
                        type="text"
                        required
                        value={formData.collegeRegNo}
                        onChange={e => setFormData({ ...formData, collegeRegNo: e.target.value })}
                        placeholder="e.g. 44110901"
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Primary Squad Role *</label>
                      <select
                        value={formData.role}
                        onChange={e => setFormData({ ...formData, role: e.target.value as any })}
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm bg-slate-900"
                      >
                        <option value="Frontend">Frontend / UI Engineer</option>
                        <option value="Backend">Backend & Distributed Systems</option>
                        <option value="AI / Cloud">AI & Cloud Architecture</option>
                        <option value="UI/UX">UI/UX & Product Design</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Meetup Profile URL *</label>
                      <input
                        type="url"
                        required
                        value={formData.meetupProfileUrl}
                        onChange={e => setFormData({ ...formData, meetupProfileUrl: e.target.value })}
                        placeholder="https://www.meetup.com/members/..."
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm font-mono"
                      />
                    </div>

                    {/* Swag Sizing */}
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300 flex items-center gap-1">
                        <Shirt className="w-3 h-3 text-purple-400" />
                        <span>Builder T-Shirt Size</span>
                      </label>
                      <select
                        value={formData.tshirtSize}
                        onChange={e => setFormData({ ...formData, tshirtSize: e.target.value as any })}
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm bg-slate-900"
                      >
                        <option value="S">Small (S)</option>
                        <option value="M">Medium (M)</option>
                        <option value="L">Large (L)</option>
                        <option value="XL">Extra Large (XL)</option>
                        <option value="XXL">Double Extra Large (XXL)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300 flex items-center gap-1">
                        <Shirt className="w-3 h-3 text-purple-400" />
                        <span>Finalist Hoodie Size</span>
                      </label>
                      <select
                        value={formData.hoodieSize}
                        onChange={e => setFormData({ ...formData, hoodieSize: e.target.value as any })}
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm bg-slate-900"
                      >
                        <option value="S">Small (S)</option>
                        <option value="M">Medium (M)</option>
                        <option value="L">Large (L)</option>
                        <option value="XL">Extra Large (XL)</option>
                        <option value="XXL">Double Extra Large (XXL)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={true}
                    className="w-full py-4 rounded-xl font-bold text-sm text-slate-300 bg-amber-500/10 border border-amber-500/40 cursor-not-allowed shadow-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Lock className="w-4 h-4 text-amber-300" />
                    <span>Roster Submissions Locked (Official Portal Opening Soon)</span>
                  </button>
                </form>
              )}

            </div>
          ) : (
            /* Joined Success Screen */
            <div className="p-8 sm:p-12 rounded-3xl bg-aws-card border-2 border-emerald-500/50 shadow-2xl space-y-8 animate-fadeIn text-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center font-bold">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-purple-400 font-bold ">
                  Roster Confirmed • Official Admission
                </span>
                <h2 className="text-3xl font-display font-black text-white">
                  You are on Team {targetTeam?.teamName}!
                </h2>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  Your profile and Meetup RSVP have been recorded. You can now access the Hacker Dashboard to view checkpoint schedules and submission milestones.
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/dashboard"
                  className="px-6 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-700 to-purple-900 text-slate-950 hover:bg-purple-600 transition-colors shadow-md"
                >
                  Go to Hacker Dashboard
                </Link>
                <Link
                  href="/resources"
                  className="px-6 py-3 rounded-xl font-semibold text-xs bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors"
                >
                  Explore AWS Learning Library
                </Link>
              </div>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function JoinTeamPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-aws-canvas text-white pt-32 text-center font-mono">
          <h1 className="text-2xl font-bold font-display text-white mb-2">Join an Existing Squad</h1>
          <p className="text-xs text-slate-400">Loading team invitation...</p>
        </div>
      }
    >
      <JoinTeamContent />
    </Suspense>
  );
}
