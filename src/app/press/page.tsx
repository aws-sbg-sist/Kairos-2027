import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Download, ExternalLink, FileText, Mail, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import {
  AUTHORITATIVE_PRIZE_DESCRIPTION,
  ELEVENLABS_SPONSOR,
  EVENTOPIA_PARTNER,
  EVENT_CONFIG,
  GEEKSFORGEEKS_PARTNER,
  KONFHUB_PARTNER,
  PROXC_PARTNER,
} from '@/lib/config';
import { getSiteUrl } from '@/lib/site';
import { buildShareMetadata } from '@/lib/og';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Press Kit & Official Event Fact Sheet | KAIROS 2027',
  description:
    'Approved event fact sheet, boilerplate descriptions, brand assets, confirmed sponsor and registration partner details, media contact, and official announcement archive for KAIROS 2027.',
  alternates: { canonical: `${siteUrl}/press` },
  ...buildShareMetadata({
    path: '/press',
    title: 'Press & Media Fact Sheet — KAIROS 2027',
    description: 'Verified event facts, logos, boilerplate copy & media contact for KAIROS 2027 Chennai.',
    alt: 'KAIROS 2027 Official Press Kit & Media Fact Sheet',
  }),
};

const FACT_SHEET_ROWS = [
  ['Official Event Name', EVENT_CONFIG.officialName],
  ['Category', EVENT_CONFIG.category],
  ['Organizing Body', EVENT_CONFIG.organizer.chapter],
  ['Host Institution', EVENT_CONFIG.organizer.institution],
  ['Academic Unit', EVENT_CONFIG.organizer.department],
  ['Location & Venue', `${EVENT_CONFIG.venue.name}, ${EVENT_CONFIG.venue.address}`],
  ['Coordinates', `${EVENT_CONFIG.venue.latitude}, ${EVENT_CONFIG.venue.longitude}`],
  ['Registration Opened', EVENT_CONFIG.dates.registrationOpenedDisplay],
  ['Online Round Cutoff', `${EVENT_CONFIG.dates.onlineRoundDeadlineDisplay} (${EVENT_CONFIG.dates.timezone})`],
  ['Offline Venue Check-In', `${EVENT_CONFIG.dates.checkInDisplay} (${EVENT_CONFIG.dates.timezone})`],
  ['48-Hour Competition Clock', `${EVENT_CONFIG.dates.competitionWindowDisplay}`],
  ['Valedictory & Concluding Activities', EVENT_CONFIG.dates.concludingDisplay],
  ['Competition Format', 'Two-stage: Phase 1 Online Open Innovation (software, hardware, hybrid); Phase 2 Offline Grand Finale with multiple tracks & problem statements revealed in person at event start'],
  ['Team Size', EVENT_CONFIG.scale.teamSize],
  ['Eligibility', EVENT_CONFIG.eligibility],
  ['Finalist Teams', `${EVENT_CONFIG.scale.maxTeams} finalist teams`],
  ['Expected Finalist Builders', EVENT_CONFIG.scale.estimatedBuilders],
  ['Registration Fees', EVENT_CONFIG.fees.combinedSummary],
  ['Combined Prize Value', `${AUTHORITATIVE_PRIZE_DESCRIPTION} Exact cash component is confidential.`],
  ['Confirmed Official Sponsor', `${ELEVENLABS_SPONSOR.name} (AI Voice & Audio Platform)`],
  ['Official Registration Partner', `${KONFHUB_PARTNER.name} (not an event sponsor) — ${KONFHUB_PARTNER.registrationUrl}`],
  ['Official Ecosystem Partner', `${PROXC_PARTNER.name} (not an event sponsor) — ${PROXC_PARTNER.websiteUrl} (performance-based internship & job opportunities and startup connections)`],
  ['Official Media Partner', `${EVENTOPIA_PARTNER.name} (not an event sponsor) — ${EVENTOPIA_PARTNER.websiteUrl} (student event discovery platform; branding: ${EVENTOPIA_PARTNER.brandGuidelinesUrl})`],
  ['Official Platform Partner', `${GEEKSFORGEEKS_PARTNER.name} (not an event sponsor) — ${GEEKSFORGEEKS_PARTNER.websiteUrl} (conducting a coding contest alongside the event)`],
  ['AWS Policy', EVENT_CONFIG.awsPolicy],
  ['Official Website', `${siteUrl}/`],
  ['Media & Official Contact', `${EVENT_CONFIG.organizer.contactEmail} · ${EVENT_CONFIG.organizer.contactPhone}`],
];

const BRAND_ASSETS = [
  {
    label: 'KAIROS 2027 Wordmark (PNG)',
    href: '/assets/kairos-logo.png',
    preview: '/assets/kairos-logo.png',
    note: 'Primary wordmark on dark background',
  },
  {
    label: 'KAIROS 2027 Hourglass Emblem (PNG)',
    href: '/assets/kairos-hourglass.png',
    preview: '/assets/kairos-hourglass.png',
    note: 'Square emblem for event listings & icons',
  },
  {
    label: 'Open Graph Banner 1200×630 (PNG)',
    href: '/opengraph-image.png',
    preview: '/opengraph-image.png',
    note: 'Social preview and media listing header',
  },
  {
    label: 'Venue Photograph (WebP)',
    href: '/assets/visuals/arena-stage.webp',
    preview: '/assets/visuals/arena-stage.webp',
    note: 'Sathyabama Indoor Stadium visual reference',
  },
];

const PUBLISHED_ANNOUNCEMENTS = [
  { date: '2026-12-22', title: 'GeeksforGeeks Confirmed as Official Platform Partner', href: '/sponsors#geeksforgeeks' },
  { date: '2026-12-22', title: 'Eventopia.in Confirmed as Official Media Partner', href: '/sponsors#eventopia' },
  { date: '2026-12-20', title: 'PROXC Confirmed as Official Ecosystem Partner', href: '/sponsors#proxc' },
  { date: '2026-12-19', title: 'Verified Event Facts & Stage-Specific Fee Summary Published', href: '/about' },
  { date: '2026-12-18', title: 'KonfHub Confirmed as Official Registration Partner', href: '/sponsors#konfhub' },
  { date: '2026-12-17', title: 'ElevenLabs Confirmed as Official Sponsor', href: '/sponsors#elevenlabs' },
  { date: '2026-12-05', title: 'Online Round Registration Opened on KonfHub', href: '/register' },
];

export default function PressPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Press & Media Kit', item: `${siteUrl}/press` },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'KAIROS 2027 Press Kit & Official Event Fact Sheet',
    url: `${siteUrl}/press`,
    dateModified: EVENT_CONFIG.lastUpdated,
    about: { '@id': `${siteUrl}/#hackathon` },
    publisher: { '@id': `${siteUrl}/#organization` },
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-aws-snow relative overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <Navbar />

      <main id="main-content" className="flex-grow pt-28 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto space-y-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-purple-300 transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-purple-300 font-mono">Press &amp; Media Kit</span>
            <span aria-hidden="true">·</span>
            <time dateTime={EVENT_CONFIG.lastUpdated} className="font-mono text-slate-400">
              Verified December 19, 2026
            </time>
          </nav>

          <ScrollReveal direction="up" distance={16} immediate={true}>
            <header className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/35 text-purple-300 text-xs font-mono font-semibold">
                <FileText className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                <span>Official Media Resource · Verified Facts Only</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
                <KineticText
                  as="span"
                  immediate={true}
                  text="Press Kit & Official Event Fact Sheet"
                  highlightWords={['Fact', 'Sheet']}
                />
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl speakable-answer">
                Approved factual reference for journalists, university communications teams, partner organizations, and student event directories covering {EVENT_CONFIG.officialName}.
              </p>
            </header>
          </ScrollReveal>

          {/* Approved Boilerplate Descriptions */}
          <ScrollReveal direction="up" distance={16}>
            <section aria-labelledby="boilerplate-heading" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <h2 id="boilerplate-heading" className="sr-only">Approved Event Descriptions</h2>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/92 p-6 space-y-3">
                <span className="text-xs font-mono font-bold text-purple-300 uppercase tracking-wider">
                  Short Description (Approved)
                </span>
                <p className="text-sm text-slate-200 leading-relaxed">
                  KAIROS 2027 — Grand Edition is a national student technical hackathon organized by the AWS Student Builder Group at Sathyabama Institute of Science and Technology, Chennai. Held January 22–24, 2027 after an online Open Innovation qualifier, it brings 75 finalist teams together for a 48-hour competition and ₹14 lakh combined prize value.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/92 p-6 space-y-3">
                <span className="text-xs font-mono font-bold text-sky-300 uppercase tracking-wider">
                  Standard Event Description (Approved)
                </span>
                <p className="text-sm text-slate-200 leading-relaxed">
                  KAIROS 2027 — Grand Edition is an independent national student technical hackathon hosted by the AWS Student Builder Group (Department of Computer Science and Engineering, School of Computing) at Sathyabama Institute of Science and Technology, Chennai, Tamil Nadu. Teams of 3–5 undergraduate and postgraduate engineering and technology students across India enter Phase 1 (Online Round, Open Innovation, ₹400/team, cutoff January 5, 2027 at 11:59 PM IST). Selected 75 finalist teams (225–375 expected builders) attend the Offline Grand Finale (₹400/person) featuring multiple tracks revealed in person, a 48-hour coding clock (January 22, 12:15 PM – January 24, 12:15 PM IST), and valedictory ceremony afterward. {AUTHORITATIVE_PRIZE_DESCRIPTION}
                </p>
              </div>
            </section>
          </ScrollReveal>

          {/* Master Fact Sheet Table */}
          <ScrollReveal direction="up" distance={18}>
            <section id="fact-sheet" aria-labelledby="fact-sheet-heading" className="space-y-4 scroll-mt-24">
              <h2 id="fact-sheet-heading" className="text-2xl sm:text-3xl font-display font-bold text-white">
                Approved Event Fact Sheet
              </h2>
              <div tabIndex={0} role="region" aria-label="Official event fact sheet table" className="overflow-x-auto">
                <table className="w-full text-left border-collapse border border-slate-800 rounded-2xl overflow-hidden text-sm">
                  <caption className="sr-only">KAIROS 2027 Official Approved Event Fact Sheet</caption>
                  <thead>
                    <tr className="bg-slate-950 border-b border-slate-800 text-xs font-mono text-purple-300 uppercase tracking-wider">
                      <th scope="col" className="px-4 py-3 w-1/3">Field</th>
                      <th scope="col" className="px-4 py-3">Approved Official Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-slate-900/60 text-xs sm:text-sm">
                    {FACT_SHEET_ROWS.map(([label, value]) => (
                      <tr key={label} className="hover:bg-purple-950/20 transition-colors">
                        <th scope="row" className="px-4 py-3 font-mono font-semibold text-purple-200 align-top">
                          {label}
                        </th>
                        <td className="px-4 py-3 text-slate-200">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </ScrollReveal>

          {/* Brand Assets */}
          <ScrollReveal direction="up" distance={18}>
            <section id="brand-assets" aria-labelledby="assets-heading" className="space-y-5 scroll-mt-24">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h2 id="assets-heading" className="text-2xl font-display font-bold text-white">
                    Official Brand Assets
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Approved logos and visuals for editorial use and event listings. Partner logos should follow each partner&apos;s own brand guidelines.
                  </p>
                </div>
                <a
                  href={EVENT_CONFIG.downloads.sponsorshipProspectusPdf}
                  download="KAIROS_2027_Sponsorship_Prospectus.pdf"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-mono font-semibold text-white shrink-0"
                >
                  <Download className="w-3.5 h-3.5 text-purple-300" aria-hidden="true" />
                  <span>Prospectus PDF</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {BRAND_ASSETS.map((asset) => (
                  <div key={asset.href} className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 flex flex-col justify-between gap-3">
                    <div className="relative w-full aspect-[16/10] rounded-xl bg-slate-950 border border-slate-800 overflow-hidden">
                      <Image
                        src={asset.preview}
                        alt={asset.label}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain p-2"
                      />
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-white">{asset.label}</div>
                      <p className="text-[11px] text-slate-400">{asset.note}</p>
                    </div>
                    <a
                      href={asset.href}
                      download
                      className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-mono text-purple-200 hover:text-white transition"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </a>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400">
                Note: Official event photography will be published here and in the{' '}
                <Link href="/archive/2027" className="text-purple-300 underline">
                  KAIROS 2027 Archive
                </Link>{' '}
                after the event concludes. No stock or placeholder press coverage is listed.
              </p>
            </section>
          </ScrollReveal>

          {/* Announcement Archive & Media Contact */}
          <ScrollReveal direction="up" distance={18}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="rounded-3xl border border-slate-800 bg-slate-900/92 p-6 space-y-4">
                <h2 className="text-xl font-display font-bold text-white">Published Announcement Archive</h2>
                <ul className="divide-y divide-slate-800 text-sm">
                  {PUBLISHED_ANNOUNCEMENTS.map((item) => (
                    <li key={item.title} className="py-3 flex flex-col gap-1">
                      <time dateTime={item.date} className="text-[11px] font-mono text-purple-300">
                        {item.date}
                      </time>
                      <Link href={item.href} className="text-slate-200 hover:text-white font-medium inline-flex items-center gap-1.5">
                        <span>{item.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-purple-400 shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-3xl border border-slate-800 bg-slate-900/92 p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-sky-300 font-bold uppercase tracking-wider">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Media Contact &amp; Verification</span>
                  </div>
                  <h2 className="text-xl font-display font-bold text-white">Press &amp; Partner Inquiries</h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    For press verification, institutional announcements, quotation approval, or listing corrections, contact the organizing chapter desk:
                  </p>
                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs space-y-1.5 font-mono text-slate-300">
                    <div><strong className="text-white">Email:</strong> <a href={`mailto:${EVENT_CONFIG.organizer.contactEmail}`} className="text-purple-300 underline">{EVENT_CONFIG.organizer.contactEmail}</a></div>
                    <div><strong className="text-white">Phone:</strong> {EVENT_CONFIG.organizer.contactPhone}</div>
                    <div><strong className="text-white">Instagram:</strong> <a href={EVENT_CONFIG.socialHandles.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-purple-300 underline">{EVENT_CONFIG.socialHandles.instagram}</a></div>
                    <div><strong className="text-white">LinkedIn:</strong> <a href={EVENT_CONFIG.socialHandles.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-purple-300 underline">AWS SBG SIST <ExternalLink className="w-3 h-3 inline" aria-hidden="true" /></a></div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-start gap-2.5 text-[11px] text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{EVENT_CONFIG.disclaimer.aws}</span>
                </div>
              </section>
            </div>
          </ScrollReveal>
        </div>
      </main>

      <Footer />
    </div>
  );
}
