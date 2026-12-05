import React from 'react';
import { Navbar } from '@/components/navigation/Navbar';
import { HeroSection } from '@/components/hero/HeroSection';
import { DualPhasePipelineVisualizer } from '@/components/sections/DualPhasePipelineVisualizer';
import { MissionSection } from '@/components/sections/MissionSection';
import { TracksSection } from '@/components/sections/TracksSection';
import { MentorsAndPartnersSection } from '@/components/sections/MentorsAndPartnersSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { FinalCTASection } from '@/components/sections/FinalCTASection';
import { HomeAwardsSection, HomeFooterWithTerms } from '@/components/home/HomeClientInteractive';
import { Marquee } from '@/components/animation/Marquee';
import { FAQS } from '@/lib/config';

export default function HomePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.slice(0, 6).map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-aws-snow relative overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />

      <main id="main-content" className="flex-grow">
        <HeroSection />

        {/* Live Hackathon Telemetry Ticker */}
        <div className="relative border-y border-white/10 bg-[#07070c]/75 backdrop-blur-md py-3 overflow-hidden select-none neon-section-divider">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"
          />
          <Marquee speed={30} pauseOnHover={true}>
            {[
              { tag: 'ONLINE ROUND', val: 'Submit Architecture Blueprint', dot: 'bg-emerald-400' },
              { tag: 'HONORS', val: 'National Trophies & Citations of Merit', dot: 'bg-amber-400' },
              { tag: 'BUILD CLOCK', val: '48 Hours Non-Stop On-Campus', dot: 'bg-cyber-magenta' },
              { tag: 'TRACKS', val: '5 Technical Tracks · 15 Problems', dot: 'bg-sky-400' },
              { tag: 'TEAM SIZE', val: '3–5 Builders per Team (Top 75 Finalists)', dot: 'bg-purple-400' },
              { tag: 'OWNERSHIP', val: '100% Student IP · Zero Equity', dot: 'bg-emerald-400' },
            ].map((item) => (
              <div
                key={item.tag}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 hover:border-purple-400/50 transition-colors text-[11px] font-mono shrink-0"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />
                <span className="text-purple-300 font-bold tracking-wider">{item.tag}</span>
                <span className="text-slate-500">·</span>
                <span className="text-slate-200">{item.val}</span>
              </div>
            ))}
          </Marquee>
        </div>

        <DualPhasePipelineVisualizer />
        <MissionSection />
        <TracksSection />
        <HomeAwardsSection />
        <MentorsAndPartnersSection />
        <FAQSection />
        <FinalCTASection />
      </main>

      <HomeFooterWithTerms />
    </div>
  );
}
