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
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { EVENT_CONFIG, FAQS } from '@/lib/config';
import { EVALUATION_CRITERIA } from '@/lib/problem-statements';

export default function RulesPage() {
  return (
    <div className="min-h-screen bg-transparent text-slate-100 flex flex-col justify-between relative overflow-x-hidden">
      <Navbar />
      <main id="main-content" className="pt-28 pb-24 flex-1 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6 text-xs text-slate-400">
            <Link href="/" className="hover:text-slate-200">Home</Link>
            <span>/</span>
            <span className="text-purple-400 font-mono">Rules & Governance</span>
            <span aria-hidden="true">·</span>
            <time dateTime="2026-12-19" className="text-slate-400 font-mono">Updated Dec 19, 2026</time>
          </div>

          {/* Header */}
          <div className="max-w-4xl mb-16">
            <div role="status" className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-400 text-xs font-mono font-medium mb-5 shadow-md">
              <div className="relative w-4 h-4 rounded overflow-hidden">
                <Image
                  src="/assets/rules.png"
                  alt=""
                  fill
                  sizes="16px"
                  className="object-contain"
                />
              </div>
              <span>Official Governance & Participant Charter</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-6">
              <KineticText as="span" immediate={true} text="Hackathon Rules, Code Integrity &" className="block" />
              <span className="gradient-text-kairos text-glow-kairos bg-clip-text text-transparent">
                100% Student IP Ownership
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              KAIROS 2027 runs on clear technical standards, participant safety, and student code ownership. Review the official rules below.
            </p>
          </div>

          {/* 100% IP Ownership Highlight Callout */}
          <ScrollReveal direction="up" distance={18} immediate={true}>
          <SpotlightCard
            enableTilt={true}
            beamBorder={true}
            maxTilt={2.5}
            spotlightColor="rgba(238, 5, 242, 0.2)"
            borderColor="rgba(238, 5, 242, 0.5)"
            className="mb-16 p-8 rounded-3xl bg-gradient-to-r from-purple-950/65 via-slate-900/95 to-purple-950/55 border border-purple-500/40 shadow-2xl"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-5">
                <div className="p-3 rounded-2xl bg-purple-950/80 text-purple-400 border border-purple-500/40 shrink-0 relative w-16 h-16 flex items-center justify-center">
                  <Image
                    src="/assets/rules.png"
                    alt="Student IP Protection Charter"
                    fill
                    sizes="64px"
                    className="object-contain p-2"
                  />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-purple-950/80 text-purple-400 ">
                    Universal IP Guarantee
                  </span>
                  <h2 className="text-2xl font-black text-white mt-2 mb-2">
                    You Own 100% of Your Code, Blueprints & Inventions
                  </h2>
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
          </SpotlightCard>
          </ScrollReveal>

          {/* Comprehensive Rules Sections */}
          <div className="space-y-12 mb-20">

            {/* Rule 1: Fresh Code & Commit Telemetry */}
            <ScrollReveal direction="up" distance={20}>
            <div className="p-8 rounded-3xl bg-slate-900/92 border border-slate-800 shadow-xl cyber-edge-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-sky-500/15 text-sky-400">
                  <GitCommit className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">1. Fresh Code &amp; Git Commit Tracking</h2>
                  <p className="text-xs text-slate-400">All competition code must be written during the 48-hour sprint</p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <p>
                  <strong>Hacking Window:</strong> The official 48-hour sprint begins at <strong>12:15 PM IST on Friday, January 22, 2027</strong> and ends at <strong>12:15 PM IST on Sunday, January 24, 2027 (48-hour hard code freeze)</strong>.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                  <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 text-xs space-y-2">
                    <div className="font-bold text-emerald-400 font-mono flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Permitted & Encouraged
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-slate-300">
                      <li>Public open-source libraries, frameworks (React, Next.js, PyTorch)</li>
                      <li>Official AWS SDKs and foundation models via Amazon Bedrock</li>
                      <li>Official sponsor SDKs and APIs including ElevenLabs (ElevenAPI &amp; ElevenAgents)</li>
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
                  * Note: All finalist repositories are connected to KAIROS GitHub commit tracking. Commit diffs, frequency, and author signatures are checked by the judging committee.
                </p>
              </div>
            </div>
            </ScrollReveal>

            {/* Rule 2: Eligibility & Community Verification */}
            <ScrollReveal direction="up" distance={20}>
            <div className="p-8 rounded-3xl bg-slate-900/92 border border-slate-800 shadow-xl cyber-edge-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-purple-950/60 text-purple-400">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">2. Team Formation &amp; Community Verification</h2>
                  <p className="text-xs text-slate-400">Merit-based selection · AWS integration encouraged, not mandatory</p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-4">
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                    <div className="text-xs text-slate-400 font-mono">Roster Size</div>
                    <div className="text-lg font-bold text-white">3–5 Members</div>
                    <div className="text-[11px] text-slate-400 mt-1">UG &amp; PG students across India</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                    <div className="text-xs text-slate-400 font-mono">Online Round Fee</div>
                    <div className="text-lg font-bold text-sky-400">{EVENT_CONFIG.fees.onlineRound.display}</div>
                    <div className="text-[11px] text-slate-400 mt-1">Open Innovation · Cutoff Jan 5, 11:59 PM IST</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                    <div className="text-xs text-slate-400 font-mono">Offline Finale Fee</div>
                    <div className="text-lg font-bold text-amber-300">{EVENT_CONFIG.fees.offlineRound.display}</div>
                    <div className="text-[11px] text-slate-400 mt-1">75 finalist teams · Tracks revealed in person</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                    <div className="text-xs text-slate-400 font-mono">Official Registration</div>
                    <div className="text-lg font-bold text-purple-400">KonfHub Only</div>
                    <div className="text-[11px] text-slate-400 mt-1">Official Registration Partner</div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-purple-950/25 border border-purple-500/30 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="space-y-0.5">
                    <span className="font-bold text-white block">Official Pitch Template</span>
                    <span className="text-slate-300">Download the official pitch deck template for your submission.</span>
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
                  </div>
                </div>

                <p>
                  <strong>College Identification:</strong> Every team member must present a valid physical college ID card issued by their accredited institution during red-carpet check-in on Friday, January 22, 2027.
                </p>
                <p>
                  <strong>Official Registration Protocol:</strong> Registration for KAIROS 2027 is handled exclusively through our Official Registration Partner, <a href="https://konfhub.com/kairos-2027" target="_blank" rel="noopener noreferrer" className="text-purple-400 underline font-semibold">KonfHub (konfhub.com/kairos-2027)</a>. Complete your registration directly on KonfHub to participate in the Online Round qualifier.
                </p>
              </div>
            </div>
            </ScrollReveal>

            {/* Rule 3: Overnight Protocol, Rest & Medical Support */}
            <ScrollReveal direction="up" distance={20}>
            <div className="p-8 rounded-3xl bg-slate-900/92 border border-slate-800 shadow-xl cyber-edge-card">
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
                      Standard first aid kits and basic care supplies are maintained on site with organizing coordinators for routine health needs. For any situation requiring advanced attention, our team is on standby to assist with emergency coordination to nearby medical facilities (standing on-site hospital facilities are not guaranteed).
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  Organizing volunteers and campus safety marshals are stationed throughout the venue to assist with participant queries and comfort at any point during the event.
                </p>
              </div>
            </div>
            </ScrollReveal>

            {/* Rule 4: Judging Ethics & Recusal */}
            <ScrollReveal direction="up" distance={20}>
            <div id="evaluation" className="p-8 rounded-3xl bg-slate-900/92 border border-slate-800 shadow-xl scroll-mt-24 cyber-edge-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400">
                  <Scale className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">4. Evaluation Criteria &amp; Z-Score Normalization</h2>
                  <p className="text-xs text-slate-400">Scoring breakdown and normalization across judging panels</p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <p>
                  <strong>Multi-Checkpoint Evaluation:</strong> Table-side evaluations take place across 3 checkpoints on campus:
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

                  <div tabIndex={0} role="region" aria-label="Evaluation scoring criteria table" className="overflow-x-auto mt-2">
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
                            <span>Confidential Fairness &amp; Anti-Collusion Review (Hidden Criteria)</span>
                          </td>
                          <td className="px-3.5 py-2 text-right font-mono text-purple-300 font-semibold">100 pts</td>
                          <td className="px-3.5 py-2 text-right font-mono text-purple-400 font-semibold">50.0%</td>
                        </tr>
                        <tr className="bg-purple-950/40 font-bold text-white border-t border-purple-500/50">
                          <td className="px-3.5 py-2">Total Maximum Composite Score</td>
                          <td className="px-3.5 py-2 text-right font-mono text-purple-200">200 pts</td>
                          <td className="px-3.5 py-2 text-right font-mono text-purple-200">100%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Hidden Points System & Anti-Collusion Safeguard Box */}
                  <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-purple-950/60 via-purple-900/30 to-slate-950/90 border border-purple-500/35 text-xs text-slate-200 space-y-2 shadow-lg shadow-purple-950/25">
                    <div className="flex items-center gap-2 font-mono font-bold text-purple-300 uppercase tracking-wider text-xs sm:text-sm">
                      <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0" />
                      <span>200-Point Composite Evaluation &amp; Confidential Fairness Safeguard</span>
                    </div>
                    <p className="leading-relaxed text-slate-300">
                      The official hackathon evaluation uses a <strong className="text-white">total of 200 points</strong>: 100 points from the six published demonstration criteria above, plus <strong className="text-purple-300">100 points from a confidential anti-collusion and fairness review</strong>.
                    </p>
                    <p className="leading-relaxed text-slate-300">
                      To protect fairness, prevent collusion, and stop teams from gaming the rubric, the exact hidden criteria remain confidential. They cover commit authenticity, code originality, independent problem solving, architectural rigor, and table-side defense consistency.
                    </p>
                    <p className="leading-relaxed text-slate-300">
                      All 200 points across judging panels are normalized using <strong className="text-white">Gaussian Z-Scores</strong> (<span className="font-mono text-purple-200">Z = (X - μ) / σ</span>) to account for differences between stricter and more lenient panels.
                    </p>
                  </div>
                </div>
                <p>
                  <strong>Conflict of Interest Recusal:</strong> Any judge who shares an institutional affiliation, advising relationship, or personal connection with a team must declare a recusal so an independent judge evaluates that team.
                </p>
              </div>
            </div>
            </ScrollReveal>

            {/* Rule 5: Code of Conduct & Anti-Harassment */}
            <ScrollReveal direction="up" distance={20}>
            <div className="p-8 rounded-3xl bg-slate-900/92 border border-slate-800 shadow-xl cyber-edge-card">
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
                  KAIROS 2027 welcomes all participants, judges, and partners to build in a respectful, supportive environment. Please treat fellow builders, staff, and venue property with courtesy.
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
            </ScrollReveal>

            {/* Complete Frequently Asked Questions Reference */}
            <ScrollReveal direction="up" distance={20}>
            <div id="faq" className="p-8 rounded-3xl bg-slate-900/92 border border-slate-800 shadow-xl cyber-edge-card scroll-mt-24">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-white">6. Complete Official FAQ ({FAQS.length} Answers)</h2>
                <p className="text-xs text-slate-400 mt-1">Authoritative answers covering format, dates, fees, eligibility, prizes, sponsor, venue, facilities, AWS independence, and partnerships</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FAQS.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2 speakable-answer">
                    <h3 className="text-sm font-bold text-white">{item.q}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
            </ScrollReveal>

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
      </main>
      <Footer />
    </div>
  );
}
