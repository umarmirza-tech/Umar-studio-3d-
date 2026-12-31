'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CheckCircle2, ChevronDown, Clock, ShieldCheck, Stethoscope } from 'lucide-react';
import { buildDemoWhatsAppUrl } from '@/lib/site-config';

const TREATMENTS = [
  { title: 'Digital Smile Design', duration: '45 min consult', desc: 'Preview tooth proportions before veneers or aligners begin.' },
  { title: 'Invisible Clear Aligners', duration: '6–12 months', desc: 'Custom removable trays planned with 3D intraoral scanning.' },
  { title: 'Painless Root Canal', duration: 'Single visit', desc: 'Rotary micro-endodontics focused on comfort and fast recovery.' },
  { title: 'Ceramic Implants & Crowns', duration: '2 visits', desc: 'Natural shade-matched restorations crafted for durability.' },
];

const FAQS = [
  { q: 'Are first-time checkups painful?', a: 'Never. Every consultation starts with gentle imaging and a calm walkthrough of your comfort options.' },
  { q: 'Can patients book evening appointments?', a: 'Yes, this layout demonstrates selectable morning and evening clinic slots designed for working families.' },
  { q: 'Do you support WhatsApp appointment reminders?', a: 'Yes — UMAR STUDIO integrates direct WhatsApp booking buttons at zero extra cost for your clinic.' },
];

export default function DentalDemo() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [patientName, setPatientName] = useState('');
  const [treatment, setTreatment] = useState(TREATMENTS[0].title);
  const [timeSlot, setTimeSlot] = useState('11:30 AM');
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F8FA] text-[#0F1E2A]">
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
            CareAlign · Concept Dental Clinic Website
          </p>
          <h1 className="text-balance mt-4 font-[family-name:var(--font-outfit)] text-[clamp(2.4rem,4.8vw,4rem)] font-bold leading-[1.06] tracking-tight text-[#0B1B26]">
            Gentle, Modern Dental Care You Can Trust.
          </h1>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#4C6272]">
            A calm healthcare website concept crafted to lower patient anxiety with clear
            treatments, answers to common questions, and simple slot requests.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href="#dental-book"
              className="inline-flex min-h-[48px] items-center rounded-full bg-[#0284C7] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0369A1]"
            >
              Request Appointment
            </a>
            <a
              href="#dental-treatments"
              className="inline-flex min-h-[48px] items-center rounded-full border border-[#0284C7]/30 px-7 py-3 text-sm font-semibold text-[#0284C7] transition-colors hover:bg-[#0284C7]/10"
            >
              View Treatments
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-xs text-[#4C6272]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#0284C7]" />
              Sterilized Modern Suites
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#0284C7]" />
              Mon–Sat · 10:00 AM – 8:00 PM
            </span>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#0F1E2A]/10 shadow-xl">
            <Image
              src="/images/dental-treatment-room.webp"
              alt="CareAlign Modern Dental Clinic Suite"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              referrerPolicy="no-referrer"
              className="object-cover"
              priority
            />
            <div className="absolute bottom-3 right-3 z-10 h-[30%] w-[38%] overflow-hidden rounded-xl border-2 border-white shadow-xl sm:bottom-4 sm:right-4 sm:rounded-2xl">
              <Image
                src="/images/dental-clinic-interior.webp"
                alt="Wide view of the modern dental clinic"
                fill
                sizes="(max-width: 768px) 38vw, 220px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section id="dental-treatments" className="border-t border-[#0F1E2A]/10 bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
            Specialties
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-outfit)] text-3xl font-bold">
            Key Treatments
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {TREATMENTS.map((t) => (
              <div
                key={t.title}
                className="flex flex-col justify-between rounded-2xl border border-[#0F1E2A]/10 bg-[#F8FAFC] p-6"
              >
                <div>
                  <Stethoscope className="h-5 w-5 text-[#0284C7]" />
                  <h3 className="mt-4 font-[family-name:var(--font-outfit)] text-lg font-bold">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4C6272]">{t.desc}</p>
                </div>
                <p className="mt-5 font-mono text-xs font-medium text-[#0284C7]">
                  {t.duration}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + Appointment Request */}
      <section id="dental-book" className="border-t border-[#0F1E2A]/10 py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          {/* FAQ */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
              Common Questions
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-outfit)] text-3xl font-bold">
              Before Your Visit
            </h2>
            <div className="mt-6 space-y-3">
              {FAQS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-[#0F1E2A]/10 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-[#0B1B26]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#0284C7] transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <p className="border-t border-[#0F1E2A]/5 px-5 py-4 text-sm leading-relaxed text-[#4C6272]">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Appointment Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#0F1E2A]/10 bg-white p-7 shadow-sm sm:p-9">
              <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-bold">
                Request a Consultation
              </h3>
              {confirmed ? (
                <div className="mt-5 rounded-2xl border border-[#0284C7]/30 bg-[#E0F2FE]/45 p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#0284C7]" />
                    <div>
                      <p className="font-semibold text-[#0C4A6E]">
                        Demo slot preview ready for {patientName}
                      </p>
                      <p className="mt-1 text-sm text-[#075985]">
                        {treatment} · {timeSlot}. Concept preview only—no real medical
                        appointment was booked.
                      </p>
                    </div>
                  </div>
                  <a
                    href={buildDemoWhatsAppUrl('Dental Clinic Website')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex rounded-full bg-[#0284C7] px-5 py-2 text-xs font-semibold text-white"
                  >
                    Build This for Your Clinic
                  </a>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!patientName.trim()) return;
                    setConfirmed(true);
                  }}
                  className="mt-5 space-y-4"
                >
                  <div>
                    <label className="text-xs font-semibold text-[#334155]">
                      Patient Name
                    </label>
                    <input
                      required
                      type="text"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-xl border border-[#0F1E2A]/15 bg-[#F8FAFC] px-4 py-3 text-sm focus:border-[#0284C7] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#334155]">
                      Treatment
                    </label>
                    <select
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0F1E2A]/15 bg-[#F8FAFC] px-4 py-3 text-sm focus:border-[#0284C7] focus:outline-none"
                    >
                      {TREATMENTS.map((t) => (
                        <option key={t.title} value={t.title}>
                          {t.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#334155]">Preferred Slot</p>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {['10:30 AM', '11:30 AM', '1:00 PM', '4:30 PM', '6:00 PM', '7:15 PM'].map(
                        (s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setTimeSlot(s)}
                            className={`rounded-xl border py-2 font-mono text-xs transition-colors ${
                              timeSlot === s
                                ? 'border-[#0284C7] bg-[#0284C7] text-white'
                                : 'border-[#0F1E2A]/10 bg-[#F8FAFC] text-[#334155]'
                            }`}
                          >
                            {s}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#0284C7] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0369A1]"
                  >
                    Preview Appointment Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
