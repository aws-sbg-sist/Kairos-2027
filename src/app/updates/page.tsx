import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Bell, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { getSiteUrl } from '@/lib/site';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Updates & Milestones | KAIROS Jan 2027 Chennai Hackathon',
  description:
    'Official milestones, free registration status, Dec 31 problem drops & Jan 22–24, 2027 schedule updates for KAIROS 2027 in Chennai, Tamil Nadu.',
  keywords: [
    'KAIROS 2027 updates',
    'upcoming hackathon announcements 2027',
    'January 2027 hackathon deadlines Chennai',
    'Tamil Nadu hackathon dates 2027',
  ],
  alternates: { canonical: `${siteUrl}/updates` },
  openGraph: {
    title: 'Official Updates & Milestones | KAIROS 2027 Chennai 48-Hour Hackathon',
    description:
      'Latest schedule updates, individual interest registration status, problem drops, and Top 75 finalist selection dates for KAIROS 2027.',
    url: `${siteUrl}/updates`,
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'KAIROS 2027 Updates & Milestones',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Updates & Milestones | KAIROS 2027 Hackathon Chennai',
    description: 'Official milestone releases for KAIROS 2027 in Chennai, Tamil Nadu.',
    images: ['/assets/og-image.png'],
  },
};

const MILESTONE_UPDATES = [
  {
    dateIso: '2026-12-05',
    dateLabel: 'December 5, 2026',
    status: 'LIVE NOW',
    title: 'Individual Interest Registration Open',
    summary:
      'Individual interest registration is open free for engineering and technology students across India at kairos2027.in/register. Complete your profile, AWS SBG SIST Meetup RSVP, and AWS Builder ID setup to join the official WhatsApp announcement group.',
    ctaHref: '/register',
    ctaLabel: 'Complete Interest Registration',
  },
  {
    dateIso: '2026-12-31',
    dateLabel: 'December 31, 2026',
    status: 'UPCOMING',
    title: 'Special Open Innovation Problem Statements Drop',
    summary:
      'Additional problem statements carrying special evaluation weight will be published inside Track 05 (Open Innovation) ahead of the Online Round screening cutoff.',
    ctaHref: '/tracks/open-enterprise',
    ctaLabel: 'View Track 05: Open Innovation',
  },
  {
    dateIso: '2027-01-04',
    dateLabel: 'January 4, 2027 · 06:00 PM IST',
    status: 'DEADLINE',
    title: 'Online Round Qualification Cutoff (3–5 Member Teams)',
    summary:
      'Online Round architectural blueprints, abstracts, and working GitHub POC prototypes close for review to shortlist the Top 75 national finalist squads.',
    ctaHref: '/tracks',
    ctaLabel: 'Inspect All 15 Challenges',
  },
  {
    dateIso: '2027-01-10',
    dateLabel: 'January 8–10, 2027',
    status: 'SELECTION',
    title: 'Top 75 Finalist Teams Announced for Chennai Finale',
    summary:
      'Shortlisted 75 engineering teams (225–375 student builders) receive official invitation passes and Chennai OMR transit instructions for Sathyabama Indoor Stadium.',
    ctaHref: '/venue',
    ctaLabel: 'Read Venue & Transit Guide',
  },
  {
    dateIso: '2027-01-22',
    dateLabel: 'January 22–24, 2027',
    status: 'GRAND FINALE',
    title: 'Offline 48-Hour Hackathon at Sathyabama Indoor Stadium, Chennai',
    summary:
      'Top 75 finalist teams build non-stop for 48 hours on AWS Cloud with 3 evaluation checkpoints, catered meals, and national trophy honors.',
    ctaHref: '/schedule',
    ctaLabel: 'View Full 48-Hour Timetable',
  },
];

export default function UpdatesPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Updates & Milestones', item: `${siteUrl}/updates` },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'KAIROS 2027 Hackathon Official Milestones & Releases',
    numberOfItems: MILESTONE_UPDATES.length,
    itemListElement: MILESTONE_UPDATES.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Article',
        headline: item.title,
        datePublished: item.dateIso,
        dateModified: '2026-12-05',
        description: item.summary,
        url: `${siteUrl}${item.ctaHref}`,
        author: {
          '@type': 'Organization',
          name: 'AWS Student Builder Group — SIST Chapter',
        },
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-aws-snow relative overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <Navbar />

      <main id="main-content" className="flex-grow pt-28 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto space-y-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-purple-300 transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-purple-300 font-mono">Updates &amp; Milestones</span>
          </nav>

          <ScrollReveal direction="up" distance={16} immediate={true}>
            <header className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 font-semibold backdrop-blur-sm">
                  <Bell className="w-3.5 h-3.5 animate-pulse" />
                  OFFICIAL UPDATES
                </span>
                <time dateTime="2026-12-05" className="text-slate-400">Updated December 5, 2026</time>
              </div>
              <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
                <KineticText
                  as="span"
                  immediate={true}
                  text="Official Updates & Roadmap"
                  highlightWords={['Roadmap']}
                />
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed speakable-answer">
                Track every official milestone for KAIROS 2027, an upcoming 48-hour hackathon in Chennai, Tamil Nadu running January 22–24, 2027 for the Top 75 student teams.
              </p>
            </header>
          </ScrollReveal>

          {/* Vertical Neon Timeline */}
          <div className="relative pl-6 sm:pl-9 space-y-6">
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-gradient-to-b from-emerald-400 via-cyber-magenta to-sky-400 opacity-50 rounded-full"
            />

            {MILESTONE_UPDATES.map((item, idx) => {
              const isLive = item.status === 'LIVE NOW';
              return (
                <ScrollReveal key={item.title} direction="up" distance={20} delay={idx * 0.06}>
                  <div className="relative">
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[22px] sm:-left-[30px] top-7 w-3.5 h-3.5 rounded-full border-2 ${
                        isLive
                          ? 'bg-emerald-400 border-white shadow-[0_0_14px_#34d399] animate-beacon'
                          : 'bg-[#09090d] border-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.6)]'
                      }`}
                    />

                    <SpotlightCard
                      enableTilt={true}
                      beamBorder={isLive}
                      maxTilt={2.5}
                      spotlightColor={isLive ? 'rgba(16, 185, 129, 0.16)' : 'rgba(238, 5, 242, 0.14)'}
                      borderColor={isLive ? 'rgba(52, 211, 153, 0.5)' : 'rgba(238, 5, 242, 0.4)'}
                      className="rounded-3xl border border-slate-800 bg-[#0d0d13]/90 backdrop-blur-md p-6 sm:p-8"
                    >
                      <article className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                          <span className="inline-flex items-center gap-1.5 text-purple-300 font-bold">
                            <Calendar className="w-3.5 h-3.5" />
                            <time dateTime={item.dateIso}>{item.dateLabel}</time>
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full border font-semibold inline-flex items-center gap-1.5 ${
                              isLive
                                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                                : 'bg-white/[0.04] border-white/15 text-slate-300'
                            }`}
                          >
                            {isLive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />}
                            {item.status}
                          </span>
                        </div>

                        <h2 className="text-xl sm:text-2xl font-display font-bold text-white">{item.title}</h2>
                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{item.summary}</p>

                        <div className="pt-2">
                          <Link
                            href={item.ctaHref}
                            className="min-h-[44px] inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-semibold text-purple-300 hover:text-white transition-colors group link-underline-sweep"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                            <span>{item.ctaLabel}</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </div>
                      </article>
                    </SpotlightCard>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal direction="up" distance={16}>
            <section className="cyber-beam-border rounded-2xl border border-purple-500/30 bg-purple-950/35 backdrop-blur-md p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-200">
                  Register interest now so Online Round submission windows and team formation links are sent directly to registered participants.
                </p>
              </div>
              <Link
                href="/register"
                data-cursor-label="REGISTER"
                className="min-h-[44px] px-5 py-2.5 rounded-xl btn-primary-themed text-xs font-bold text-white shrink-0 inline-flex items-center justify-center gap-1.5 shine-hover"
              >
                <span>Register Free</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </section>
          </ScrollReveal>
        </div>
      </main>

      <Footer />
    </div>
  );
}
