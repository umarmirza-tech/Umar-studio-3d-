'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  BRAND,
  PROJECT_BUDGETS,
  WEBSITE_TYPES,
  buildWhatsAppUrl,
} from '@/lib/site-config';

interface FormState {
  fullName: string;
  businessName: string;
  whatsappNumber: string;
  websiteType: string;
  budget: string;
  details: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_STATE: FormState = {
  fullName: '',
  businessName: '',
  whatsappNumber: '',
  websiteType: WEBSITE_TYPES[0],
  budget: PROJECT_BUDGETS[0],
  details: '',
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!values.businessName.trim()) {
      next.businessName = 'Please enter your business or brand name.';
    }
    const digits = values.whatsappNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.whatsappNumber = 'Enter a valid 10-digit WhatsApp number.';
    }
    if (!values.websiteType) {
      next.websiteType = 'Please select a website type.';
    }
    if (!values.budget) {
      next.budget = 'Please choose an estimated budget.';
    }
    if (!values.details.trim() || values.details.trim().length < 10) {
      next.details = 'Share at least a short sentence about your project.';
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (readyUrl) setReadyUrl(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setReadyUrl(null);
      return;
    }

    const message = [
      'Hello Umar! I submitted a website enquiry on UMAR STUDIO:',
      '',
      `Name: ${form.fullName.trim()}`,
      `Business: ${form.businessName.trim()}`,
      `WhatsApp: ${form.whatsappNumber.trim()}`,
      `Website Type: ${form.websiteType}`,
      `Budget: ${form.budget}`,
      `Project Details: ${form.details.trim()}`,
    ].join('\n');

    const url = buildWhatsAppUrl(message);
    setReadyUrl(url);

    // Open WhatsApp cleanly in a new tab using anchor click (avoids popup blockers & window.open)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const inputBase =
    'mt-2 w-full rounded-xl border bg-[#07070D] px-4 py-3 text-sm text-white placeholder-[#71717A] transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/70';

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] bg-[#050507] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-[420px] w-[520px] rounded-full bg-[#8B5CF6]/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-[340px] w-[480px] rounded-full bg-[#3B82F6]/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left CTA & Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#A78BFA] uppercase">
                Contact
              </p>
              <h2 className="text-balance mt-3 font-[family-name:var(--font-outfit)] text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
                Let&apos;s Build Your Website.
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#A1A1AA] sm:text-base">
                Have a business idea? Let&apos;s turn it into a beautiful online
                experience.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_-6px_rgba(139,92,246,0.75)] transition-all hover:brightness-110 whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <a
                  href="#portfolio"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#8B5CF6]/55 hover:bg-white/[0.08] whitespace-nowrap"
                >
                  Explore My Work
                  <ArrowRight className="h-4 w-4 text-[#A78BFA]" />
                </a>
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="mt-10 space-y-4 border-t border-white/10 pt-8">
              <div>
                <p className="font-[family-name:var(--font-outfit)] text-lg font-bold text-white">
                  {BRAND.ownerName}
                </p>
                <p className="text-sm text-[#A1A1AA]">{BRAND.studioName}</p>
              </div>

              <div className="space-y-3 text-sm">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white transition-colors hover:text-[#C4B5FD]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-xs text-[#A1A1AA]">
                      WhatsApp (Primary)
                    </span>
                    <span className="font-mono tabular-nums font-semibold">
                      {BRAND.whatsappDisplay}
                    </span>
                  </span>
                </a>

                <a
                  href={BRAND.mailtoUrl}
                  className="flex items-center gap-3 text-[#D4D4D8] transition-colors hover:text-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#93C5FD]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-[#A1A1AA]">
                      Email (Secondary)
                    </span>
                    <span className="block truncate font-medium">{BRAND.email}</span>
                  </span>
                </a>

                <div className="flex items-center gap-3 text-[#A1A1AA]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#A1A1AA]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>{BRAND.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-9"
            >
              <div className="mb-6">
                <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-white">
                  Start Your Project Enquiry
                </h3>
                <p className="mt-1.5 text-sm text-[#A1A1AA]">
                  Fill out your details below to open a pre-filled WhatsApp message
                  directly with Mohammad Umar. Your form data is not stored on any server.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold tracking-[0.06em] text-[#D4D4D8] uppercase"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Aarav Sharma"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`${inputBase} ${
                      errors.fullName ? 'border-rose-500/70' : 'border-white/12'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="businessName"
                    className="block text-xs font-semibold tracking-[0.06em] text-[#D4D4D8] uppercase"
                  >
                    Business Name *
                  </label>
                  <input
                    id="businessName"
                    name="businessName"
                    type="text"
                    value={form.businessName}
                    onChange={handleChange}
                    placeholder="e.g. Sharma Fitness Club"
                    aria-invalid={Boolean(errors.businessName)}
                    className={`${inputBase} ${
                      errors.businessName ? 'border-rose-500/70' : 'border-white/12'
                    }`}
                  />
                  {errors.businessName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.businessName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="whatsappNumber"
                    className="block text-xs font-semibold tracking-[0.06em] text-[#D4D4D8] uppercase"
                  >
                    WhatsApp Number *
                  </label>
                  <input
                    id="whatsappNumber"
                    name="whatsappNumber"
                    type="tel"
                    inputMode="tel"
                    value={form.whatsappNumber}
                    onChange={handleChange}
                    placeholder="+91 98XXXXXXXX"
                    aria-invalid={Boolean(errors.whatsappNumber)}
                    className={`${inputBase} font-mono ${
                      errors.whatsappNumber ? 'border-rose-500/70' : 'border-white/12'
                    }`}
                  />
                  {errors.whatsappNumber && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.whatsappNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="websiteType"
                    className="block text-xs font-semibold tracking-[0.06em] text-[#D4D4D8] uppercase"
                  >
                    Website Type *
                  </label>
                  <select
                    id="websiteType"
                    name="websiteType"
                    value={form.websiteType}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.websiteType)}
                    className={`${inputBase} border-white/12`}
                  >
                    {WEBSITE_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-[#0B0B12] text-white">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="budget"
                    className="block text-xs font-semibold tracking-[0.06em] text-[#D4D4D8] uppercase"
                  >
                    Project Budget *
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.budget)}
                    className={`${inputBase} border-white/12`}
                  >
                    {PROJECT_BUDGETS.map((budget) => (
                      <option
                        key={budget}
                        value={budget}
                        className="bg-[#0B0B12] text-white"
                      >
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="details"
                    className="block text-xs font-semibold tracking-[0.06em] text-[#D4D4D8] uppercase"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={4}
                    value={form.details}
                    onChange={handleChange}
                    placeholder="Tell me about your business, pages you need, or any reference website you like..."
                    aria-invalid={Boolean(errors.details)}
                    className={`${inputBase} resize-none ${
                      errors.details ? 'border-rose-500/70' : 'border-white/12'
                    }`}
                  />
                  {errors.details && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.details}
                    </p>
                  )}
                </div>
              </div>

              {readyUrl && (
                <div
                  role="status"
                  className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 p-4 text-sm text-[#EDE9FE] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C4B5FD]" />
                    <span>
                      Your message is ready for WhatsApp. Not saved on a server — tap
                      the button if WhatsApp didn&apos;t open automatically.
                    </span>
                  </div>
                  <a
                    href={readyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#050507] transition-opacity hover:opacity-90 whitespace-nowrap"
                  >
                    Open WhatsApp
                  </a>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-8 py-3 text-sm font-semibold text-white shadow-[0_0_28px_-6px_rgba(139,92,246,0.7)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Send className="h-4 w-4" />
                  Send via WhatsApp
                </button>
                <a
                  href={`mailto:${BRAND.email}?subject=${encodeURIComponent(
                    'Website Enquiry — UMAR STUDIO'
                  )}`}
                  className="inline-flex items-center justify-center gap-1.5 text-xs text-[#A1A1AA] transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-[#93C5FD]" />
                  Prefer email? Write to {BRAND.email}
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
