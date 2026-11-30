import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  Linkedin, 
  Github, 
  Globe, 
  ExternalLink, 
  ChevronLeft, 
  Hash
} from 'lucide-react';
import { DEFAULT_MEMBERS } from '@/lib/db';
import { EVENT_CONFIG } from '@/lib/config';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { MemberProfileActions } from '@/components/members/MemberProfileActions';

export function generateStaticParams() {
  return DEFAULT_MEMBERS.map((member) => ({
    username: member.username,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ username: string }> }): Promise<Metadata> {
  const { username } = await params;
  const member = DEFAULT_MEMBERS.find((m) => m.username === username);

  if (!member) {
    return {
      title: 'Organizing Member Profile | KAIROS 2027',
      description: 'Official verified organizer portfolio for AWS Student Builder Group SIST organizing KAIROS 2027.',
      alternates: { canonical: `/members/${username}` },
    };
  }

  const pageTitle = `${member.fullName} | Organizing Committee | KAIROS 2027`;
  const pageDesc = member.bio || `${member.fullName} is ${member.roleTitle} for KAIROS 2027 at Sathyabama Institute of Science and Technology.`;

  return {
    title: pageTitle,
    description: pageDesc,
    alternates: { canonical: `/members/${username}` },
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: `/members/${username}`,
      type: 'profile',
      images: [
        {
          url: member.photoUrl || '/assets/og-image.png',
          width: 1200,
          height: 630,
          alt: `${member.fullName} - KAIROS 2027`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDesc,
      images: [member.photoUrl || '/assets/og-image.png'],
    },
  };
}

export default async function MemberProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const member = DEFAULT_MEMBERS.find((m) => m.username === username);

  if (!member) {
    notFound();
  }

  const breadcrumbSchema = {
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
        'name': 'Organizing Committee',
        'item': 'https://www.kairos2027.in/members',
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': member.fullName,
        'item': `https://www.kairos2027.in/members/${member.username}`,
      },
    ],
  };

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    'name': member.fullName,
    'jobTitle': member.roleTitle,
    'description': member.bio,
    'worksFor': {
      '@type': 'Organization',
      'name': 'AWS Student Builder Group SIST',
      'url': 'https://www.kairos2027.in',
    },
    'alumniOf': {
      '@type': 'EducationalOrganization',
      'name': 'Sathyabama Institute of Science and Technology',
    },
    'sameAs': [
      member.linkedinUrl,
      member.githubUrl,
      member.portfolioUrl,
      member.awsBuilderCenterUrl,
    ].filter(Boolean),
  };

  return (
    <div className="min-h-screen bg-aws-canvas text-slate-100 flex flex-col justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Navbar />
      <main id="main-content" className="pt-28 pb-24 flex-1">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Navigation Breadcrumb */}
          <div className="flex items-center justify-between mb-8">
            <Link
              href="/members"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Organizing Cadre
            </Link>

            <MemberProfileActions member={member} />
          </div>

          {/* Profile Card Header */}
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-xl mb-10">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
              {/* Avatar / Photo */}
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-gradient-to-br from-purple-700 to-purple-900 p-1 shadow-2xl shadow-purple-900/40 shrink-0">
                <div className="w-full h-full rounded-[22px] bg-slate-950 flex flex-col items-center justify-center font-mono font-black text-3xl sm:text-4xl text-white">
                  {member.fullName.charAt(0)}
                  <span className="text-[10px] text-purple-400 font-bold mt-1">
                    Builder
                  </span>
                </div>
              </div>

              {/* Main Info */}
              <div className="flex-1 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
                  <span
                    className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                      member.tier === 'APEX_PRESIDENT'
                        ? 'bg-purple-950/80 text-purple-400 border border-purple-500/40'
                        : member.tier === 'SUPER_HEAD'
                        ? 'bg-sky-500/20 text-sky-400 border border-sky-500/40'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {member.tier.replace('_', ' ')}
                  </span>
                  {member.registerNo && (
                    <span className="text-[10px] font-mono text-slate-400">
                      Register No: {member.registerNo}
                    </span>
                  )}
                  {member.graduationYear && (
                    <span className="text-[10px] font-mono text-slate-400">
                      Class of {member.graduationYear}
                    </span>
                  )}
                </div>

                <h1 className="text-3xl sm:text-4xl font-black text-white mb-1">
                  {member.fullName}
                </h1>
                <div className="text-sm font-semibold text-purple-400 mb-3">
                  {member.roleTitle}
                </div>
                <p className="text-xs font-mono text-slate-400 mb-4">
                  {member.division} • {member.academicDepartment}
                </p>

                {member.builderPhilosophyQuote && (
                  <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 text-xs italic text-slate-300 mb-5">
                    &ldquo;{member.builderPhilosophyQuote}&rdquo;
                  </div>
                )}

                {/* Social / External Links */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                  {member.awsBuilderCenterUrl && (
                    <a
                      href={member.awsBuilderCenterUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-400 text-xs font-mono font-bold hover:bg-purple-950/80 transition"
                    >
                      AWS Builder Center Profile
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {member.linkedinUrl && (
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.fullName} LinkedIn Profile`}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                  {member.githubUrl && (
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.fullName} GitHub Profile`}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {member.portfolioUrl && (
                    <a
                      href={member.portfolioUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.fullName} Portfolio Website`}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                    >
                      <Globe className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Credentials & Certifications */}
          {member.awsCertifications && member.awsCertifications.length > 0 && (
            <div className="mb-10 p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
              <h2 className="text-xs font-mono font-bold text-slate-400 mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-purple-400" />
                Verified AWS Certifications &amp; Accreditations
              </h2>
              <div className="flex flex-wrap gap-3">
                {member.awsCertifications.map((cert, idx) => (
                  <div 
                    key={idx}
                    className="px-4 py-2 rounded-xl bg-slate-950 border border-purple-500/30 text-xs font-medium text-purple-300 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    {cert}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quantifiable Contributions Ledger */}
          <div className="mb-12">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              Quantifiable Impact &amp; Contribution Ledger
            </h2>

            <div className="space-y-4">
              {member.contributions?.map((item, idx) => (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono text-sky-400 font-semibold">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold">
                      Impact: {item.impact}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  {item.verificationHash && (
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span className="flex items-center gap-1.5 truncate max-w-[400px]">
                        <Hash className="w-3.5 h-3.5 text-slate-400" />
                        Hash: {item.verificationHash}
                      </span>
                      <span className="text-emerald-400 font-bold shrink-0">
                        CRYPTOGRAPHICALLY SIGNED
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Legal Disclaimer Footer */}
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800/80 text-center">
            <p className="text-xs text-slate-400 leading-relaxed">
              {EVENT_CONFIG.disclaimer.aws}
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
