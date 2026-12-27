'use client';

import { motion } from 'motion/react';
import { Headphones, MapPin, Rocket, Smartphone } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '@/lib/site-config';

const WHY_ICONS = [Rocket, Smartphone, MapPin, Headphones];

export default function WhyChooseSection() {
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
            Why Choose Us
          </p>
          <h2 className="text-balance mt-3 font-[family-name:var(--font-outfit)] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
            Why Businesses Choose UMAR STUDIO
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = WHY_ICONS[idx];
            return (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel glass-panel-hover group rounded-2xl p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-gradient-to-br from-[#8B5CF6]/20 to-[#3B82F6]/15 text-[#DDD6FE] transition-colors group-hover:border-[#8B5CF6]/50 group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <span className="font-mono tabular-nums text-xs text-[#A1A1AA]">
                    {item.index}
                  </span>
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-outfit)] text-xl font-bold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
