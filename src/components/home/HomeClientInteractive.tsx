'use client';

import React, { useState } from 'react';
import { AwardsSection } from '@/components/sections/AwardsSection';
import { Footer } from '@/components/navigation/Footer';
import { TermsModal } from '@/components/modals/TermsModal';
import { useRegistrationWindow } from '@/hooks/useRegistrationWindow';

export function HomeAwardsSection() {
  const { prizePoolConfirmed } = useRegistrationWindow();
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
