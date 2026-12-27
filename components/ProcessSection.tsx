'use client';

import { motion } from 'motion/react';
import { Code2, Globe, MessageSquareText, Palette } from 'lucide-react';
import { PROCESS_STEPS } from '@/lib/site-config';

const STEP_ICONS = [MessageSquareText, Palette, Code2, Globe];

export default function ProcessSection() {
  return (
    <section className="relative border-t border-white/[0.06] bg-[#050507] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#A78BFA] uppercase">
            Work Process
          </p>
          <h2 className="text-balance mt-3 font-[family-name:var(--font-outfit)] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
            From Idea to Live Website
          </h2>
        </motion.div>

        <div className="relative mt-16">
          {/* Connecting Glowing Line (Desktop Horizontal) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[27px] hidden h-[2px] bg-white/[0.08] lg:block"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#3B82F6]"
            />
          </div>

          {/* Connecting Glowing Line (Mobile Vertical) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-[27px] top-6 w-[2px] bg-gradient-to-b from-[#8B5CF6] via-[#6366F1] to-[#3B82F6]/40 lg:hidden"
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[idx];
              return (
                <motion.div
                  key={step.index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative flex items-start gap-5 lg:flex-col lg:gap-6"
                >
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#8B5CF6]/45 bg-[#0D0D17] text-[#DDD6FE] shadow-[0_0_28px_-8px_rgba(139,92,246,0.65)]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>

                  <div>
                    <p className="font-mono tabular-nums text-xs font-medium tracking-[0.12em] text-[#A78BFA] uppercase">
                      Step {step.index}
                    </p>
                    <h3 className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
