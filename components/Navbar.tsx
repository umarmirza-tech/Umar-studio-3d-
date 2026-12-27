'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Hexagon, Mail, Menu, MessageCircle, X } from 'lucide-react';
import { BRAND, NAV_LINKS, buildWhatsAppUrl } from '@/lib/site-config';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#050507]/85 backdrop-blur-md'
            : 'border-b border-transparent bg-[#050507]/35 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-md"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-gradient-to-br from-[#8B5CF6]/25 to-[#3B82F6]/20 transition-colors group-hover:border-[#8B5CF6]/60">
              <Hexagon className="h-4 w-4 text-white" strokeWidth={2} />
            </span>
            <span className="font-[family-name:var(--font-outfit)] text-[17px] font-bold tracking-[0.04em] text-white">
              {BRAND.logoMark}
            </span>
          </a>

          {/* Zone 2: Primary Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative whitespace-nowrap shrink-0 text-sm font-medium text-[#A1A1AA] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-sm py-1 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-gradient-to-r after:from-[#8B5CF6] after:to-[#3B82F6] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden whitespace-nowrap shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(139,92,246,0.7)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_32px_-4px_rgba(139,92,246,0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:inline-flex"
            >
              Let&apos;s Talk
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#050507]/95 pt-[72px] backdrop-blur-xl lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full flex-col justify-between px-6 py-8"
            >
              <nav className="flex flex-col divide-y divide-white/[0.07]">
                {NAV_LINKS.map((link, idx) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    className="flex min-h-[56px] items-center justify-between py-3 font-[family-name:var(--font-outfit)] text-2xl font-semibold text-white transition-colors hover:text-[#A78BFA]"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-[#A1A1AA]">
                      0{idx + 1}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="space-y-4 border-t border-white/10 pt-6">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleNavClick}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(139,92,246,0.65)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>

                <a
                  href={BRAND.mailtoUrl}
                  onClick={handleNavClick}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 py-2.5 text-sm text-[#D4D4D8] transition-colors hover:border-white/25 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#A78BFA]" />
                  {BRAND.email}
                </a>

                <p className="text-center text-xs text-[#A1A1AA]">
                  {BRAND.location} · {BRAND.workingArea}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
