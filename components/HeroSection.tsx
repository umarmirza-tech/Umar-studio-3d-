'use client';

import { motion } from 'motion/react';
import { ArrowDownRight, MapPin, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/lib/site-config';
import HeroScene3D from './HeroScene3D';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#050507] pt-[96px] pb-16 sm:pt-[112px] lg:pb-24"
    >
      {/* Ambient architectural grid & subtle lighting washes */}
      <div
        aria-hidden="true"
        className="subtle-grid pointer-events-none absolute inset-0 opacity-[0.42] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-[#8B5CF6]/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-[440px] w-[440px] rounded-full bg-[#3B82F6]/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left Content Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.14em] text-[#C4B5FD] uppercase"
          >
            <span>Available for New Projects</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#A1A1AA] normal-case tracking-normal text-sm">
              <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" />
              {BRAND.location}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="animated-gradient-text font-[family-name:var(--font-outfit)] text-[clamp(3.2rem,8vw,6.2rem)] font-extrabold leading-[0.95] tracking-[-0.04em]"
          >
            {BRAND.websiteIdentity}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 font-[family-name:var(--font-outfit)] text-base font-semibold tracking-[0.22em] text-white/90 sm:text-lg"
          >
            {BRAND.heroMantra}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="text-balance mt-6 max-w-2xl text-xl font-medium leading-snug text-white sm:text-2xl"
          >
            &ldquo;{BRAND.tagline}&rdquo;
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#A1A1AA] sm:text-base"
          >
            {BRAND.heroSubtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 text-sm text-[#D4D4D8]/80"
          >
            Based in Saharanpur, Working All Over India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-7 py-3 text-sm font-semibold text-white shadow-[0_0_32px_-8px_rgba(139,92,246,0.75)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_40px_-6px_rgba(139,92,246,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>

            <a
              href="#portfolio"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-[#8B5CF6]/55 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] whitespace-nowrap"
            >
              See My Work
              <ArrowDownRight className="h-4 w-4 text-[#A78BFA]" />
            </a>
          </motion.div>
        </div>

        {/* Right 3D Sculpture Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 min-w-0 overflow-visible"
        >
          <HeroScene3D />
        </motion.div>
      </div>
    </section>
  );
}
