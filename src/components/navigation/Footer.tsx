'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin, Download, ExternalLink, Award, Users } from 'lucide-react';
import { EVENT_CONFIG, ELEVENLABS_SPONSOR, KONFHUB_PARTNER, PROXC_PARTNER, EVENTOPIA_PARTNER, GEEKSFORGEEKS_PARTNER } from '@/lib/config';
import { TermsModal } from '@/components/modals/TermsModal';
import { ElevenLabsBrandMark } from '@/components/sponsors/ElevenLabsBrandMark';
import { KonfHubBrandMark } from '@/components/partners/KonfHubBrandMark';
import { ProXCBrandMark } from '@/components/partners/ProXCBrandMark';
import { EventopiaBrandMark } from '@/components/partners/EventopiaBrandMark';
import { GeeksforGeeksBrandMark } from '@/components/partners/GeeksforGeeksBrandMark';

interface FooterProps {
  onOpenTerms?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTerms }) => {
  const [internalTermsOpen, setInternalTermsOpen] = useState(false);

  const handleOpenTerms = () => {
    if (onOpenTerms) {
      onOpenTerms();
    } else {
      setInternalTermsOpen(true);
    }
  };

  return (
    <footer className="relative bg-[#07070b]/95 neon-section-divider pt-16 pb-28 sm:pb-36 overflow-hidden text-slate-300 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">

          {/* Column 1: Brand & Institutional Identity */}
          <div className="lg:col-span-2 space-y-4">
            <a
              href={EVENT_CONFIG.organizer.institutionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 w-fit focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-xl"
            >
              <div className="relative w-20 h-20 rounded-xl bg-white ring-1 ring-white/15 shadow-sm p-1 shrink-0 overflow-hidden">
                <Image
                  src="/assets/sist-logo.png"
                  alt="Sathyabama Institute of Science and Technology"
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col gap-0.5 max-w-[240px]">
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                  Host Institution
                </span>
                <span className="text-sm sm:text-base font-display font-bold text-white leading-snug group-hover:text-purple-200 transition-colors">
                  Sathyabama Institute of Science and Technology
                  <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-purple-300 inline-block ml-1.5 -mt-0.5 align-middle" aria-hidden="true" />
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  NAAC A++ · Category-1 University
                </span>
              </div>
            </a>

            <div className="flex items-center gap-3 pt-3.5 border-t border-white/10">
              <div className="relative w-10 h-10 shrink-0">
                <Image
                  src="/assets/kairos-hourglass.png"
                  alt="KAIROS 2027 Logo"
                  fill
                  sizes="40px"
                  className="object-contain filter drop-shadow-md"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl tracking-wider text-white">
                  KAIROS <span className="text-sm font-mono text-purple-400 font-normal">2027</span>
                </span>
                <span className="text-xs text-slate-400 font-medium">AWS Student Builder Group · SIST Chapter</span>
              </div>
            </div>

            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              {EVENT_CONFIG.subtitle}
            </p>

            <div className="pt-1 text-xs text-slate-300 space-y-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col items-start gap-1">
                  <span className="leading-relaxed">
                    {EVENT_CONFIG.venue.name}, {EVENT_CONFIG.venue.campus}, Chennai
                  </span>
                  <a
                    href={EVENT_CONFIG.venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[36px] py-1 text-[11px] font-mono text-sky-400 hover:text-sky-300 underline inline-flex items-center gap-1"
                  >
                    Map <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <a href={`mailto:${EVENT_CONFIG.organizer.contactEmail}`} className="min-h-[36px] inline-flex items-center hover:text-purple-300 underline decoration-purple-500/40">
                  {EVENT_CONFIG.organizer.contactEmail}
                </a>
              </div>
            </div>

            {/* Verified Community Channels */}
            <div className="pt-1 flex flex-wrap gap-2 text-[11px] font-mono">
              <a
                href={EVENT_CONFIG.socialHandles.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-purple-500/45 text-slate-200 hover:text-white inline-flex items-center gap-1 transition-all hover:-translate-y-0.5 shine-hover"
              >
                Instagram <ExternalLink className="w-2.5 h-2.5 text-purple-400" />
              </a>
              <a
                href={EVENT_CONFIG.socialHandles.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-sky-500/45 text-slate-200 hover:text-white inline-flex items-center gap-1 transition-all hover:-translate-y-0.5 shine-hover"
              >
                LinkedIn <ExternalLink className="w-2.5 h-2.5 text-sky-400" />
              </a>
              <a
                href={EVENT_CONFIG.socialHandles.meetup}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-emerald-500/45 text-slate-200 hover:text-white inline-flex items-center gap-1 transition-all hover:-translate-y-0.5 shine-hover"
              >
                Meetup <ExternalLink className="w-2.5 h-2.5 text-emerald-400" />
              </a>
            </div>

            {/* Official Hashtags */}
            <div className="pt-2 flex flex-wrap gap-1.5 text-[10px] font-mono text-slate-400">
              {EVENT_CONFIG.hashtags.slice(0, 4).map((tag) => (
                <span key={tag} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Column 2: Event Navigation */}
          <div>
            <h3 className="text-xs font-mono text-purple-300 font-semibold mb-4 flex items-center gap-1.5">
              <span>Main Journey</span>
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link href="/about" className="min-h-[36px] hover:text-white transition-colors link-underline-sweep inline-flex items-center">About &amp; Competition Guide</Link></li>
              <li><Link href="/tracks" className="min-h-[36px] hover:text-white transition-colors link-underline-sweep inline-flex items-center">Online Open Innovation &amp; Finale Tracks</Link></li>
              <li><Link href="/schedule" className="min-h-[36px] hover:text-white transition-colors link-underline-sweep inline-flex items-center">Schedule &amp; 48-Hour Clock</Link></li>
              <li><Link href="/venue" className="min-h-[36px] hover:text-white transition-colors link-underline-sweep inline-flex items-center">Venue &amp; Travel Guide</Link></li>
              <li><Link href="/updates" className="min-h-[36px] hover:text-white transition-colors link-underline-sweep inline-flex items-center">Updates &amp; Milestones</Link></li>
              <li><Link href="/archive/2027" className="min-h-[36px] hover:text-white transition-colors link-underline-sweep inline-flex items-center">2027 Edition Archive</Link></li>
              <li>
                <a
                  href={KONFHUB_PARTNER.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[36px] hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Register on KonfHub</span>
                  <ExternalLink className="w-3 h-3 text-sky-400" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources & Partnerships */}
          <div>
            <h3 className="text-xs font-mono text-purple-300 font-semibold mb-4">
              Resources &amp; Partnerships
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link href="/sponsors#konfhub" className="min-h-[36px] hover:text-white transition-colors link-underline-sweep inline-flex items-center">Registration Partner: KonfHub</Link></li>
              <li><Link href="/sponsors#proxc" className="min-h-[36px] hover:text-white transition-colors link-underline-sweep inline-flex items-center">Ecosystem Partner: PROXC</Link></li>
              <li><Link href="/sponsors#geeksforgeeks" className="min-h-[36px] hover:text-white transition-colors link-underline-sweep inline-flex items-center">Platform Partner: GeeksforGeeks</Link></li>
              <li><Link href="/sponsors#eventopia" className="min-h-[36px] hover:text-white transition-colors link-underline-sweep inline-flex items-center">Media Partner: Eventopia.in</Link></li>
              <li><Link href="/sponsors#elevenlabs" className="min-h-[36px] hover:text-white transition-colors link-underline-sweep inline-flex items-center">Confirmed Sponsor: ElevenLabs</Link></li>
              <li><Link href="/sponsors" className="min-h-[36px] hover:text-white transition-colors link-underline-sweep inline-flex items-center">Sponsorship Prospectus</Link></li>
              <li><Link href="/press" className="min-h-[36px] hover:text-white transition-colors link-underline-sweep inline-flex items-center">Press &amp; Event Fact Sheet</Link></li>
              <li><Link href="/rules" className="min-h-[36px] hover:text-white transition-colors link-underline-sweep inline-flex items-center">100% Student IP &amp; Rules</Link></li>
              <li>
                <a
                  href={EVENT_CONFIG.downloads.pitchTemplatePptx}
                  download="KAIROS_2027_Pitch_Template.pptx"
                  className="min-h-[36px] hover:text-white transition-colors inline-flex items-center gap-1.5 text-slate-300"
                >
                  <Download className="w-3.5 h-3.5 text-sky-400" />
                  <span>Official Pitch Deck (.pptx)</span>
                </a>
              </li>
              <li>
                <a
                  href="/api/calendar"
                  download="KAIROS_2027_Hackathon.ics"
                  className="min-h-[36px] hover:text-white transition-colors inline-flex items-center gap-1.5 text-slate-400"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .ICS Calendar</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Community & Leadership */}
          <div>
            <h3 className="text-xs font-mono text-purple-300 font-semibold mb-4">
              AWS SBGL Governance
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-white/15 flex-shrink-0">
                  <Image
                    src="/assets/aws-sbg-logo.png"
                    alt="AWS Student Builder Group"
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                </div>
                <span className="text-xs text-slate-200 font-medium">
                  AWS Student Builder Group<br />
                  <span className="text-purple-300 font-semibold">SIST Chapter</span>
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-snug">
                Sathyabama Institute of Science and Technology · Department of Computer Science &amp; Engineering
              </p>
              <div className="pt-1 flex flex-col gap-2">
                <Link
                  href="/tracks"
                  className="min-h-[40px] inline-flex items-center gap-1.5 text-xs text-purple-300 hover:text-white px-3 py-2 rounded bg-purple-950/50 border border-purple-500/30 hover:border-purple-400/60 transition-colors"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Competition Format &amp; Tracks</span>
                </Link>
                <Link
                  href="/rules"
                  className="min-h-[40px] inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white px-3 py-2 rounded bg-white/5 border border-white/10 hover:border-purple-500/40 transition-colors"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Competition Rules &amp; Code of Conduct</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Confirmed Official Sponsor & Official Partners Strip */}
        <div className="py-6 border-b border-white/10 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/10">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-sky-300 font-bold block">
                Registration Partner
              </span>
              <p className="text-xs text-slate-300">
                Exclusive registrations on <strong className="text-white">KonfHub</strong>.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={KONFHUB_PARTNER.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Register for KAIROS 2027 on KonfHub"
                className="transition-transform hover:scale-[1.02] rounded-2xl"
              >
                <KonfHubBrandMark size="xs" variant="dark" />
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/10">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#FFB34D] font-bold block">
                Ecosystem Partner
              </span>
              <p className="text-xs text-slate-300">
                Internships, jobs &amp; startup links via <strong className="text-white">PROXC</strong>.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={PROXC_PARTNER.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PROXC official website"
                className="transition-transform hover:scale-[1.02] rounded-2xl"
              >
                <ProXCBrandMark size="xs" variant="dark" />
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/10">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#E7CDFF] font-bold block">
                Official Media Partner
              </span>
              <p className="text-xs text-slate-300">
                Campus event discovery by{' '}
                <a
                  href={EVENTOPIA_PARTNER.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-semibold underline decoration-[#E7CDFF]/50 underline-offset-2 hover:text-[#E7CDFF] transition-colors"
                >
                  {EVENTOPIA_PARTNER.name}
                </a>
                .
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={EVENTOPIA_PARTNER.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Eventopia.in — Official Media Partner"
                className="transition-transform hover:scale-[1.02] rounded-2xl"
              >
                <EventopiaBrandMark size="xs" variant="dark" />
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/10">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#6ee7b7] font-bold block">
                Official Platform Partner
              </span>
              <p className="text-xs text-slate-300">
                Coding contest alongside the event by <strong className="text-white">GeeksforGeeks</strong>.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={GEEKSFORGEEKS_PARTNER.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GeeksforGeeks — Official Platform Partner"
                className="transition-transform hover:scale-[1.02] rounded-2xl"
              >
                <GeeksforGeeksBrandMark size="xs" />
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/10 md:col-span-2">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-300 font-bold block whitespace-nowrap">
                Official Sponsor
              </span>
              <p className="text-xs text-slate-300">
                <strong className="text-white">ElevenLabs</strong> AI Voice &amp; Audio.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/sponsors#elevenlabs"
                aria-label="ElevenLabs official sponsor details"
                className="transition-transform hover:scale-[1.02] rounded-2xl"
              >
                <ElevenLabsBrandMark size="xs" variant="dark" />
              </Link>
            </div>
          </div>
        </div>

        {/* Mandatory Legal & Co-Branding Disclaimers */}
        <div className="pt-8 pb-20 md:pb-0 text-[11px] text-slate-400 leading-relaxed space-y-3">
          <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-700/50">
            <p className="text-slate-300">
              <strong className="text-purple-400 font-semibold">Official Independence Disclaimer:</strong>{' '}
              {EVENT_CONFIG.disclaimer.aws}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800 text-xs">
            <p className="text-center sm:text-left">© 2026–2027 KAIROS Hackathon. AWS Student Builder Group · SIST Chapter, Sathyabama Institute of Science and Technology.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-slate-400">
              <Link href="/rules" className="min-h-[44px] inline-flex items-center px-1 hover:text-white">IP &amp; Conduct</Link>
              <span aria-hidden="true" className="hidden sm:inline">|</span>
              <button type="button" onClick={handleOpenTerms} className="min-h-[44px] inline-flex items-center px-1 hover:text-white">
                Terms &amp; Policy
              </button>
              <span aria-hidden="true" className="hidden sm:inline">|</span>
              <a href="https://www.meetup.com/aws-sbg-at-sathyabama-inst-science-and-tech-chennai-campus/" target="_blank" rel="noopener noreferrer" className="min-h-[44px] inline-flex items-center px-1 hover:text-white">
                Official Meetup Chapter ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      {!onOpenTerms && (
        <TermsModal isOpen={internalTermsOpen} onClose={() => setInternalTermsOpen(false)} />
      )}
    </footer>
  );
};
