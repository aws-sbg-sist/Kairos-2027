'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { TECHNICAL_TRACKS, EVENT_CONFIG } from '@/lib/config';
import {
  Users,
  ArrowRight,
  CheckCircle2,
  Copy,
  FileText,
  Check,
  AlertCircle,
  Lock,
  Download
} from 'lucide-react';
import { DeckUploader } from '@/components/forms/DeckUploader';

function CreateTeamContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialLeaderName = searchParams.get('name') || '';
  const initialLeaderEmail = searchParams.get('email') || '';
  const initialCollege = searchParams.get('college') || '';
  const initialMeetup = searchParams.get('meetup') || '';
  const initialTrack = searchParams.get('track') || TECHNICAL_TRACKS[0].id;

  const [formData, setFormData] = useState({
    teamName: '',
    trackId: initialTrack,
    institutionName: initialCollege || '',
    city: '',
    state: '',
    leaderName: initialLeaderName,
    leaderEmail: initialLeaderEmail,
    leaderPhone: '',
    leaderMeetupUrl: initialMeetup,
    problemTitle: '',
    problemAbstract: '',
    architecturePdfUrl: '',
    githubUrl: '',
  });

  const [authLoading, setAuthLoading] = useState(true);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [createdTeam, setCreatedTeam] = useState<any>(null);
  const [copied, setCopied] = useState(false);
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
            leaderName: prev.leaderName || s.fullName || '',
            leaderEmail: s.email || prev.leaderEmail,
            leaderPhone: prev.leaderPhone || s.phone || '',
            institutionName: prev.institutionName || s.institution || '',
            githubUrl: prev.githubUrl || s.githubUrl || '',
          }));
        }
      })
      .catch(() => { })
      .finally(() => setAuthLoading(false));
  }, []);

  const wordCount = formData.problemAbstract.trim() ? formData.problemAbstract.trim().split(/\s+/).length : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (wordCount > 300) {
      setError('Abstract exceeds maximum word limit of 300 words.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/v1/team', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setCreatedTeam(data.team);
      } else {
        setError(data.error || 'Failed to create team. Please try again.');
      }
    } catch (err: any) {
      setError(err.message || 'Error communicating with server.');
    } finally {
      setLoading(false);
    }
  };

  const copyInviteLink = () => {
    if (!createdTeam) return;
    const link = `${window.location.origin}/team/join?code=${createdTeam.teamCode}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-aws-canvas text-aws-snow">
      <Navbar />

      <main id="main-content" className="flex-grow pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="text-center space-y-3 mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono text-purple-300 bg-aws-squidInk border border-purple-500/30">
              <Users className="w-3.5 h-3.5 text-purple-400" />
              <span>Team Leader Portal • Online Round Submission</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
              Create Team & <span className="gradient-text-kairos">Submit Abstract</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
              Register your squad name, choose an enterprise track, and submit your project abstract. Teams require 3 to 5 members to qualify.
            </p>
          </div>

          {!EVENT_CONFIG.registrationsOpen ? (
            <div className="p-8 sm:p-12 rounded-3xl bg-aws-card border-2 border-amber-500/40 shadow-2xl space-y-8 animate-fadeIn text-center">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-300 mx-auto flex items-center justify-center font-bold shadow-lg shadow-amber-900/20">
                <Lock className="w-8 h-8 text-amber-400" />
              </div>
              <div className="space-y-3 max-w-lg mx-auto">
                <span className="text-xs font-mono text-amber-400 font-bold tracking-wider uppercase block">
                  Team Creation Portal • Access Locked
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-black text-white">
                  Official Team Registrations Opening Soon
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Squad creation and leader registration are temporarily locked for all participants while event timelines are finalized. You can prepare by assembling your 3–5 builders and downloading the official pitch template.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={EVENT_CONFIG.downloads.pitchTemplatePptx}
                  download="KAIROS_2027_Pitch_Template.pptx"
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
                Sign in or complete National Registration first so your Team Leader role and Online Round pitch deck bind to your verified identity.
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
          ) : !createdTeam ? (
            <div className="p-4 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl bg-aws-card border border-slate-700/60 shadow-xl">
              {/* Official Registrations Locked Alert */}
              <div className="p-4 sm:p-5 rounded-2xl bg-amber-950/40 border border-amber-500/40 mb-6 flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center justify-center font-bold shrink-0">
                  <Lock className="w-5 h-5 text-amber-400" />
                </div>
                <div className="text-xs space-y-1">
                  <span className="font-bold text-amber-200 text-sm block">Team Registrations Opening Soon</span>
                  <span className="text-slate-300 block leading-relaxed">
                    Official squad registration and team creation have not yet officially opened. Please finalize your team roster (3–5 members), Meetup RSVP, and project blueprint. Creation will unlock with the official launch.
                  </span>
                </div>
              </div>

              {error && (
                <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2 mb-6">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Team Details */}
                <div className="space-y-4">
                  <h3 className="text-xs font-mono  text-purple-300 font-bold border-b border-white/10 pb-2">
                    1. Squad Identity & Primary Track
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Team Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.teamName}
                        onChange={e => setFormData({ ...formData, teamName: e.target.value })}
                        placeholder="e.g. Chronos Distributed"
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm font-bold"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Primary Enterprise Track *</label>
                      <select
                        value={formData.trackId}
                        onChange={e => setFormData({ ...formData, trackId: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm bg-slate-900"
                      >
                        {TECHNICAL_TRACKS.map(t => (
                          <option key={t.id} value={t.id}>
                            Track {t.number}: {t.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-mono text-slate-300">Institution / College Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.institutionName}
                        onChange={e => setFormData({ ...formData, institutionName: e.target.value })}
                        placeholder="e.g. Sathyabama Institute of Science and Technology"
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">City *</label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={e => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g. Chennai"
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">State *</label>
                      <input
                        type="text"
                        required
                        value={formData.state}
                        onChange={e => setFormData({ ...formData, state: e.target.value })}
                        placeholder="e.g. Tamil Nadu"
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Team Leader Verification Confirmation */}
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <h3 className="text-xs font-mono  text-purple-300 font-bold border-b border-white/10 pb-2">
                    2. Team Leader Confirmation
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Leader Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.leaderName}
                        onChange={e => setFormData({ ...formData, leaderName: e.target.value })}
                        placeholder="Leader Name"
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Leader Email *</label>
                      <input
                        type="email"
                        required
                        disabled={Boolean(signedInEmail)}
                        value={formData.leaderEmail}
                        onChange={e => setFormData({ ...formData, leaderEmail: e.target.value })}
                        placeholder="leader@college.edu"
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm disabled:opacity-60"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Leader WhatsApp Phone *</label>
                      <input
                        type="tel"
                        required
                        value={formData.leaderPhone}
                        onChange={e => setFormData({ ...formData, leaderPhone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Leader Meetup Profile URL *</label>
                      <input
                        type="url"
                        required
                        value={formData.leaderMeetupUrl}
                        onChange={e => setFormData({ ...formData, leaderMeetupUrl: e.target.value })}
                        placeholder="https://www.meetup.com/members/..."
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Online Round Abstract & Problem Statement */}
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-mono  text-purple-300 font-bold">
                      3. Online Round Project Abstract
                    </h3>
                    <span className={`text-xs font-mono ${wordCount > 300 ? 'text-rose-400 font-bold' : 'text-slate-400'}`}>
                      {wordCount} / 300 words max
                    </span>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300">Project / Architecture Title *</label>
                    <input
                      type="text"
                      required
                      value={formData.problemTitle}
                      onChange={e => setFormData({ ...formData, problemTitle: e.target.value })}
                      placeholder="e.g. Chronos Stream: Sub-millisecond Event Mesh for Urban Telemetry"
                      className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm font-bold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300">Problem Statement & Proposed Solution Abstract *</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.problemAbstract}
                      onChange={e => setFormData({ ...formData, problemAbstract: e.target.value })}
                      placeholder="Describe the authentic engineering bottleneck, the AWS cloud services employed (e.g. Bedrock, ECS, IoT Core), and your expected end-to-end prototype deliverable..."
                      className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm leading-relaxed"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-end">
                      <a
                        href={EVENT_CONFIG.downloads.pitchTemplatePptx}
                        download="KAIROS_2027_Pitch_Template.pptx"
                        className="text-[11px] font-mono text-purple-300 hover:text-white underline"
                      >
                        Download Official Pitch Template (.pptx) →
                      </a>
                    </div>

                    <DeckUploader
                      label="Pitch Deck / Architecture File (Optional)"
                      artifactType="pitch_deck"
                      value={formData.architecturePdfUrl}
                      onChange={url => setFormData({ ...formData, architecturePdfUrl: url })}
                    />

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">GitHub Repository URL (Optional)</label>
                      <input
                        type="url"
                        value={formData.githubUrl}
                        onChange={e => setFormData({ ...formData, githubUrl: e.target.value })}
                        placeholder="https://github.com/team-repo"
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4 border-t border-white/10">
                  <button
                    type="submit"
                    disabled={true}
                    className="w-full py-4 rounded-xl font-bold text-sm text-slate-300 bg-amber-500/10 border border-amber-500/40 cursor-not-allowed shadow-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Lock className="w-4 h-4 text-amber-300" />
                    <span>Team Registrations Locked (Official Portal Opening Soon)</span>
                  </button>
                </div>

              </form>
            </div>
          ) : (
            /* Success Screen with Team Code & Invite Link */
            <div className="p-8 sm:p-12 rounded-3xl bg-aws-card border-2 border-purple-500 shadow-2xl space-y-8 animate-fadeIn text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-700 to-purple-900 text-slate-950 mx-auto flex items-center justify-center font-bold shadow-lg shadow-purple-900/40">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-emerald-400 font-bold ">
                  Squad Registered • Selection Stage: ONLINE ROUND APPLICANT
                </span>
                <h2 className="text-3xl font-display font-black text-white">
                  Team {createdTeam.teamName} Created!
                </h2>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  Share this unique Team Code with 2 to 5 teammates so they can join your official roster before the Online Round deadline.
                </p>
              </div>

              {/* Team Code Display Box */}
              <div className="p-6 rounded-2xl bg-aws-squidInk border border-purple-500/40 max-w-md mx-auto space-y-3">
                <span className="text-xs font-mono text-slate-400 block ">Your Official Team Code</span>
                <div className="text-4xl font-mono font-black text-purple-400 tracking-widest selection:bg-white">
                  {createdTeam.teamCode}
                </div>
                <div className="pt-2 flex items-center justify-center gap-2">
                  <button
                    onClick={copyInviteLink}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Link Copied!' : 'Copy Teammate Invite Link'}</span>
                  </button>
                </div>
              </div>

              {/* Roster Preview */}
              <div className="max-w-md mx-auto p-4 rounded-xl bg-slate-900 border border-slate-700/60 text-left space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>Current Roster (1 / 5 builders):</span>
                  <span className="text-purple-300">Min 3 Required</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950 flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{formData.leaderName} (Team Leader)</span>
                  <span className="text-emerald-400 font-mono text-[11px]">Meetup Verified</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/"
                  className="px-6 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-700 to-purple-900 text-white hover:brightness-110 transition-colors shadow-md"
                >
                  Return to Homepage
                </Link>
                <Link
                  href={`/team/join?code=${createdTeam.teamCode}`}
                  className="px-6 py-3 rounded-xl font-semibold text-xs bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors"
                >
                  Preview Join Page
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

export default function CreateTeamPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-aws-canvas text-white pt-32 text-center font-mono">
          <h1 className="text-2xl font-bold font-display text-white mb-2">Create Team &amp; Submit Abstract</h1>
          <p className="text-xs text-slate-400">Loading team registration...</p>
        </div>
      }
    >
      <CreateTeamContent />
    </Suspense>
  );
}
