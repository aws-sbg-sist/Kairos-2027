'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Building2,
  Award,
  CheckCircle2,
  Download,
  Send,
  ArrowRight,
  Users,
  Briefcase,
  Layers,
  ShieldCheck,
  Flame,
  PhoneCall,
  Mail,
  FileText
} from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { EVENT_CONFIG, SPONSOR_TIERS } from '@/lib/config';
import { CLOUD_ASSETS } from '@/lib/media';
import { ElevenLabsSponsorShowcase } from '@/components/sponsors/ElevenLabsSponsorShowcase';
import { KonfHubPartnerShowcase } from '@/components/partners/KonfHubPartnerShowcase';
import { ProXCPartnerShowcase } from '@/components/partners/ProXCPartnerShowcase';
import { EventopiaPartnerShowcase } from '@/components/partners/EventopiaPartnerShowcase';
import { GeeksforGeeksPartnerShowcase } from '@/components/partners/GeeksforGeeksPartnerShowcase';

export default function SponsorsPage() {
  const [selectedTier, setSelectedTier] = useState<string>('powered_by');
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    contactEmail: '',
    contactPhone: '',
    interestedTier: 'Co-Powered By Partner (₹25,000)',
    customRequirements: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailDelivered, setEmailDelivered] = useState(false);
  const [submittedId, setSubmittedId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const buildSponsorMailtoHref = () => {
    const subject = `KAIROS 2027 Corporate Partnership Proposal — ${formData.companyName || 'Organization'}`;
    const body = [
      'Hello KAIROS 2027 Partnerships Team,',
      '',
      'Please find our corporate partnership proposal details below:',
      submittedId ? `Reference ID: ${submittedId}` : '',
      `Organization: ${formData.companyName}`,
      `Partnership Tier: ${formData.interestedTier}`,
      `Contact Person: ${formData.contactPerson}`,
      `Corporate Email: ${formData.contactEmail}`,
      `Phone / WhatsApp: ${formData.contactPhone || 'Not provided'}`,
      '',
      'Custom Requirements / Questions:',
      formData.customRequirements || 'None specified',
    ]
      .filter(Boolean)
      .join('\n');
    return `mailto:sistawscc@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleTierSelect = (tierId: string, tierName: string, tierAmount: string) => {
    setSelectedTier(tierId);
    setFormData(prev => ({ ...prev, interestedTier: `${tierName} (${tierAmount})` }));
    requestAnimationFrame(() => {
      const formElement = document.getElementById('inquiry-form');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/sponsor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
        setEmailDelivered(Boolean(data.emailDelivered));
        setSubmittedId(String(data.inquiryId || ''));
      } else {
        setErrorMsg(data.error || 'Failed to submit inquiry. Please email us directly.');
      }
    } catch (err) {
      setErrorMsg('Network error. Please try again or reach out to sistawscc@gmail.com');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-100 flex flex-col justify-between relative overflow-x-clip">
      <Navbar />
      <main id="main-content" className="pt-28 pb-24 flex-1 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Header Breadcrumb & Tag */}
          <div className="flex flex-wrap items-center gap-2 mb-6 text-xs text-slate-400">
            <Link href="/" className="hover:text-slate-200">Home</Link>
            <span>/</span>
            <span className="text-purple-400 font-mono">Corporate Partnerships</span>
          </div>

          {/* Hero Title */}
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div role="status" className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-400 text-xs font-mono font-medium mb-5 shadow-md">
              <div className="relative w-4 h-4 rounded overflow-hidden">
                <Image
                  src="/assets/sponsors.png"
                  alt=""
                  fill
                  sizes="16px"
                  className="object-contain"
                />
              </div>
              <span>Strategic Enterprise Collaboration</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
              <KineticText as="span" immediate={true} text="Partner with KAIROS 2027" className="block justify-center" />
              <span className="gradient-text-kairos text-glow-kairos bg-clip-text text-transparent">
                National 48-Hour Student Hackathon
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
              Connect directly with 75 selected finalist teams (225–375 expected builders) chosen from undergraduate and postgraduate engineering and technology students across India through our two-stage selection process.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#confirmed-sponsors"
                data-cursor-label="SPONSORS"
                className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500/15 border border-emerald-400/40 hover:border-emerald-300 text-emerald-200 hover:text-white font-bold text-sm transition shine-hover active:scale-[0.96]"
              >
                <Award className="w-4 h-4 text-emerald-300" />
                <span>Confirmed Sponsors &amp; Perks</span>
              </a>
              <a
                href={CLOUD_ASSETS.sponsorshipProspectusPdf}
                download="KAIROS_2027_Sponsorship_Prospectus.pdf"
                data-cursor-label="PDF"
                className="min-h-[48px] inline-flex items-center gap-2.5 px-6 py-3 rounded-xl btn-primary-themed text-white font-bold text-sm transition shadow-lg shadow-purple-900/40 shine-hover active:scale-[0.96]"
              >
                <Download className="w-4 h-4" />
                Download Sponsorship Prospectus (PDF)
              </a>
              <a
                href="#inquiry-form"
                data-cursor-label="INQUIRE"
                className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-purple-500/50 text-slate-200 font-medium text-sm transition shine-hover active:scale-[0.96]"
              >
                <Send className="w-4 h-4 text-purple-400" />
                Submit Sponsorship Inquiry
              </a>
            </div>
          </div>

          {/* Confirmed Official Sponsors & Partners */}
          <section
            id="confirmed-sponsors"
            aria-labelledby="confirmed-sponsors-heading"
            className="mb-20 scroll-mt-[calc(6rem+env(safe-area-inset-top,0px))]"
          >
            <ScrollReveal direction="up" distance={16} immediate={true}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-emerald-300 font-bold block mb-1.5">
                    Official Sponsors &amp; Partners
                  </span>
                  <h2 id="confirmed-sponsors-heading" className="text-2xl sm:text-3xl font-display font-black text-white">
                    Confirmed Partners Supporting KAIROS 2027
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 max-w-md">
                  Exclusive registration via KonfHub, ecosystem opportunities via PROXC, official platform partnership via GeeksforGeeks, official media partnership via Eventopia.in, and confirmed official sponsorship from ElevenLabs.
                </p>
              </div>
            </ScrollReveal>

            <div className="space-y-8">
              <div id="elevenlabs" className="scroll-mt-[calc(6rem+env(safe-area-inset-top,0px))]">
                <ScrollReveal direction="up" distance={18} immediate={true}>
                  <ElevenLabsSponsorShowcase variant="full" />
                </ScrollReveal>
              </div>

              <div id="konfhub" className="scroll-mt-[calc(6rem+env(safe-area-inset-top,0px))]">
                <ScrollReveal direction="up" distance={18} immediate={true}>
                  <KonfHubPartnerShowcase variant="full" />
                </ScrollReveal>
              </div>

              <div id="proxc" className="scroll-mt-[calc(6rem+env(safe-area-inset-top,0px))]">
                <ScrollReveal direction="up" distance={18} immediate={true}>
                  <ProXCPartnerShowcase variant="full" />
                </ScrollReveal>
              </div>

              <div id="geeksforgeeks" className="scroll-mt-[calc(6rem+env(safe-area-inset-top,0px))]">
                <ScrollReveal direction="up" distance={18} immediate={true}>
                  <GeeksforGeeksPartnerShowcase variant="full" />
                </ScrollReveal>
              </div>

              <div id="eventopia" className="scroll-mt-[calc(6rem+env(safe-area-inset-top,0px))]">
                <ScrollReveal direction="up" distance={18} immediate={true}>
                  <EventopiaPartnerShowcase variant="full" />
                </ScrollReveal>
              </div>
            </div>
          </section>

          {/* ROI Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 cyber-edge-card group">
              <div className="w-10 h-10 rounded-xl bg-purple-950/60 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-5 h-5" />
              </div>
              <div className="text-3xl font-black text-white font-mono mb-1 tabular-nums">225–375</div>
              <div className="text-xs text-purple-400 font-semibold  mb-2">Expected Finalist Builders</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Every finalist team on campus submitted their project abstract, cloud architecture diagram, and working prototype for Online Round screening.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 cyber-edge-card group">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-400 mb-4 group-hover:scale-110 transition-transform">
                <Briefcase className="w-5 h-5" />
              </div>
              <div className="text-3xl font-black text-white font-mono mb-1">Opt-In</div>
              <div className="text-xs text-sky-400 font-semibold  mb-2">Pre-Screened Resumes</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Instant access to verified GitHub portfolios, AWS certification credentials, and code submissions of all 75 finalist teams.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 cyber-edge-card group">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
                <Layers className="w-5 h-5" />
              </div>
              <div className="text-3xl font-black text-white font-mono mb-1 tabular-nums">48 Hours</div>
              <div className="text-xs text-emerald-400 font-semibold  mb-2">Direct API Integration</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Have student engineering teams build, test, and demo working prototypes using your SDKs, APIs, or cloud services.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 cyber-edge-card group">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-3xl font-black text-white font-mono mb-1">Two-Stage</div>
              <div className="text-xs text-purple-400 font-semibold  mb-2">Authentic Merit</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Two-stage shortlisting ensures teams earn their finals spot based purely on working software and technical merit.
              </p>
            </div>
          </div>

          {/* Tier Cards Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">Enterprise Partnership Tiers</h2>
            <p className="text-slate-400 text-sm">
              Choose a sponsorship tier aligned with your branding, developer outreach, or campus hiring goals.
            </p>
          </div>

          {/* Tiers Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-8 gap-y-8 mb-20">
            {SPONSOR_TIERS.map((tier) => {
              const isSelected = selectedTier === tier.id;
              return (
                <div key={tier.id} className="relative pt-3.5 flex flex-col">
                  {tier.id === 'title' && (
                    <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-purple-700 to-purple-900 text-white text-xs font-black shadow-md whitespace-nowrap z-30">
                      Lead Tier
                    </div>
                  )}
                  {tier.id === 'powered_by' && (
                    <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-sky-500 text-white text-xs font-black shadow-md whitespace-nowrap z-30">
                      High Impact
                    </div>
                  )}
                  <SpotlightCard
                    enableTilt={true}
                    beamBorder={tier.id === 'title' || isSelected}
                    maxTilt={3.5}
                    spotlightColor={tier.id === 'title' ? 'rgba(238, 5, 242, 0.22)' : 'rgba(56, 189, 248, 0.16)'}
                    borderColor={isSelected ? 'rgba(238, 5, 242, 0.7)' : 'rgba(168, 85, 247, 0.45)'}
                    contentClassName="flex flex-col justify-between"
                    className={`flex-1 rounded-2xl p-7 pt-8 border relative ${isSelected
                      ? 'ring-2 ring-cyber-magenta/60 bg-slate-900/95'
                      : tier.id === 'title'
                        ? 'bg-gradient-to-b from-purple-950/60 via-slate-900/95 to-slate-950/95 border-purple-500 shadow-xl shadow-purple-900/30'
                        : tier.id === 'powered_by'
                          ? 'bg-slate-900/95 border-sky-500/50 shadow-xl shadow-sky-950'
                          : 'bg-slate-900/95 border-slate-800 hover:border-slate-700'
                      }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded bg-slate-800 text-slate-300">
                          {tier.statusBadge}
                        </span>
                        {isSelected && (
                          <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-cyber-magenta/20 text-purple-200 border border-cyber-magenta/50">
                            Selected
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
                      <div className="text-3xl font-black text-white font-mono mb-4">
                        {tier.amount}
                      </div>
                      <p className="text-xs text-slate-400 mb-6 min-h-[36px]">
                        {tier.description}
                      </p>

                      <div className="space-y-3 mb-8 border-t border-slate-800/80 pt-6">
                        <div className="text-xs font-mono text-slate-400 font-bold mb-2">
                          Key Deliverables &amp; Access:
                        </div>
                        {tier.highlights.map((highlight, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                            <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <button
                        type="button"
                        data-cursor-label="SELECT"
                        onClick={() => handleTierSelect(tier.id, tier.name, tier.amount)}
                        className={`w-full min-h-[46px] py-3 px-4 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 shine-hover active:scale-[0.96] group ${tier.id === 'title'
                          ? 'btn-primary-themed text-white'
                          : tier.id === 'powered_by'
                            ? 'bg-sky-500 text-white hover:bg-blue-600'
                            : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                          }`}
                      >
                        <span>Select {tier.name.split(' ')[0]}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                      <p className="text-[11px] text-center text-slate-400 mt-2">
                        Recommended for: {tier.recommendedFor}
                      </p>
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>

          {/* Semantic Comparison Table for Tiers & Deliverables */}
          <div tabIndex={0} role="region" aria-label="Partnership matrix comparison table" className="overflow-x-auto my-14">
            <h3 className="text-xl font-bold font-display text-white mb-4">
              Partnership Matrix &amp; Deliverables Breakdown
            </h3>
            <table className="w-full text-left border-collapse border border-slate-800 rounded-2xl overflow-hidden text-sm">
              <caption className="sr-only">Corporate Partnership Tiers &amp; Deliverables Comparison</caption>
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-xs font-mono text-purple-300 uppercase tracking-wider">
                  <th scope="col" className="px-5 py-4">Sponsorship Tier</th>
                  <th scope="col" className="px-5 py-4">Investment</th>
                  <th scope="col" className="px-5 py-4">Stage Keynote</th>
                  <th scope="col" className="px-5 py-4">Jury Seats</th>
                  <th scope="col" className="px-5 py-4">Talent &amp; Resume Access</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 bg-slate-900/60">
                <tr className="hover:bg-purple-950/20 transition-colors">
                  <th scope="row" className="px-5 py-4 font-bold text-white">Title Presenting Partner</th>
                  <td className="px-5 py-4 font-mono text-purple-300 font-bold">₹50,000</td>
                  <td className="px-5 py-4 text-slate-300">20-Min Opening Keynote</td>
                  <td className="px-5 py-4 text-slate-300">2 Grand Jury Seats</td>
                  <td className="px-5 py-4 text-slate-300">Opt-in Shortlisted Resumes</td>
                </tr>
                <tr className="hover:bg-purple-950/20 transition-colors">
                  <th scope="row" className="px-5 py-4 font-bold text-white">Co-Powered By Partner</th>
                  <td className="px-5 py-4 font-mono text-purple-300 font-bold">₹25,000</td>
                  <td className="px-5 py-4 text-slate-300">10-Min Technical Session</td>
                  <td className="px-5 py-4 text-slate-300">1 Grand Jury Seat</td>
                  <td className="px-5 py-4 text-slate-300">Opt-in Shortlisted Applicant Resumes</td>
                </tr>
                <tr className="hover:bg-purple-950/20 transition-colors">
                  <th scope="row" className="px-5 py-4 font-bold text-white">Associate / Gold Partner</th>
                  <td className="px-5 py-4 font-mono text-purple-300 font-bold">₹10,000</td>
                  <td className="px-5 py-4 text-slate-300">5-Min Briefing Address</td>
                  <td className="px-5 py-4 text-slate-300">1 Checkpoint Evaluator Slot</td>
                  <td className="px-5 py-4 text-slate-300">Top 75 Finalists</td>
                </tr>
                <tr className="hover:bg-purple-950/20 transition-colors">
                  <th scope="row" className="px-5 py-4 font-bold text-white">Innovation Category Partner</th>
                  <td className="px-5 py-4 font-mono text-purple-300 font-bold">₹5,000</td>
                  <td className="px-5 py-4 text-slate-300">Category Inaugural Briefing</td>
                  <td className="px-5 py-4 text-slate-300">Category Bounty Evaluator</td>
                  <td className="px-5 py-4 text-slate-300">Category-Aligned Finalists</td>
                </tr>
                <tr className="hover:bg-purple-950/20 transition-colors">
                  <th scope="row" className="px-5 py-4 font-bold text-white">In-Kind / Swag / F&amp;B Partner</th>
                  <td className="px-5 py-4 font-mono text-purple-300 font-bold">Meals / Swag</td>
                  <td className="px-5 py-4 text-slate-300">Product Sampling / Welcome</td>
                  <td className="px-5 py-4 text-slate-300">—</td>
                  <td className="px-5 py-4 text-slate-300">Digital Reach &amp; Swag Insertion</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Partnership Inquiry Form */}
          <div id="inquiry-form" className="max-w-3xl mx-auto scroll-mt-[calc(6rem+env(safe-area-inset-top,0px))]">
          <ScrollReveal direction="up" distance={16} scale={1}>
          <div className="cyber-beam-border rounded-3xl bg-slate-900/95 border border-purple-500/30 p-8 sm:p-10 shadow-2xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-purple-950/60 text-purple-400">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Direct Corporate Partnership Inquiry</h2>
                <p className="text-xs text-slate-400">
                  Reach out directly to the KAIROS 2027 sponsorship team
                </p>
              </div>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center my-6">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-white mb-2">
                  {emailDelivered
                    ? 'Proposal Emailed to sistawscc@gmail.com!'
                    : 'Partnership Inquiry Registered!'}
                </h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto mb-5">
                  {emailDelivered
                    ? 'Thank you for your interest in supporting KAIROS 2027. Your proposal has been saved and emailed directly to sistawscc@gmail.com — our sponsorship team will reply within 12 business hours.'
                    : 'Your proposal has been recorded on our portal. Please click below to also open a pre-filled email directly to sistawscc@gmail.com in your mail client.'}
                </p>
                <div className="mb-5">
                  <a
                    href={buildSponsorMailtoHref()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition shadow-lg shadow-purple-900/30"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{emailDelivered ? 'Open Email Copy to sistawscc@gmail.com' : 'Send Email to sistawscc@gmail.com'}</span>
                  </a>
                </div>
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400 inline-block text-left">
                  <div><strong>Direct Desk:</strong> KAIROS Corporate Partnerships Desk</div>
                  <div><strong>Email:</strong> <a href="mailto:sistawscc@gmail.com" className="text-purple-300 hover:underline">sistawscc@gmail.com</a></div>
                  <div><strong>Mobile:</strong> +91 6381801640</div>
                  {submittedId && <div><strong>Reference ID:</strong> {submittedId}</div>}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 mt-6">
                {errorMsg && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="sponsor-company" className="block text-xs font-mono  text-slate-300 mb-2">
                      Company / Organization Name *
                    </label>
                    <input
                      id="sponsor-company"
                      type="text"
                      required
                      autoComplete="organization"
                      value={formData.companyName}
                      onChange={e => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="e.g. Acme Cloud Corp"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 text-sm text-white placeholder-slate-400 outline-none transition"
                    />
                  </div>

                  <div>
                    <label htmlFor="sponsor-contact" className="block text-xs font-mono  text-slate-300 mb-2">
                      Contact Person Name *
                    </label>
                    <input
                      id="sponsor-contact"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.contactPerson}
                      onChange={e => setFormData({ ...formData, contactPerson: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 text-sm text-white placeholder-slate-400 outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="sponsor-email" className="block text-xs font-mono  text-slate-300 mb-2">
                      Corporate Email Address *
                    </label>
                    <input
                      id="sponsor-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.contactEmail}
                      onChange={e => setFormData({ ...formData, contactEmail: e.target.value })}
                      placeholder="s.jenkins@acme.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 text-sm text-white placeholder-slate-400 outline-none transition"
                    />
                  </div>

                  <div>
                    <label htmlFor="sponsor-phone" className="block text-xs font-mono  text-slate-300 mb-2">
                      Contact Phone / WhatsApp
                    </label>
                    <input
                      id="sponsor-phone"
                      type="tel"
                      autoComplete="tel"
                      value={formData.contactPhone}
                      onChange={e => setFormData({ ...formData, contactPhone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 text-sm text-white placeholder-slate-400 outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="sponsor-tier" className="block text-xs font-mono  text-slate-300 mb-2">
                    Interested Partnership Tier *
                  </label>
                  <select
                    id="sponsor-tier"
                    aria-label="Interested Partnership Tier"
                    value={formData.interestedTier}
                    onChange={e => setFormData({ ...formData, interestedTier: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 text-sm text-white outline-none transition"
                  >
                    <option value="Title Presenting Partner (₹50,000)">Title Presenting Partner (₹50,000)</option>
                    <option value="Co-Powered By Partner (₹25,000)">Co-Powered By Partner (₹25,000)</option>
                    <option value="Associate / Gold Partner (₹10,000)">Associate / Gold Partner (₹10,000)</option>
                    <option value="Innovation Category Partner (₹5,000)">Innovation Category Partner (₹5,000)</option>
                    <option value="In-Kind F&B / Refreshments / Swag">In-Kind F&amp;B / Refreshments / Swag</option>
                    <option value="Custom Partnership">Custom Partnership</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="sponsor-requirements" className="block text-xs font-mono  text-slate-300 mb-2">
                    Custom Requirements, Goals or Questions
                  </label>
                  <textarea
                    id="sponsor-requirements"
                    rows={3}
                    value={formData.customRequirements}
                    onChange={e => setFormData({ ...formData, customRequirements: e.target.value })}
                    placeholder="Tell us about specific recruitment profiles, API workshops, or product showcases you wish to host..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 text-sm text-white placeholder-slate-400 outline-none transition"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 via-purple-700 to-purple-900 text-white font-bold text-sm hover:brightness-110 transition shadow-lg shadow-purple-900/40 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Corporate Partnership Proposal
                    </>
                  )}
                </button>

                <div className="text-center">
                  <p className="text-[11px] text-slate-400">
                    By submitting, you agree to receive communications regarding KAIROS 2027 from AWS Student Builder Group SIST.
                  </p>
                </div>
              </form>
            )}
          </div>
          </ScrollReveal>
          </div>

          {/* Mandatory AWS SBGL Disclaimer Callout */}
          <div className="mt-16 p-6 rounded-2xl bg-slate-950/60 border border-slate-800/80 text-center max-w-4xl mx-auto">
            <p className="text-xs text-slate-400 leading-relaxed">
              {EVENT_CONFIG.disclaimer.aws} {EVENT_CONFIG.disclaimer.proposals}
            </p>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
