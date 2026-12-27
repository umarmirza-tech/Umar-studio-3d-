'use client';

import { motion } from 'motion/react';
import { TRUST_STATS } from '@/lib/site-config';

export default function TrustSection() {
  return (
    <section className="relative border-t border-white/[0.06] bg-[#0B0B12] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="text-balance font-[family-name:var(--font-outfit)] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
              Your Business Deserves a Better Website.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl text-[15px] leading-relaxed text-[#A1A1AA] sm:text-base lg:col-span-5"
          >
            Your website is more than just an online presence. It&apos;s your digital
            showroom, your first impression, and your opportunity to turn visitors into
            customers.
          </motion.p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TRUST_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel glass-panel-hover rounded-2xl p-7"
            >
              <p className="font-[family-name:var(--font-outfit)] tabular-nums text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-base font-semibold text-[#C4B5FD]">
                {stat.label}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
