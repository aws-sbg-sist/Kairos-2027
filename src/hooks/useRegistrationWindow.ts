'use client';

import { useState, useEffect } from 'react';
import { EVENT_CONFIG, getIndividualRegistrationStatus } from '@/lib/config';

/**
 * Shared hook synchronizing client components with the 12:00 AM IST midnight
 * individual registration unlock window.
 */
export function useRegistrationWindow() {
  const [isOpen, setIsOpen] = useState<boolean>(() => getIndividualRegistrationStatus().isOpen);
  const [opensAt, setOpensAt] = useState<string>(() => getIndividualRegistrationStatus().opensAt);

  useEffect(() => {
    let active = true;
    let offsetMs = 0;

    fetch('/api/v1/flags', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.individualRegistration) return;
        const info = data.individualRegistration;
        if (typeof info.serverNowMs === 'number') {
          offsetMs = info.serverNowMs - Date.now();
        }
        if (info.opensAt) setOpensAt(info.opensAt);
        setIsOpen(Boolean(info.isOpen));
      })
      .catch(() => {
        // Fallback to local config time check
      });

    const timer = setInterval(() => {
      const targetMs = new Date(opensAt || EVENT_CONFIG.dates.individualRegistrationOpensAt).getTime();
      if (!isNaN(targetMs) && Date.now() + offsetMs >= targetMs) {
        setIsOpen(true);
      }
    }, 1000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [opensAt]);

  return { isOpen, opensAt };
}
