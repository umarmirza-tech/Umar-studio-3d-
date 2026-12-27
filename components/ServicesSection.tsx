'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Building2,
  Check,
  Clock,
  MessageCircle,
  ShoppingBag,
  X,
  Zap,
} from 'lucide-react';
import { SERVICES, type ServiceItem, buildServiceWhatsAppUrl } from '@/lib/site-config';

const SERVICE_ICONS: Record<ServiceItem['id'], React.ReactNode> = {
  business: (
    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-gradient-to-br from-[#8B5CF6]/25 via-[#181829] to-[#3B82F6]/20 shadow-[0_14px_30px_-10px_rgba(139,92,246,0.5),inset_0_1px_0_rgba(255,255,255,0.22)]">
      <Building2 className="h-6 w-6 text-[#DDD6FE]" strokeWidth={1.75} />
    </div>
  ),
  ecommerce: (
    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#3B82F6]/35 bg-gradient-to-br from-[#3B82F6]/25 via-[#13182B] to-[#8B5CF6]/20 shadow-[0_14px_30px_-10px_rgba(59,130,246,0.5),inset_0_1px_0_rgba(255,255,255,0.22)]">
      <ShoppingBag className="h-6 w-6 text-[#BFDBFE]" strokeWidth={1.75} />
    </div>
  ),
  landing: (
    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-[#8B5CF6]/30 via-[#1C1630] to-[#3B82F6]/30 shadow-[0_14px_30px_-10px_rgba(139,92,246,0.45),inset_0_1px_0_rgba(255,255,255,0.22)]">
      <Zap className="h-6 w-6 text-white" strokeWidth={1.75} />
    </div>
  ),
};

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedService]);

  return (
    <section
      id="services"
      className="relative border-t border-white/[0.06] bg-[#050507] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/8 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#A78BFA] uppercase">
            Services
          </p>
          <h2 className="text-balance mt-3 font-[family-name:var(--font-outfit)] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
            What I Can Build for You
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#A1A1AA] sm:text-base">
            Focused web design solutions built for clarity, mobile performance, and
            direct customer enquiries across India.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.48, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel glass-panel-hover group flex h-full flex-col rounded-2xl p-8"
            >
              <div className="flex items-start justify-between gap-4">
                {SERVICE_ICONS[service.id]}
                <span className="font-mono tabular-nums text-xs font-medium text-[#A1A1AA]">
                  {service.index}
                </span>
              </div>

              <h3 className="mt-7 font-[family-name:var(--font-outfit)] text-2xl font-bold tracking-tight text-white">
                {service.title}
              </h3>

              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                {service.description}
              </p>

              <div className="mt-7 border-t border-white/[0.08] pt-6">
                <p className="text-xs font-semibold tracking-[0.08em] text-[#D4D4D8] uppercase">
                  {service.listLabel}
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#D4D4D8]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#8B5CF6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-8">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-white/12 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:border-[#8B5CF6]/55 hover:bg-[#8B5CF6]/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4 text-[#A78BFA] transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0B0B12] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-4">
                {SERVICE_ICONS[selectedService.id]}
                <div>
                  <p className="font-mono text-xs text-[#A78BFA]">
                    Service {selectedService.index}
                  </p>
                  <h3
                    id="service-modal-title"
                    className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-white"
                  >
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-[15px] leading-relaxed text-[#D4D4D8]">
                {selectedService.bestOutcome}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 border-y border-white/[0.08] py-4 text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2 text-[#D4D4D8]">
                  <Clock className="h-4 w-4 text-[#3B82F6]" />
                  <span>Typical delivery: {selectedService.estimatedDays}</span>
                </div>
                <div className="text-[#D4D4D8]">
                  <span className="text-[#A1A1AA]">Starting with: </span>
                  <span className="font-medium text-white">
                    {selectedService.suggestedPlan}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold tracking-[0.08em] text-[#A1A1AA] uppercase">
                  What&apos;s Included
                </p>
                <ul className="mt-3 space-y-2.5">
                  {selectedService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D4D4D8]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildServiceWhatsAppUrl(selectedService.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(139,92,246,0.65)] transition-all hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  Discuss on WhatsApp
                </a>
                <a
                  href="#pricing"
                  onClick={() => setSelectedService(null)}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.08]"
                >
                  View Pricing
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
