'use client';

import { motion } from 'motion/react';
import { Check, MessageCircle } from 'lucide-react';
import { PRICING_PLANS, buildPackageWhatsAppUrl } from '@/lib/site-config';

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="relative border-t border-white/[0.06] bg-[#0B0B12] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3B82F6]/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#A78BFA] uppercase">
            Pricing
          </p>
          <h2 className="text-balance mt-3 font-[family-name:var(--font-outfit)] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
            Invest in Your Digital Growth
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#A1A1AA] sm:text-base">
            Transparent packages tailored for Indian businesses. Click any plan to discuss
            your project directly on WhatsApp.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING_PLANS.map((plan, idx) => (
            <motion.article
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex h-full flex-col rounded-2xl p-8 transition-all duration-200 ${
                plan.popular
                  ? 'border border-[#8B5CF6]/60 bg-gradient-to-b from-[#8B5CF6]/[0.12] via-[#10101D] to-[#0D0D17] shadow-[0_30px_80px_-30px_rgba(139,92,246,0.45)]'
                  : 'glass-panel glass-panel-hover'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono tabular-nums text-xs text-[#A1A1AA]">
                  Plan {plan.index}
                </span>
                {plan.popular && (
                  <span className="text-xs font-semibold tracking-[0.1em] text-[#C4B5FD] uppercase">
                    Most Popular
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-[family-name:var(--font-outfit)] text-2xl font-bold text-white">
                {plan.name}
              </h3>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-[family-name:var(--font-outfit)] tabular-nums text-4xl font-extrabold tracking-tight text-white sm:text-[42px]">
                  {plan.price}
                </span>
                <span className="text-xs text-[#A1A1AA]">one-time design</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                {plan.description}
              </p>

              <div className="mt-7 border-t border-white/[0.08] pt-6">
                <p className="text-xs font-semibold tracking-[0.08em] text-[#D4D4D8] uppercase">
                  Includes
                </p>
                <ul className="mt-4 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#E4E4E7]"
                    >
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          plan.popular ? 'text-[#A78BFA]' : 'text-[#3B82F6]'
                        }`}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-8">
                <a
                  href={buildPackageWhatsAppUrl(plan.name, plan.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white shadow-[0_0_28px_-6px_rgba(139,92,246,0.7)] hover:brightness-110'
                      : 'border border-white/15 bg-white/[0.04] text-white hover:border-[#8B5CF6]/55 hover:bg-white/[0.08]'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{plan.ctaLabel}</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
          Note: Domain registration, web hosting, payment gateway transaction fees, and
          any paid third-party subscriptions are charged separately where applicable.
        </p>
      </div>
    </section>
  );
}
