'use client';

import { useState, useEffect } from 'react';
import { EVENT_CONFIG, getIndividualRegistrationStatus } from '@/lib/config';

interface SharedFlagsSnapshot {
  isOpen: boolean;
  opensAt: string;
  serverOffsetMs: number;
  prizePoolConfirmed: boolean;
  registrationDeadline: string;
}

const initialReg = getIndividualRegistrationStatus();
let sharedState: SharedFlagsSnapshot = {
  isOpen: initialReg.isOpen,
  opensAt: initialReg.opensAt,
  serverOffsetMs: 0,
  prizePoolConfirmed: true,
  registrationDeadline: EVENT_CONFIG.dates.onlineRoundDeadline,
};

let fetchPromise: Promise<void> | null = null;
let sharedTimer: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

function ensureSharedSync() {
  if (typeof window === 'undefined') return;

  if (!fetchPromise) {
    fetchPromise = fetch('/api/v1/flags')
      .then(async (res) => {
        if (!res.ok) return;
        const data = await res.json().catch(() => null);
        if (!data) return;
        const next = { ...sharedState };
        if (data.individualRegistration) {
          const info = data.individualRegistration;
          if (typeof info.serverNowMs === 'number') {
            const ageSec = Number(res.headers.get('age') || 0);
            const adjustedNow =
              info.serverNowMs + (Number.isFinite(ageSec) && ageSec > 0 ? ageSec * 1000 : 0);
            const rawOffset = adjustedNow - Date.now();
            next.serverOffsetMs = Math.abs(rawOffset) > 30_000 ? rawOffset : 0;
          }
          if (info.opensAt) next.opensAt = info.opensAt;
          next.isOpen = Boolean(info.isOpen);
        }
        if (data.flags) {
          if (typeof data.flags.prizePoolConfirmed === 'boolean') {
            next.prizePoolConfirmed = data.flags.prizePoolConfirmed;
          }
          if (typeof data.flags.registrationDeadline === 'string') {
            next.registrationDeadline = data.flags.registrationDeadline;
          }
        }
        sharedState = next;
        notifyListeners();
      })
      .catch(() => {
        // Fallback to local config time check
      });
  }

  if (!sharedTimer && !sharedState.isOpen) {
    sharedTimer = setInterval(() => {
      const targetMs = new Date(
        sharedState.opensAt || EVENT_CONFIG.dates.individualRegistrationOpensAt
      ).getTime();
      if (!isNaN(targetMs) && Date.now() + sharedState.serverOffsetMs >= targetMs) {
        sharedState = { ...sharedState, isOpen: true };
        if (sharedTimer) {
          clearInterval(sharedTimer);
          sharedTimer = null;
        }
        notifyListeners();
      }
    }, 1000);
  }
}

/**
 * Shared singleton hook synchronizing client components with the midnight
 * registration window and feature flags via a single deduplicated request.
 */
export function useRegistrationWindow() {
  const [snapshot, setSnapshot] = useState<SharedFlagsSnapshot>(() => sharedState);

  useEffect(() => {
    const update = () => setSnapshot({ ...sharedState });
    listeners.add(update);
    ensureSharedSync();
    update();

    return () => {
      listeners.delete(update);
      if (listeners.size === 0 && sharedTimer) {
        clearInterval(sharedTimer);
        sharedTimer = null;
      }
    };
  }, []);

  return snapshot;
}
