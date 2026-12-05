import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { TECHNICAL_TRACKS } from '@/lib/config';
import { PROBLEM_STATEMENTS } from '@/lib/problem-statements';
import { getSiteUrl } from '@/lib/site';

export function generateStaticParams() {
  return PROBLEM_STATEMENTS.map((item) => ({ id: item.id.toLowerCase() }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = PROBLEM_STATEMENTS.find((statement) => statement.id.toLowerCase() === id.toLowerCase());
  if (!item) {
    return {
      title: 'Problem Statement | KAIROS 2027',
      description: 'Official KAIROS 2027 hackathon problem statement and technical requirements.',
      alternates: { canonical: `/tracks/${id.toLowerCase()}` },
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

  const siteUrl = getSiteUrl();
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
    alternates: { canonical: `${siteUrl}/tracks/${id.toLowerCase()}` },
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: `/tracks/${id.toLowerCase()}`,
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

export default async function ProblemStatementPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = PROBLEM_STATEMENTS.find((statement) => statement.id.toLowerCase() === id.toLowerCase());
  if (!item) notFound();
  const track = TECHNICAL_TRACKS.find((entry) => entry.id === item.trackId)!;

  const siteUrl = getSiteUrl();
  const breadcrumbLd = {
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
        'name': 'Tracks',
        'item': 'https://www.kairos2027.in/tracks',
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': `${item.id}: ${item.title}`,
        'item': `https://www.kairos2027.in/tracks/${item.id.toLowerCase()}`,
      },
    ],
  };

  const challengeLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    'headline': `${item.id}: ${item.title}`,
    'description': item.description,
    'articleSection': track.title,
    'keywords': [item.category, item.domain, 'AWS Hackathon', 'KAIROS 2027', 'Chennai Hackathon', 'Tamil Nadu Hackathon', '48 Hours Hackathon'],
    'url': `${siteUrl}/tracks/${item.id.toLowerCase()}`,
    'author': {
      '@type': 'Organization',
      'name': 'AWS Student Builder Group — SIST Chapter',
      'url': siteUrl,
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'KAIROS 2027',
      'url': siteUrl,
      'logo': {
        '@type': 'ImageObject',
        'url': `${siteUrl}/assets/kairos-hourglass.png`,
      },
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-aws-canvas text-aws-snow">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(challengeLd) }}
      />
      <Navbar />
      <main className="flex-grow pt-32 pb-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-purple-300 transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/tracks" className="hover:text-purple-300 transition-colors">Tracks</Link>
            <span aria-hidden="true">/</span>
            <span className="text-purple-300 font-mono font-semibold">{item.id}</span>
          </nav>
          <Link href="/tracks" className="inline-flex items-center gap-2 text-sm text-purple-300 hover:text-white">
            <ArrowLeft className="w-4 h-4" /> All problem statements
          </Link>
          <article className="mt-6 rounded-3xl border border-slate-700/70 bg-aws-card p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-purple-300">
              <span className="rounded bg-purple-500/15 px-3 py-1.5 font-bold">{item.id}</span>
              <span>TRACK {track.number} · {track.title}</span>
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
              <Link href={`/team/create?track=${track.id}`} className="inline-flex items-center gap-2 rounded-xl btn-primary-themed px-5 py-3 text-sm font-bold text-white">
                Submit abstract for this track <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
