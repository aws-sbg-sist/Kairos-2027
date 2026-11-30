'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  GitCommit,
  Users,
  Lock,
  Scale,
  AlertTriangle,
  HeartHandshake,
  FileCode,
  Clock,
  CheckCircle2,
  FileText,
  Building,
  Download,
  ArrowRight
} from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { EVENT_CONFIG, FAQS } from '@/lib/config';
import { EVALUATION_CRITERIA } from '@/lib/problem-statements';

export default function RulesPage() {
  const rulesFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': FAQS.map((faq) => ({
      '@type': 'Question',
      'name': faq.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.a,
      },
    })),
  };

  const rulesBreadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://www.kairos2027.in',
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Rules & Governance',
        'item': 'https://www.kairos2027.in/rules',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-aws-canvas text-slate-100 flex flex-col justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(rulesFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(rulesBreadcrumbSchema) }}
      />
      <Navbar />
      <div className="pt-28 pb-24 flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6 text-xs text-slate-400">
            <Link href="/" className="hover:text-slate-200">Home</Link>
            <span>/</span>
            <span className="text-purple-400 font-mono">Rules & Governance</span>
          </div>

          {/* Header */}
          <div className="max-w-4xl mb-16">
            <div role="status" className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-400 text-xs font-mono font-medium mb-5 shadow-md">
              <div className="relative w-4 h-4 rounded overflow-hidden">
                <Image
                  src="/assets/rules.png"
                  alt="Governance Rules"
                  fill
                  className="object-contain"
                />
              </div>
              <span>Official Governance & Participant Charter</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-6">
              Hackathon Rules, Code Integrity & <br />
              <span className="gradient-text-kairos bg-clip-text text-transparent">
                100% Student IP Ownership
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              KAIROS 2027 operates on uncompromising standards of technical merit, hacker safety, and absolute student ownership. Review our full governance framework below.
            </p>
          </div>

          {/* 100% IP Ownership Highlight Callout */}
          <div className="mb-16 p-8 rounded-3xl bg-gradient-to-r from-purple-950/40 via-slate-900 to-purple-950/30 border-2 border-purple-500/40 shadow-2xl backdrop-blur-md">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-5">
                <div className="p-3 rounded-2xl bg-purple-950/80 text-purple-400 border border-purple-500/40 shrink-0 relative w-16 h-16 flex items-center justify-center">
                  <Image
                    src="/assets/rules.png"
                    alt="Student IP Protection Charter"
                    fill
                    className="object-contain p-2"
                  />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-purple-950/80 text-purple-400 ">
                    Universal IP Guarantee
                  </span>
                  <h3 className="text-2xl font-black text-white mt-2 mb-2">
                    You Own 100% of Your Code, Blueprints & Inventions
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                    {EVENT_CONFIG.disclaimer.ip} Neither AWS Student Builder Group SIST, Sathyabama Institute of Science and Technology, nor any corporate sponsor holds any equity claim, licensing stake, or intellectual property rights over code developed during the hackathon.
                  </p>
                </div>
              </div>
              <div className="shrink-0 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-center font-mono">
                <div className="text-3xl font-black text-emerald-400">0%</div>
                <div className="text-xs text-slate-400">Equity Claimed</div>
              </div>
            </div>
          </div>

          {/* Comprehensive Rules Sections */}
          <div className="space-y-12 mb-20">

            {/* Rule 1: Fresh Code & Commit Telemetry */}
            <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-sky-500/15 text-sky-400">
                  <GitCommit className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">1. Fresh Code Standard & Real-Time Commit Telemetry</h2>
                  <p className="text-xs text-slate-400">Enforcing original engineering inside the 48-hour clock</p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <p>
                  <strong>Hacking Window:</strong> The official 48-hour sprint commences at <strong>12:15 PM IST on Friday, January 22, 2027</strong> and terminates strictly at <strong>12:15 PM IST on Sunday, January 24, 2027 (Hard Code Freeze — 48.0 Hours)</strong>.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                  <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 text-xs space-y-2">
                    <div className="font-bold text-emerald-400 font-mono flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Permitted & Encouraged
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-slate-300">
                      <li>Public open-source libraries, frameworks (React, Next.js, PyTorch)</li>
                      <li>Official AWS SDKs and foundation models via Amazon Bedrock</li>
                      <li>Pre-trained open weights (Llama 3, Mistral, Whisper)</li>
                      <li>Public boilerplate generators initialized after the starting bell</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30 text-xs space-y-2">
                    <div className="font-bold text-rose-400 font-mono flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" /> Strictly Prohibited & Disqualifying
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-slate-300">
                      <li>Pre-written proprietary business logic authored before the event</li>
                      <li>Finished applications with cosmetic frontend changes</li>
                      <li>Commits pushed after the 12:15 PM IST Sunday hard freeze</li>
                      <li>Plagiarized codebases or clone wrappers with zero novel logic</li>
                    </ul>
                  </div>
                </div>
                <p className="text-xs text-slate-400 font-mono">
                  * Note: All finalist repositories are registered with the Kairos Webhook Telemetry Engine. Diffs, commit frequency, and author signatures are monitored by our technical audit committee.
                </p>
              </div>
            </div>

            {/* Rule 2: Eligibility & Dual Registration */}
            <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-purple-950/60 text-purple-400">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">2. Team Formation & Dual Registration</h2>
                  <p className="text-xs text-slate-400">Merit-based admission with mandatory AWS SBGL community compliance</p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                    <div className="text-xs text-slate-400 font-mono">Roster Size</div>
                    <div className="text-lg font-bold text-white">3 to 6 Builders</div>
                    <div className="text-[11px] text-slate-400 mt-1">Cross-institutional teams permitted</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                    <div className="text-xs text-slate-400 font-mono">Tournament Format</div>
                    <div className="text-lg font-bold text-sky-400">2-Phase Sprint</div>
                    <div className="text-[11px] text-slate-400 mt-1">Online Round → Offline 48hr Hackathon</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                    <div className="text-xs text-slate-400 font-mono">AWS Verification</div>
                    <div className="text-lg font-bold text-purple-400">Meetup RSVP</div>
                    <div className="text-[11px] text-slate-400 mt-1">SIST chapter verification mandatory</div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-purple-950/25 border border-purple-500/30 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="space-y-0.5">
                    <span className="font-bold text-white block">Official Pitch Template &amp; Event Brochure</span>
                    <span className="text-slate-300">Download the official pitch template or the official tournament brochure.</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={EVENT_CONFIG.downloads.pitchTemplatePptx}
                      download="KAIROS_2027_Pitch_Template.pptx"
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white text-white hover:text-slate-950 font-mono font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Pitch Deck (.pptx)</span>
                    </a>
                    <a
                      href={EVENT_CONFIG.downloads.brochurePdf}
                      download="KAIROS_2027_Official_Brochure.pdf"
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white text-white hover:text-slate-950 font-mono font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Brochure / OD (PDF)</span>
                    </a>
                  </div>
                </div>

                <p>
                  <strong>College Identification:</strong> Every team member must present a valid physical college ID card issued by their accredited institution during red-carpet check-in on Friday, January 22, 2027.
                </p>
                <p>
                  <strong>Dual Registration Protocol:</strong> Every team leader and member must RSVP on the official <Link href="https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/" target="_blank" className="text-purple-400 underline font-semibold">AWS Student Builder Group SIST Meetup</Link> page. This ensures compliance with global AWS Student Builder Group community tracking standards.
                </p>
              </div>
            </div>

            {/* Rule 3: Overnight Protocol, Rest & Medical Support */}
            <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-purple-500/15 text-purple-400">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">3. Campus Overnight Protocol &amp; Participant Welfare</h2>
                  <p className="text-xs text-slate-400">Safety standards, rest spaces, and health support during the 48-hour event</p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-2">
                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs space-y-2">
                    <span className="font-mono text-purple-300 font-bold block text-sm">Overnight Safety Protocol</span>
                    <p className="text-slate-300 leading-relaxed">
                      To safeguard all participants and equipment, campus perimeter access is actively monitored and secured overnight in coordination with institutional security. Builders are requested to remain within designated competition arena areas during night hours for safety and rule consistency.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs space-y-2">
                    <span className="font-mono text-sky-300 font-bold block text-sm">Rest &amp; Relaxation Space</span>
                    <p className="text-slate-300 leading-relaxed">
                      Resting facilities are arranged conveniently beside the main competition arena so builders can step away and recharge between coding sprints. Please note that these are open shared rest spaces adjacent to the bays rather than dedicated private accommodations; participants are welcome to bring travel pillows or light blankets for extra comfort.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs space-y-2">
                    <span className="font-mono text-emerald-300 font-bold block text-sm">First Aid &amp; Health Support</span>
                    <p className="text-slate-300 leading-relaxed">
                      Standard first aid kits and basic care supplies are maintained on site with organizing coordinators for routine health needs. For any situation requiring advanced attention, our team is on standby to assist with transit coordination to nearby medical facilities (standing on-site hospital facilities are not guaranteed).
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  Organizing volunteers and campus safety marshals are stationed throughout the venue to assist with participant queries and comfort at any point during the event.
                </p>
              </div>
            </div>

            {/* Rule 4: Judging Ethics & Recusal */}
            <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400">
                  <Scale className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">4. Objective Evaluation & Mathematical Z-Score Normalization</h2>
                  <p className="text-xs text-slate-400">Eliminating judge bias, favoritism, and subjective variances</p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <p>
                  <strong>Multi-Checkpoint Evaluation:</strong> Table-side evaluations are conducted across 3 gates on campus:
                </p>
                <ul className="list-disc list-inside space-y-1 text-slate-300 text-xs">
                  <li>Checkpoint 1: Architecture &amp; Cloud Feasibility Gate (Friday 04:00 PM – 06:30 PM IST)</li>
                  <li>Checkpoint 2: Code Velocity &amp; API Integration Gate (Saturday 02:00 PM – 05:30 PM IST)</li>
                  <li>Checkpoint 3: Grand Finale Live Demos &amp; Defense (Sunday 01:15 PM – 03:30 PM IST)</li>
                </ul>

                <div className="pt-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono font-bold text-purple-300">
                      Official Evaluation Matrix (200 Points Total)
                    </span>
                    <span className="text-[11px] font-mono text-purple-400 bg-purple-950/60 border border-purple-500/30 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                      <Lock className="w-3 h-3 text-purple-400" />
                      <span>100 Published Pts + 100 Hidden Integrity Pts</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {EVALUATION_CRITERIA.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-3 rounded-xl bg-slate-950/80 border border-slate-800 px-4 py-2.5 text-xs"
                      >
                        <span className="text-slate-200">{item.label}</span>
                        <strong className="text-purple-300 font-mono">{item.points} pts</strong>
                      </div>
                    ))}
                    <div className="flex items-center justify-between gap-3 rounded-xl bg-purple-950/40 border border-purple-500/40 px-4 py-2.5 text-xs sm:col-span-2 lg:col-span-3">
                      <div className="flex items-center gap-2">
                        <Lock className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                        <span className="text-purple-200 font-semibold">Confidential Fairness &amp; Anti-Collision System (Unrevealed Criteria)</span>
                      </div>
                      <strong className="text-purple-300 font-mono">100 pts</strong>
                    </div>
                  </div>

                  <div className="overflow-x-auto mt-4">
                    <table className="w-full text-left border-collapse border border-slate-800 rounded-xl overflow-hidden text-xs">
                      <caption className="sr-only">KAIROS 2027 Evaluation Rubric Breakdown (200 Points Total)</caption>
                      <thead>
                        <tr className="bg-slate-950 border-b border-slate-800 text-[11px] font-mono text-purple-300 uppercase tracking-wider">
                          <th scope="col" className="px-3.5 py-2.5">Evaluation Pillar</th>
                          <th scope="col" className="px-3.5 py-2.5 text-right">Max Marks</th>
                          <th scope="col" className="px-3.5 py-2.5 text-right">Scoring Weight</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/80">
                        {EVALUATION_CRITERIA.map((item) => (
                          <tr key={item.label} className="hover:bg-purple-950/20 transition-colors">
                            <td className="px-3.5 py-2 text-slate-200">{item.label}</td>
                            <td className="px-3.5 py-2 text-right font-mono text-purple-300 font-semibold">{item.points} pts</td>
                            <td className="px-3.5 py-2 text-right font-mono text-slate-400">{(item.points / 2).toFixed(1)}%</td>
                          </tr>
                        ))}
                        <tr className="bg-slate-950/60 font-semibold text-slate-300 border-t border-slate-800">
                          <td className="px-3.5 py-2 text-slate-300">Subtotal (Published Demonstration Rubric)</td>
                          <td className="px-3.5 py-2 text-right font-mono text-purple-300 font-semibold">100 pts</td>
                          <td className="px-3.5 py-2 text-right font-mono text-slate-400">50.0%</td>
                        </tr>
                        <tr className="bg-purple-950/25 text-purple-200 hover:bg-purple-950/35 transition-colors">
                          <td className="px-3.5 py-2 flex items-center gap-2">
                            <Lock className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                            <span>Confidential Fairness &amp; Anti-Collision Telemetry (Hidden Parameters)</span>
                          </td>
                          <td className="px-3.5 py-2 text-right font-mono text-purple-300 font-semibold">100 pts</td>
                          <td className="px-3.5 py-2 text-right font-mono text-purple-400 font-semibold">50.0%</td>
                        </tr>
                        <tr className="bg-purple-950/40 font-bold text-white border-t border-purple-500/50">
                          <td className="px-3.5 py-2">Total Maximum Composite Score (Z-Score Calibrated)</td>
                          <td className="px-3.5 py-2 text-right font-mono text-purple-200">200 pts</td>
                          <td className="px-3.5 py-2 text-right font-mono text-purple-200">100%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Hidden Points System & Anti-Collision Safeguard Box */}
                  <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-purple-950/50 via-purple-900/20 to-slate-950/80 border border-purple-500/35 text-xs text-slate-200 space-y-2 backdrop-blur-md shadow-lg shadow-purple-950/25">
                    <div className="flex items-center gap-2 font-mono font-bold text-purple-300 uppercase tracking-wider text-xs sm:text-sm">
                      <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0" />
                      <span>200-Point Composite Evaluation &amp; Confidential Fairness Safeguard</span>
                    </div>
                    <p className="leading-relaxed text-slate-300">
                      The official hackathon evaluation operates on a <strong className="text-white">total of 200 points</strong>: 100 points derived from the published evaluation pillars above, and an additional <strong className="text-purple-300">100 points under a confidential hidden points system</strong>.
                    </p>
                    <p className="leading-relaxed text-slate-300">
                      To maintain absolute fairness, prevent collusion (collision), and prevent teams from gaming the evaluation rubric, the exact criteria of the hidden scoring system will remain confidential. It measures autonomous commit cadence, code originality, live problem-solving authenticity, architectural rigor, and table-side defense consistency.
                    </p>
                    <p className="leading-relaxed text-slate-300">
                      All 200 composite points are mathematically calibrated and normalized using <strong className="text-white">Gaussian Z-Scores</strong> (<span className="font-mono text-purple-200">Z = (X - μ) / σ</span>) across all jury panels to eradicate judge variance, leniency bias, and subjective variances.
                    </p>
                  </div>
                </div>
                <p>
                  <strong>Gaussian Z-Score Normalization (200 Points Total):</strong> Scores across all 25+ industry evaluators and hidden integrity metrics are compiled into a 200-point composite score and normalized using standard Gaussian Z-scores (<span className="font-mono text-white">Z = (X - μ) / σ</span>) to eliminate deviations between lenient and strict judges.
                </p>
                <p>
                  <strong>Conflict of Interest Recusal:</strong> Any judge who shares an institutional affiliation, mentor relationship, or personal connection with a team is required to declare a recusal, whereupon an independent evaluator evaluates that team.
                </p>
              </div>
            </div>

            {/* Rule 5: Code of Conduct & Anti-Harassment */}
            <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-rose-500/15 text-rose-400">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">5. Code of Conduct &amp; Community Standards</h2>
                  <p className="text-xs text-slate-400">Mutual respect, safety, and healthy collaboration for every builder</p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <p>
                  KAIROS 2027 is a collaborative space dedicated to safe, inclusive, and high-energy building. We expect all participants, mentors, and partners to treat one another with dignity and professional courtesy.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-3">
                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs space-y-1">
                    <span className="font-mono text-purple-300 font-bold block">Respect &amp; Inclusion</span>
                    <p className="text-slate-300 leading-normal">
                      Welcome builders of all backgrounds, skill levels, and perspectives with open collaboration.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs space-y-1">
                    <span className="font-mono text-purple-300 font-bold block">Healthy Competition</span>
                    <p className="text-slate-300 leading-normal">
                      Compete with integrity, support neighboring bays, and keep discourse constructive.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs space-y-1">
                    <span className="font-mono text-rose-300 font-bold block">Zero Tolerance</span>
                    <p className="text-slate-300 leading-normal">
                      Harassment, intimidation, or disruptive behavior results in immediate team disqualification.
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  Need help or need to report an incident? Reach out to any event volunteer or organizing cadre member at the Help Desk anytime during the 48 hours.
                </p>
              </div>
            </div>

            {/* Complete Frequently Asked Questions Reference */}
            <div id="faq" className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-white">6. Complete Participant FAQ</h2>
                <p className="text-xs text-slate-400 mt-1">Full answers on team composition, qualifier deliverables, venue welfare, and registration</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FAQS.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                    <h3 className="text-sm font-bold text-white">{item.q}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Committee Contact Note */}
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center max-w-3xl mx-auto">
            <p className="text-xs text-slate-400 leading-relaxed mb-2">
              Have questions regarding rule interpretations or accommodations? Contact the Organizing Committee at <a href="mailto:sistawscc@gmail.com" className="text-purple-400 underline">sistawscc@gmail.com</a> or phone +91 6381801640.
            </p>
            <div className="text-[11px] text-slate-400">
              {EVENT_CONFIG.disclaimer.aws}
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
}
