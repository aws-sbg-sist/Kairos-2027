'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight, Clock } from 'lucide-react';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';
import { useRegistrationWindow } from '@/hooks/useRegistrationWindow';

interface NavLinkItem {
  label: string;
  href: string;
  badge?: string;
}

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { isOpen: regOpen } = useRegistrationWindow();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    let lastScrolled = window.scrollY > 20;
    setScrolled(lastScrolled);
    const handleScroll = () => {
      const next = window.scrollY > 20;
      if (next !== lastScrolled) {
        lastScrolled = next;
        setScrolled(next);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll and support Escape dismissal when mobile menu is open
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks: NavLinkItem[] = [
    { label: 'Open Innovation', href: '/tracks' },
    { label: 'Schedule', href: '/schedule' },
    { label: 'Venue', href: '/venue' },
    { label: 'Updates', href: '/updates' },
    { label: 'Sponsors', href: '/sponsors' },
    { label: 'Rules', href: '/rules' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[70] pointer-events-auto transition-all duration-300 ${scrolled
          ? 'bg-gradient-to-b from-[#0e081d]/92 via-[#06040b]/94 to-[#040308]/95 backdrop-blur-2xl backdrop-saturate-150 border-b border-purple-400/25 pt-[calc(0.625rem+env(safe-area-inset-top,0px))] pb-2.5 sm:pt-[calc(0.75rem+env(safe-area-inset-top,0px))] sm:pb-3 shadow-[0_12px_36px_rgba(2,1,8,0.92),inset_0_1px_0_rgba(255,255,255,0.06)]'
          : 'bg-gradient-to-b from-[#0c0718]/85 to-[#06040b]/85 backdrop-blur-xl backdrop-saturate-150 border-b border-purple-500/15 pt-[calc(0.75rem+env(safe-area-inset-top,0px))] pb-3 sm:pt-[calc(0.875rem+env(safe-area-inset-top,0px))] sm:pb-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo & Chapter Lockup */}
          <Link
            href="/"
            data-cursor-label="HOME"
            onClick={() => {
              sound?.playClick();
              haptics?.light();
            }}
            className="min-h-[44px] flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-lg py-1 pr-1 sm:p-1"
          >
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0">
              <Image
                src="/assets/kairos-hourglass.png"
                alt="KAIROS 2027 Logo"
                fill
                sizes="36px"
                className="object-contain group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-black text-base sm:text-lg leading-none tracking-wider text-white group-hover:text-purple-300 transition-colors">
                  KAIROS
                </span>
                <span className="text-[11px] leading-none font-mono font-bold px-2 py-1 rounded bg-purple-950/60 text-purple-300 border border-purple-500/40 group-hover:border-purple-400/70 transition-colors">
                  2027
                </span>
              </div>
              <span className="text-[11px] text-slate-300 font-medium hidden sm:inline-block whitespace-nowrap mt-0.5">
                AWS Student Builder Group · SIST
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links with Fluid Sliding Highlight Pill */}
          <nav
            onMouseLeave={() => setHoveredHref(null)}
            className="hidden lg:flex items-center gap-1 xl:gap-1.5 text-sm font-medium text-slate-200 p-1 rounded-xl bg-white/[0.02] border border-white/[0.06]"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname?.startsWith(`${link.href}/`);
              const isHovered = hoveredHref === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onMouseEnter={() => {
                    sound?.playHover();
                    setHoveredHref(link.href);
                  }}
                  onClick={() => {
                    sound?.playClick();
                    haptics?.light();
                  }}
                  className={`px-3 py-1.5 rounded-lg transition-colors relative whitespace-nowrap flex-shrink-0 ${isActive ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-purple-950/80 border border-purple-500/45 shadow-sm shadow-purple-900/40 -z-10"
                    />
                  )}
                  {!isActive && isHovered && (
                    <motion.span
                      layoutId="navbar-hover-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white/[0.07] -z-10"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary Action Buttons */}
          <div className="hidden lg:flex items-center gap-2.5 flex-shrink-0">
            <Link
              href="/register"
              data-cursor-label={regOpen ? 'REGISTER' : '12 AM IST'}
              onClick={() => {
                sound?.playClick();
                haptics?.medium();
              }}
              className="relative group px-4 py-2 rounded-lg text-xs font-bold text-white btn-primary-themed shadow-md shadow-purple-900/40 transition-transform active:scale-[0.96] flex items-center gap-1.5 whitespace-nowrap shine-hover"
            >
              <span>{regOpen ? 'Register Interest' : 'Opens 12 AM IST'}</span>
              {regOpen ? (
                <ArrowUpRight className="w-3.5 h-3.5 text-purple-100" />
              ) : (
                <Clock className="w-3.5 h-3.5 text-purple-200" />
              )}
            </Link>
          </div>

          {/* Mobile Menu Button & Quick CTA */}
          <div className="lg:hidden flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href="/register"
              onClick={() => {
                sound?.playClick();
                haptics?.medium();
              }}
              className="min-h-[44px] px-3.5 py-2 inline-flex items-center justify-center gap-1.5 rounded-xl text-xs font-bold btn-primary-themed text-white shadow-sm whitespace-nowrap active:scale-[0.96] shine-hover"
            >
              {!regOpen && <Clock className="w-3.5 h-3.5 text-purple-200" />}
              <span>{regOpen ? 'Register' : '12 AM IST'}</span>
              {regOpen && <ArrowUpRight className="w-3.5 h-3.5 text-purple-100" />}
            </Link>
            <button
              onClick={() => {
                sound?.playClick();
                haptics?.light();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="-mr-2 min-h-[44px] min-w-[44px] flex items-center justify-center p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 active:scale-[0.96] transition-transform"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer with Staggered Entrance & Backdrop Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[-1]"
                aria-hidden="true"
              />

              <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className="lg:hidden mt-3 p-4 rounded-2xl glass-panel border border-purple-500/35 space-y-3 bg-[#140f20] max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain shadow-2xl shadow-black"
              >
                <div className="grid grid-cols-2 gap-2 pb-3 border-b border-white/10">
                  {navLinks.map((link, idx) => {
                    const isActive = pathname === link.href || pathname?.startsWith(`${link.href}/`);
                    return (
                      <motion.div
                        key={link.label}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.025, duration: 0.2 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => {
                            sound?.playClick();
                            haptics?.light();
                            setMobileMenuOpen(false);
                          }}
                          className={`min-h-[44px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-between transition-colors active:scale-[0.96] ${isActive
                              ? 'bg-purple-950/75 text-white font-semibold border border-purple-500/50 shadow-sm shadow-purple-900/40'
                              : 'text-slate-200 bg-white/[0.03] border border-white/5 hover:text-white hover:bg-white/[0.07]'
                            }`}
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className={`w-3.5 h-3.5 ${isActive ? 'text-purple-400' : 'text-slate-500'}`} />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="pt-1">
                  <Link
                    href="/register"
                    onClick={() => {
                      sound?.playClick();
                      haptics?.medium();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full min-h-[46px] flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold btn-primary-themed text-white active:scale-[0.96] transition shadow-md shadow-purple-900/35 shine-hover text-xs sm:text-sm"
                  >
                    {regOpen ? (
                      <ArrowUpRight className="w-3.5 h-3.5 text-purple-100" />
                    ) : (
                      <Clock className="w-3.5 h-3.5 text-purple-200" />
                    )}
                    <span>{regOpen ? 'Register Your Interest' : 'Opens 12 AM IST'}</span>
                  </Link>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Live Neon Scroll Telemetry Progress Bar */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-cyber-magenta via-cyber-purple to-sky-400 pointer-events-none"
          style={{ scaleX }}
        />
      )}
    </header>
  );
};
