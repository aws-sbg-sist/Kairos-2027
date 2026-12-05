'use client';

import React, { useState, useEffect } from 'react';
import { AwardsSection } from '@/components/sections/AwardsSection';
import { Footer } from '@/components/navigation/Footer';
import { TermsModal } from '@/components/modals/TermsModal';

export function HomeAwardsSection() {
  const [prizePoolConfirmed, setPrizePoolConfirmed] = useState(true);

  useEffect(() => {
    fetch('/api/v1/flags')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.success && typeof data.flags?.prizePoolConfirmed === 'boolean') {
          setPrizePoolConfirmed(data.flags.prizePoolConfirmed);
        }
      })
      .catch((err) => console.error('[FeatureFlags Fetch Error]:', err));
  }, []);

  return <AwardsSection prizePoolConfirmed={prizePoolConfirmed} />;
}

export function HomeFooterWithTerms() {
  const [termsModalOpen, setTermsModalOpen] = useState(false);

  return (
    <>
      <Footer onOpenTerms={() => setTermsModalOpen(true)} />
      <TermsModal isOpen={termsModalOpen} onClose={() => setTermsModalOpen(false)} />
    </>
  );
}
