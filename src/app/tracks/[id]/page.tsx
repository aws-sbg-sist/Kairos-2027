import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, Layers, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { KineticText } from '@/components/animation/KineticText';
import { SpotlightCard } from '@/components/animation/SpotlightCard';
import { TECHNICAL_TRACKS } from '@/lib/config';
import { PROBLEM_STATEMENTS } from '@/lib/problem-statements';
import { getSiteUrl } from '@/lib/site';

export function generateStaticParams() {
  return [
    ...TECHNICAL_TRACKS.map((track) => ({ id: track.id })),
    ...PROBLEM_STATEMENTS.map((item) => ({ id: item.id.toLowerCase() })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const siteUrl = getSiteUrl();
  const normalized = id.toLowerCase();

  const track = TECHNICAL_TRACKS.find((entry) => entry.id.toLowerCase() === normalized);
  if (track) {
    const tPrefix = `Track ${track.number}: `;
    const tSuffix = ' | KAIROS 2027 Chennai';
    const maxTrackTitleLen = 60 - tPrefix.length - tSuffix.length;
    const compactTrackTitle = track.shortTitle.length > maxTrackTitleLen
      ? `${track.shortTitle.substring(0, maxTrackTitleLen - 1).trim()}…`
      : track.shortTitle;
    const pageTitle = `${tPrefix}${compactTrackTitle}${tSuffix}`;
    const descTail = ' Compete Jan 22–24, 2027 in Chennai 48hr.';
    const maxDescLen = 155 - descTail.length;
    const rawCut = track.shortDescription.substring(0, maxDescLen - 1);
    const wordCut = rawCut.includes(' ') ? rawCut.replace(/\s+\S*$/, '') : rawCut;
    const compactDesc = track.shortDescription.length > maxDescLen
      ? `${wordCut.replace(/[,:;.\s]+$/, '')}…`
      : track.shortDescription;
    const pageDesc = `${compactDesc}${descTail}`;
    return {
      title: pageTitle,
      description: pageDesc,
      keywords: [
        track.title,
        track.shortTitle,
        `${track.shortTitle} hackathon India`,
        'Chennai Hackathon 2027',
        'Tamil Nadu Hackathon',
        '48 Hours Hackathon',
        'January 2027 Hackathon',
        ...track.recommendedStacks,
      ],
      alternates: { canonical: `${siteUrl}/tracks/${track.id}` },
      openGraph: {
        title: pageTitle,
        description: pageDesc,
        url: `${siteUrl}/tracks/${track.id}`,
        type: 'website',
        images: [
          {
            url: '/assets/og-image.png',
            width: 1200,
            height: 630,
            alt: `${track.title} - KAIROS 2027 Chennai Hackathon`,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: pageTitle,
        description: pageDesc,
        images: ['/assets/og-image.png'],
      },
    };
  }

  const item = PROBLEM_STATEMENTS.find((statement) => statement.id.toLowerCase() === normalized);
  if (!item) {
    return {
      title: 'Problem Statement | KAIROS 2027',
      description: 'Official KAIROS 2027 hackathon problem statement and technical requirements.',
      alternates: { canonical: `${siteUrl}/tracks/${normalized}` },
    };
  }

  const rawPrefix = `${item.id}: `;
  const suffix = ' | KAIROS 2027';
  const maxTitleLength = 60 - rawPrefix.length - suffix.length;
  const shortTitle = item.title.length > maxTitleLength
    ? `${item.title.substring(0, maxTitleLength - 1).trim()}…`
    : item.title;
  const pageTitle = `${rawPrefix}${shortTitle}${suffix}`;
  const pageDesc = item.description.length > 155
    ? `${item.description.substring(0, 152).trim()}...`
    : item.description;

  return {
    title: pageTitle,
    description: pageDesc,
    keywords: [
      `${item.id} KAIROS 2027`,
      item.title,
      item.domain,
      'Chennai Hackathon 2027',
      'Tamil Nadu Hackathon',
      '48 Hours Hackathon',
      'January 2027 Hackathon',
      'AWS Hackathon India',
    ],
    alternates: { canonical: `${siteUrl}/tracks/${item.id.toLowerCase()}` },
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: `${siteUrl}/tracks/${item.id.toLowerCase()}`,
      type: 'article',
      images: [
        {
          url: '/assets/og-image.png',
          width: 1200,
          height: 630,
          alt: `${item.id}: ${item.title} - KAIROS 2027`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDesc,
      images: ['/assets/og-image.png'],
    },
  };
}

export default async function TrackOrProblemStatementPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const siteUrl = getSiteUrl();
  const normalized = id.toLowerCase();

  // Mode A: Dedicated Track Hub Page (e.g., /tracks/agentic-ai)
  const trackHub = TECHNICAL_TRACKS.find((entry) => entry.id.toLowerCase() === normalized);
  if (trackHub) {
    const trackProblems = PROBLEM_STATEMENTS.filter((ps) => ps.trackId === trackHub.id);
    const breadcrumbLd = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Tracks', item: `${siteUrl}/tracks` },
        { '@type': 'ListItem', position: 3, name: `Track ${trackHub.number}: ${trackHub.shortTitle}`, item: `${siteUrl}/tracks/${trackHub.id}` },
      ],
    };
    const collectionLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `Track ${trackHub.number}: ${trackHub.title} — KAIROS 2027`,
      description: trackHub.longDescription,
      url: `${siteUrl}/tracks/${trackHub.id}`,
      dateModified: '2026-12-05',
      about: trackHub.themes,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: trackProblems.length,
        itemListElement: trackProblems.map((ps, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: `${ps.id}: ${ps.title}`,
          url: `${siteUrl}/tracks/${ps.id.toLowerCase()}`,
        })),
      },
    };

    return (
      <div className="min-h-screen flex flex-col bg-transparent text-aws-snow relative overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }}
        />
        <Navbar />
        <main id="main-content" className="flex-grow pt-28 sm:pt-32 pb-24 px-4 sm:px-6 relative z-10">
          <div className="max-w-5xl mx-auto">
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <Link href="/" className="hover:text-purple-300 transition-colors">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tracks" className="hover:text-purple-300 transition-colors">Tracks</Link>
              <span aria-hidden="true">/</span>
              <span className="text-purple-300 font-mono font-semibold">Track {trackHub.number}</span>
            </nav>

            <ScrollReveal direction="up" distance={18} immediate={true}>
            <div className="cyber-beam-border rounded-3xl border border-purple-500/30 bg-aws-card/85 backdrop-blur-xl p-6 sm:p-10 space-y-8 shadow-2xl shadow-black/60">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                  <span className="rounded-full bg-purple-500/15 border border-purple-500/35 px-3 py-1 font-bold text-purple-300">
                    TRACK {trackHub.number} · KAIROS 2027 CHENNAI HACKATHON
                  </span>
                  <time dateTime="2026-12-05" className="text-slate-400">
                    Updated December 5, 2026
                  </time>
                </div>
                <h1 className="text-3xl sm:text-5xl font-display font-black text-white leading-tight">
                  {trackHub.title}
                </h1>
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed speakable-answer">
                  {trackHub.longDescription} Build and deploy solutions during KAIROS 2027 — an upcoming 48-hour mega hackathon on January 22–24, 2027 at Sathyabama IST, Chennai, Tamil Nadu.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <section className="rounded-2xl border border-white/10 bg-slate-950/70 p-5 space-y-3">
                  <h2 className="text-sm font-mono uppercase tracking-wider text-purple-300 font-bold flex items-center gap-2">
                    <Layers className="w-4 h-4 text-purple-400" />
                    <span>Core Architectural Themes</span>
                  </h2>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {trackHub.themes.map((theme) => (
                      <li key={theme} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{theme}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-white/10 bg-slate-950/70 p-5 space-y-3">
                  <h2 className="text-sm font-mono uppercase tracking-wider text-sky-300 font-bold flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-sky-400" />
                    <span>Recommended AWS &amp; Tech Stack</span>
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {trackHub.recommendedStacks.map((stack) => (
                      <span
                        key={stack}
                        className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
                      >
                        {stack}
                      </span>
                    ))}
                  </div>
                </section>
              </div>

              <section className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-display font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  <span>Official Problem Statements in Track {trackHub.number}</span>
                </h2>
                <div className="grid grid-cols-1 gap-4">
                  {trackProblems.map((ps) => (
                    <SpotlightCard
                      key={ps.id}
                      enableTilt={true}
                      maxTilt={3}
                      spotlightColor="rgba(238, 5, 242, 0.16)"
                      borderColor="rgba(238, 5, 242, 0.45)"
                      cursorLabel="SPEC"
                      className="border border-white/10 bg-slate-950/80 group"
                    >
                      <Link
                        href={`/tracks/${ps.id.toLowerCase()}`}
                        className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                            <span className="font-bold text-purple-300 px-2 py-0.5 rounded bg-purple-950/70 border border-purple-500/35">{ps.id}</span>
                            <span className="text-slate-400">· {ps.category}</span>
                          </div>
                          <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-purple-200 transition-colors">
                            {ps.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-300 line-clamp-2">{ps.description}</p>
                        </div>
                        <span className="shrink-0 inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-purple-300 group-hover:text-white">
                          <span>View Brief</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </Link>
                    </SpotlightCard>
                  ))}
                </div>
              </section>

              <div className="pt-6 border-t border-white/10 flex flex-wrap gap-4 items-center justify-between">
                <Link href="/tracks" className="min-h-[44px] inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white">
                  <ArrowLeft className="w-4 h-4" /> All 5 Tracks &amp; 15 Challenges
                </Link>
                <Link href="/register" className="min-h-[46px] inline-flex items-center gap-2 rounded-xl btn-primary-themed px-5 py-3 text-sm font-bold text-white shine-hover">
                  <span>Register Free Interest</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            </ScrollReveal>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Mode B: Individual Problem Statement Page (PS01–PS15)
  const item = PROBLEM_STATEMENTS.find((statement) => statement.id.toLowerCase() === normalized);
  if (!item) notFound();
  const track = TECHNICAL_TRACKS.find((entry) => entry.id === item.trackId)!;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Tracks',
        item: `${siteUrl}/tracks`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${item.id}: ${item.title}`,
        item: `${siteUrl}/tracks/${item.id.toLowerCase()}`,
      },
    ],
  };

  const challengeLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: `${item.id}: ${item.title}`,
    description: item.description,
    articleSection: track.title,
    datePublished: '2026-10-25',
    dateModified: '2026-12-05',
    keywords: [item.category, item.domain, 'AWS Hackathon', 'KAIROS 2027', 'Chennai Hackathon', 'Tamil Nadu Hackathon', '48 Hours Hackathon'],
    url: `${siteUrl}/tracks/${item.id.toLowerCase()}`,
    author: {
      '@type': 'Organization',
      name: 'AWS Student Builder Group — SIST Chapter',
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'KAIROS 2027',
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/assets/kairos-hourglass.png`,
      },
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-aws-snow relative overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(challengeLd) }}
      />
      <Navbar />
      <main id="main-content" className="flex-grow pt-32 pb-24 px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-purple-300 transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/tracks" className="hover:text-purple-300 transition-colors">Tracks</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/tracks/${track.id}`} className="hover:text-purple-300 transition-colors">Track {track.number}</Link>
            <span aria-hidden="true">/</span>
            <span className="text-purple-300 font-mono font-semibold">{item.id}</span>
          </nav>
          <Link href={`/tracks/${track.id}`} className="inline-flex items-center gap-2 text-sm text-purple-300 hover:text-white link-underline-sweep">
            <ArrowLeft className="w-4 h-4" /> Explore Track {track.number}: {track.shortTitle}
          </Link>
          <ScrollReveal direction="up" distance={18} immediate={true}>
          <article className="cyber-beam-border mt-6 rounded-3xl border border-purple-500/35 bg-aws-card/85 backdrop-blur-xl p-6 sm:p-10 shadow-2xl shadow-black/60">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-purple-300">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded bg-purple-500/15 px-3 py-1.5 font-bold">{item.id}</span>
                <span>TRACK {track.number} · {track.title}</span>
              </div>
              <time dateTime="2026-12-05" className="text-slate-400">Updated Dec 5, 2026</time>
            </div>
            <h1 className="mt-5 text-3xl sm:text-5xl font-display font-black text-white leading-tight">{item.title}</h1>
            <div className="flex flex-wrap gap-2 mt-6 text-xs">
              <span className="rounded-full border border-slate-600 px-3 py-1.5 text-slate-200">{item.category}</span>
              <span className="rounded-full border border-slate-600 px-3 py-1.5 text-slate-200">{item.domain}</span>
            </div>
            <div className="mt-9 space-y-8 text-slate-200 leading-relaxed">
              <section>
                <h2 className="text-lg font-bold text-white mb-2">Problem description</h2>
                <p>{item.description}</p>
              </section>
              <section className="rounded-2xl border border-purple-500/30 bg-purple-500/10 p-5 sm:p-6">
                <h2 className="text-lg font-bold text-white mb-2">Your challenge</h2>
                <p>{item.challenge}</p>
              </section>
              <section>
                <h2 className="text-lg font-bold text-white mb-3">Expected solution</h2>
                <ul className="space-y-3">
                  {item.expected.map((requirement) => (
                    <li key={requirement} className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-purple-400 mt-0.5" />
                      <span>{requirement}</span>
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h2 className="text-lg font-bold text-white mb-2">Target users</h2>
                <p>{item.users}.</p>
              </section>
            </div>
            <div className="mt-10 pt-7 border-t border-white/10 flex flex-wrap gap-4 items-center justify-between">
              <Link href="/tracks" className="text-sm text-slate-300 hover:text-white">Browse other statements</Link>
              <Link href="/register" className="inline-flex items-center gap-2 rounded-xl btn-primary-themed px-5 py-3 text-sm font-bold text-white shine-hover">
                Register interest for this hackathon <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
          </ScrollReveal>
        </div>
      </main>
      <Footer />
    </div>
  );
}
