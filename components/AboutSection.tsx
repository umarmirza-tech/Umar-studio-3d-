'use client';

import { motion } from 'motion/react';
import { Code2, Compass, Layers, MapPin, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/lib/site-config';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.06] bg-[#0B0B12] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Abstract 3D Geometric Profile Visual (Placeholder — Ready for Real Photo) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="glass-panel relative flex aspect-[4/5] w-full flex-col items-center justify-between overflow-hidden rounded-3xl p-8">
            <div
              aria-hidden="true"
              className="subtle-grid pointer-events-none absolute inset-0 opacity-45"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#8B5CF6]/25 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-12 h-64 w-64 rounded-full bg-[#3B82F6]/25 blur-[90px]"
            />

            <div className="relative z-10 flex w-full items-center justify-between text-xs text-[#A1A1AA]">
              <span className="font-mono uppercase tracking-[0.14em] text-[#C4B5FD]">
                {BRAND.studioName}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" />
                {BRAND.shortLocation}
              </span>
            </div>

            {/* Layered 3D Abstract Monogram Visual */}
            <div
              aria-hidden="true"
              className="relative z-10 my-6 flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64"
            >
              <div className="absolute inset-0 rotate-12 rounded-[36px] border border-[#8B5CF6]/35 bg-gradient-to-br from-[#8B5CF6]/15 to-transparent shadow-[0_24px_60px_-20px_rgba(139,92,246,0.45)]" />
              <div className="absolute inset-4 -rotate-6 rounded-[32px] border border-[#3B82F6]/35 bg-gradient-to-tr from-[#3B82F6]/15 via-white/[0.03] to-[#8B5CF6]/20" />
              <div className="relative flex h-36 w-36 flex-col items-center justify-center rounded-3xl border border-white/20 bg-gradient-to-br from-[#19142B] via-[#111324] to-[#0E1629] shadow-[0_24px_50px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.2)]">
                <span className="animated-gradient-text font-[family-name:var(--font-outfit)] text-5xl font-extrabold tracking-tight">
                  MU
                </span>
              </div>
              <div className="absolute -right-2 top-8 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#12121F] text-[#C4B5FD] shadow-lg">
                <Code2 className="h-4 w-4" />
              </div>
              <div className="absolute -left-2 bottom-8 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#12121F] text-[#93C5FD] shadow-lg">
                <Layers className="h-4 w-4" />
              </div>
              <div className="absolute bottom-0 right-10 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#12121F] text-white/85 shadow-lg">
                <Compass className="h-4 w-4" />
              </div>
            </div>

            <div className="relative z-10 w-full border-t border-white/10 pt-5 text-center">
              <p className="font-[family-name:var(--font-outfit)] text-xl font-bold text-white">
                {BRAND.ownerName}
              </p>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                Freelance Web Designer · Hindi &amp; English Support
              </p>
            </div>
          </div>
        </motion.div>

        {/* Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#A78BFA] uppercase">
            About Me
          </p>
          <h2 className="text-balance mt-3 font-[family-name:var(--font-outfit)] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
            The Person Behind UMAR STUDIO
          </h2>

          <p className="mt-3 font-[family-name:var(--font-outfit)] text-lg font-semibold text-[#C4B5FD]">
            {BRAND.ownerName}
          </p>

          <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#D4D4D8] sm:text-base">
            <p>
              I&apos;m a freelance web designer based in Saharanpur, India. I love
              creating modern, professional, and user-friendly websites that help
              businesses grow online.
            </p>
            <p>
              My goal is simple: build websites that don&apos;t just look beautiful but
              also help businesses connect with customers and generate enquiries.
            </p>
            <p>
              Whether you&apos;re a small business owner, entrepreneur, or growing brand,
              let&apos;s create something amazing together.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppUrl(
                "Hello Umar! I read your story on UMAR STUDIO and I'd love to discuss a website for my business."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-7 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(139,92,246,0.65)] transition-all hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" />
              Talk Directly With Me
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-[#8B5CF6]/55 hover:bg-white/[0.07]"
            >
              Send Project Brief
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
