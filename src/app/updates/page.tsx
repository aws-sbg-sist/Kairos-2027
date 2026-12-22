import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Bell, Calendar, CheckCircle2 } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { AUTHORITATIVE_PRIZE_DESCRIPTION, EVENT_CONFIG, KONFHUB_REGISTRATION_URL } from '@/lib/config';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Updates & Official Milestones | KAIROS 2027 National Hackathon',
  description:
    'Official published announcements and upcoming schedule milestones for KAIROS 2027, including KonfHub registration (₹400/team online, ₹400/person offline), ElevenLabs sponsorship, Jan 5 cutoff, and Jan 22–24 Chennai finale.',
  alternates: { canonical: `${siteUrl}/updates` },
  ...buildShareMetadata({
    path: '/updates',
    title: 'Updates & Milestones — KAIROS 2027 Chennai',
    description: 'Published announcements and upcoming deadlines for KAIROS 2027 at Sathyabama IST, Chennai.',
    alt: 'KAIROS 2027 Updates & Milestones',
    type: 'website',
  }),
};

interface MilestoneUpdate {
  dateIso: string;
  dateLabel: string;
  status: string;
  published: boolean; // True only for announcements already published (<= current date)
  title: string;
  summary: string;
  ctaHref: string;
  ctaLabel: string;
}

const MILESTONE_UPDATES: MilestoneUpdate[] = [
  {
    dateIso: '2026-12-22',
    dateLabel: 'December 22, 2026',
    status: 'PARTNER CONFIRMED',
    published: true,
    title: 'GeeksforGeeks Joins KAIROS 2027 as Official Platform Partner',
    summary:
      'GeeksforGeeks has teamed up with KAIROS 2027 as our Official Platform Partner and will be conducting a coding contest alongside the event.',
    ctaHref: '/sponsors#geeksforgeeks',
    ctaLabel: 'View Official Platform Partner',
  },
  {
    dateIso: '2026-12-22',
    dateLabel: 'December 22, 2026',
    status: 'PARTNER CONFIRMED',
    published: true,
    title: 'Eventopia.in Joins KAIROS 2027 as Official Media Partner',
    summary:
      'Eventopia.in (https://eventopia.in/) has teamed up with KAIROS 2027 as our Official Media Partner, connecting engineering students across India with hackathons, college fests, and tech events.',
    ctaHref: '/sponsors#eventopia',
    ctaLabel: 'View Official Media Partner',
  },
  {
    dateIso: '2026-12-20',
    dateLabel: 'December 20, 2026',
    status: 'PARTNER CONFIRMED',
    published: true,
    title: 'PROXC Joins KAIROS 2027 as Official Ecosystem Partner',
    summary:
      'PROXC (proxc.in) is partnering with KAIROS 2027 as our Official Ecosystem Partner — offering internship and job opportunities for all participants based on their performance and connecting builders directly with startups.',
    ctaHref: '/sponsors#proxc',
    ctaLabel: 'View Ecosystem Partner',
  },
  {
    dateIso: '2026-12-19',
    dateLabel: 'December 19, 2026',
    status: 'FACT UPDATE',
    published: true,
    title: 'Verified Event Facts & Stage-Specific Fee Summary Published',
    summary:
      `Official documentation now reflects the full two-stage format (Phase 1 Online Open Innovation at ₹400 per team; Phase 2 Offline Grand Finale with multiple tracks revealed in person at ₹400 per person), 75 finalist teams (225–375 expected builders), and exact IST timings. ${AUTHORITATIVE_PRIZE_DESCRIPTION}`,
    ctaHref: '/about',
    ctaLabel: 'Read National Event Guide',
  },
  {
    dateIso: '2026-12-18',
    dateLabel: 'December 18, 2026',
    status: 'PARTNER CONFIRMED',
    published: true,
    title: 'KonfHub Joins KAIROS 2027 as Official Registration Partner',
    summary:
      'All team and participant registrations for KAIROS 2027 run exclusively through KonfHub at konfhub.com/kairos-2027 (not an event sponsor). Online Round fee is ₹400 per team.',
    ctaHref: KONFHUB_REGISTRATION_URL,
    ctaLabel: 'Register on KonfHub',
  },
  {
    dateIso: '2026-12-17',
    dateLabel: 'December 17, 2026',
    status: 'SPONSOR CONFIRMED',
    published: true,
    title: 'ElevenLabs Joins KAIROS 2027 as Official Sponsor',
    summary:
      `ElevenLabs is the confirmed official sponsor of KAIROS 2027 (AI Voice & Audio Platform). ${AUTHORITATIVE_PRIZE_DESCRIPTION}`,
    ctaHref: '/sponsors#elevenlabs',
    ctaLabel: 'View Official Sponsor',
  },
  {
    dateIso: '2026-12-05',
    dateLabel: 'December 5, 2026',
    status: 'LIVE NOW',
    published: true,
    title: 'Online Round Registration Opened on KonfHub',
    summary:
      'Registration opened on December 5, 2026 for undergraduate and postgraduate engineering and technology students across India (teams of 3–5 members; Online Round: ₹400 per team).',
    ctaHref: KONFHUB_REGISTRATION_URL,
    ctaLabel: 'Register on KonfHub',
  },
  {
    dateIso: '2027-01-05',
    dateLabel: 'January 5, 2027 · 11:59 PM IST',
    status: 'UPCOMING DEADLINE',
    published: false,
    title: 'Online Round Qualification Cutoff (3–5 Member Teams)',
    summary:
      'Phase 1 Open Innovation proposals (software, hardware, or hybrid ideas) close at 11:59 PM IST on January 5, 2027 to select the 75 finalist teams.',
    ctaHref: '/tracks',
    ctaLabel: 'Review Competition Format',
  },
  {
    dateIso: '2027-01-10',
    dateLabel: 'January 8–10, 2027 (Tentative)',
    status: 'UPCOMING SELECTION',
    published: false,
    title: '75 Finalist Teams Announced for Chennai Grand Finale',
    summary:
      'Selected 75 finalist teams (225–375 expected builders) receive Offline Grand Finale instructions (₹400 per person) and check-in details for Sathyabama Indoor Stadium. Participants arrange their own transport.',
    ctaHref: '/venue',
    ctaLabel: 'View Venue Guide',
  },
  {
    dateIso: '2027-01-22',
    dateLabel: 'January 22–24, 2027',
    status: 'UPCOMING FINALE',
    published: false,
    title: 'Offline Grand Finale at Sathyabama Indoor Stadium, Chennai',
    summary:
      'Check-in opens January 22, 2027 at 9:30 AM IST. Multiple offline tracks and problem statements are revealed in person at event start. The 48-hour competition clock runs Jan 22 (12:15 PM IST) to Jan 24 (12:15 PM IST), followed by stage demos and the valedictory ceremony.',
    ctaHref: '/schedule',
    ctaLabel: 'View Full Timetable',
  },
];

function toAbsoluteUrl(href: string): string {
  return href.startsWith('http://') || href.startsWith('https://') ? href : `${siteUrl}${href}`;
}

export default function UpdatesPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Updates & Milestones', item: `${siteUrl}/updates` },
    ],
  };

  // Only emit Article schema for already-published announcements — never for future milestones.
  const publishedAnnouncements = MILESTONE_UPDATES.filter((item) => item.published);
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'KAIROS 2027 Published Official Announcements',
    numberOfItems: publishedAnnouncements.length,
    itemListElement: publishedAnnouncements.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Article',
        headline: item.title,
        datePublished: item.dateIso,
        dateModified: item.dateIso,
        description: item.summary,
        url: toAbsoluteUrl(item.ctaHref),
        author: {
          '@type': 'Organization',
          name: EVENT_CONFIG.organizer.chapter,
        },
        publisher: {
          '@id': `${siteUrl}/#organization`,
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
                <time dateTime="2026-12-19" className="text-slate-400">Updated December 19, 2026</time>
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
                Published announcements and upcoming schedule milestones for KAIROS 2027, a national student technical hackathon hosted January 22–24, 2027 at Sathyabama Indoor Stadium, Chennai (75 finalist teams, 225–375 expected builders).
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
                      className="rounded-3xl border border-slate-800 bg-[#0d0d13]/94 p-6 sm:p-8"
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
                          {item.ctaHref.startsWith('http') ? (
                            <a
                              href={item.ctaHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[44px] inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-semibold text-purple-300 hover:text-white transition-colors group link-underline-sweep"
                            >
                              <span>{item.ctaLabel}</span>
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </a>
                          ) : (
                            <Link
                              href={item.ctaHref}
                              className="min-h-[44px] inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-semibold text-purple-300 hover:text-white transition-colors group link-underline-sweep"
                            >
                              <span>{item.ctaLabel}</span>
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                          )}
                        </div>
                      </article>
                    </SpotlightCard>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal direction="up" distance={16}>
            <section className="cyber-beam-border rounded-2xl border border-purple-500/30 bg-purple-950/55 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-200">
                  Register for KAIROS 2027 exclusively on KonfHub, our Official Registration Partner.
                </p>
              </div>
              <a
                href="https://konfhub.com/kairos-2027"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label="KONFHUB"
                className="min-h-[44px] px-5 py-2.5 rounded-xl btn-primary-themed text-xs font-bold text-white shrink-0 inline-flex items-center justify-center gap-1.5 shine-hover"
              >
                <span>Register on KonfHub</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </section>
          </ScrollReveal>
        </div>
      </main>

      <Footer />
    </div>
  );
}
