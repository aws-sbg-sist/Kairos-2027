'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, X, Volume2, Layers, Calendar, ArrowRight, MapPin, Bell } from 'lucide-react';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

export const KeyboardShortcutsModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleToggle = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        sound?.playClick();
        haptics?.light();
      }
      return next;
    });
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable;

      if (isInput) return;

      // '?' opens shortcuts modal
      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        handleToggle();
        return;
      }

      // If modal is open, Escape closes it
      if (isOpen && e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }

      // Quick key actions if no modal is trapping
      if (!isOpen && !e.metaKey && !e.ctrlKey && !e.altKey) {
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
  }, [isOpen, handleToggle, close, router]);

  const shortcuts = [
    { key: '?', label: 'Open or close shortcuts menu', icon: Command },
    { key: 'M', label: 'Toggle UI sound effects', icon: Volume2 },
    { key: 'R', label: 'Go to Registration', icon: ArrowRight },
    { key: 'K', label: 'Go to 5 Hackathon Tracks', icon: Layers },
    { key: 'S', label: 'Go to 48-Hour Schedule', icon: Calendar },
    { key: 'V', label: 'Go to Chennai Venue Guide', icon: MapPin },
    { key: 'U', label: 'Go to Updates & Roadmap', icon: Bell },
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
                onClick={close}
                aria-label="Close shortcuts dialog"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition border border-white/10"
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

            <div className="pt-2 text-center text-[11px] font-mono text-slate-400 border-t border-white/5 flex items-center justify-between">
              <span>Press any key above to trigger instantly</span>
              <span className="text-purple-400">Esc to Exit</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
