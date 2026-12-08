'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, X, Volume2, Layers, Calendar, ArrowRight, MapPin, Bell } from 'lucide-react';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

const SHORTCUTS_STORAGE_KEY = 'kairos_single_key_shortcuts_enabled';

export const KeyboardShortcutsModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [singleKeyEnabled, setSingleKeyEnabled] = useState(true);
  const router = useRouter();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SHORTCUTS_STORAGE_KEY);
      if (saved === 'false') {
        setSingleKeyEnabled(false);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleSingleKeyMode = useCallback(() => {
    setSingleKeyEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SHORTCUTS_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handleToggle = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        previousFocusRef.current = document.activeElement as HTMLElement | null;
        sound?.playClick();
        haptics?.light();
      }
      return next;
    });
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => {
      previousFocusRef.current?.focus();
    }, 0);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleTrap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute('disabled'));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleTrap);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleTrap);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (isInput) return;

      // Alt+/ or '?' (when single-key shortcuts are enabled) toggles the shortcuts menu
      if ((e.key === '?' && singleKeyEnabled) || (e.altKey && e.key === '/')) {
        e.preventDefault();
        handleToggle();
        return;
      }

      if (isOpen && e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }

      // WCAG 2.2 SC 2.1.4: Honor disable toggle OR require Alt modifier when disabled
      const canTriggerNavigation =
        !isOpen &&
        !e.metaKey &&
        !e.ctrlKey &&
        ((singleKeyEnabled && !e.altKey) || (!singleKeyEnabled && e.altKey));

      if (canTriggerNavigation) {
        const lower = e.key.toLowerCase();
        if (lower === 'm') {
          e.preventDefault();
          sound?.toggle();
          haptics?.medium();
        } else if (lower === 'r') {
          e.preventDefault();
          router.push('/register');
        } else if (lower === 's') {
          e.preventDefault();
          router.push('/schedule');
        } else if (lower === 'k') {
          e.preventDefault();
          router.push('/tracks');
        } else if (lower === 'v') {
          e.preventDefault();
          router.push('/venue');
        } else if (lower === 'u') {
          e.preventDefault();
          router.push('/updates');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, singleKeyEnabled, handleToggle, close, router]);

  const prefix = singleKeyEnabled ? '' : 'Alt+';
  const shortcuts = [
    { key: singleKeyEnabled ? '?' : 'Alt+/', label: 'Open or close shortcuts menu', icon: Command },
    { key: `${prefix}M`, label: 'Toggle UI sound effects', icon: Volume2 },
    { key: `${prefix}R`, label: 'Register Your Interest', icon: ArrowRight },
    { key: `${prefix}K`, label: 'Go to Open Innovation (Software & Hardware)', icon: Layers },
    { key: `${prefix}S`, label: 'Go to 48-Hour Schedule', icon: Calendar },
    { key: `${prefix}V`, label: 'Go to Chennai Venue Guide', icon: MapPin },
    { key: `${prefix}U`, label: 'Go to Updates & Roadmap', icon: Bell },
    { key: 'Esc', label: 'Dismiss active dialog', icon: X },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="shortcuts-dialog-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={close}
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="cyber-beam-border relative w-full max-w-lg rounded-2xl bg-aws-card/95 border border-purple-500/40 p-6 shadow-2xl shadow-purple-950/60 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-purple-500/20">
              <div className="flex items-center gap-2 text-white">
                <div className="w-8 h-8 rounded-lg bg-purple-950/80 border border-purple-500/40 flex items-center justify-center text-purple-400">
                  <Command className="w-4 h-4" />
                </div>
                <div>
                  <h2 id="shortcuts-dialog-title" className="text-base font-bold font-display text-white">
                    Keyboard Shortcuts
                  </h2>
                  <p className="text-[11px] font-mono text-purple-300">
                    Quick page navigation
                  </p>
                </div>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={close}
                aria-label="Close shortcuts dialog"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition border border-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {shortcuts.map(({ key, label, icon: Icon }) => (
                <div
                  key={key}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 border border-white/5 hover:border-purple-500/35 transition text-xs font-mono"
                >
                  <div className="flex items-center gap-2 text-slate-300 truncate">
                    <Icon className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span className="truncate">{label}</span>
                  </div>
                  <kbd className="px-2 py-0.5 rounded bg-purple-950/70 border border-purple-500/40 text-purple-300 font-bold text-[11px] shadow-sm shrink-0 ml-2">
                    {key}
                  </kbd>
                </div>
              ))}
            </div>

            <div className="pt-2 text-center text-[11px] font-mono text-slate-400 border-t border-white/5 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                role="switch"
                aria-checked={singleKeyEnabled}
                onClick={toggleSingleKeyMode}
                className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-400"
              >
                Single-key mode: {singleKeyEnabled ? 'On (click to require Alt+)' : 'Off (Alt+ active)'}
              </button>
              <span className="text-purple-400">Esc to Exit</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
