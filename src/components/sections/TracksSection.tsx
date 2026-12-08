'use client';

import React from 'react';
import { OpenInnovationShowcase } from '@/components/tracks/OpenInnovationShowcase';

export function TracksSection() {
  return (
    <section
      id="tracks"
      className="py-20 sm:py-24 bg-[#07070b]/92 border-t border-white/10 relative scroll-mt-[calc(6rem+env(safe-area-inset-top,0px))]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <OpenInnovationShowcase variant="home" />
      </div>
    </section>
  );
}
