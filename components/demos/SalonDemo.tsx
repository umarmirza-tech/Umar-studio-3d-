'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Calendar, CheckCircle2, Clock, MapPin, Scissors, Sparkles } from 'lucide-react';
import { buildDemoWhatsAppUrl } from '@/lib/site-config';

type Category = 'All' | 'Hair' | 'Skin' | 'Bridal';

const SALON_SERVICES = [
  { id: 1, name: 'Signature Precision Haircut', category: 'Hair', duration: '45 min', price: '₹1,200', desc: 'Consultation, wash, precision styling, and blow-dry finish.' },
  { id: 2, name: 'Balayage & Gloss Ritual', category: 'Hair', duration: '150 min', price: '₹4,800', desc: 'Hand-painted dimension with bond-protecting gloss.' },
  { id: 3, name: 'Keratin Smooth Therapy', category: 'Hair', duration: '120 min', price: '₹5,500', desc: 'Humidity-control smoothing for soft, reflective shine.' },
  { id: 4, name: 'Botanical Radiance Facial', category: 'Skin', duration: '60 min', price: '₹2,400', desc: 'Gentle enzyme exfoliation, sculpting massage, and hydrating mask.' },
  { id: 5, name: 'Glass-Skin Hydra Glow', category: 'Skin', duration: '75 min', price: '₹3,600', desc: 'Deep pore cleansing paired with soothing serum infusion.' },
  { id: 6, name: 'Royal Bridal Makeup Trial', category: 'Bridal', duration: '90 min', price: '₹4,500', desc: 'Full shade matching, hairstyling test, and look planning.' },
];

export default function SalonDemo() {
  const [category, setCategory] = useState<Category>('All');
  const [selectedService, setSelectedService] = useState<string>(SALON_SERVICES[0].name);
  const [slot, setSlot] = useState('4:00 PM');
  const [guestName, setGuestName] = useState('');
  const [booked, setBooked] = useState(false);

  const visible =
    category === 'All'
      ? SALON_SERVICES
      : SALON_SERVICES.filter((s) => s.category === category);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setBooked(true);
  };

  return (
    <div className="min-h-screen bg-[#15120F] text-[#F5EFE6]">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D4AF37]">
              Noor Atelier · Concept Salon Website
            </p>
            <h1 className="text-balance mt-4 font-[family-name:var(--font-outfit)] text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-tight text-[#FAF6F0]">
              Calm Luxury for Hair, Skin &amp; Bridal Care
            </h1>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#C8BEB0]">
              A serene studio experience designed around quiet craftsmanship, natural
              light, and personalized treatments.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#salon-booking"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#D4AF37] px-7 py-3 text-sm font-semibold text-[#15120F] transition-opacity hover:opacity-90"
              >
                Book Appointment
              </a>
              <a
                href="#salon-menu"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#D4AF37]/40 px-7 py-3 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#D4AF37]/10"
              >
                Explore Menu
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-[#C8BEB0]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                Demo Location · India
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                Tue–Sun · 10:00 AM – 8:30 PM
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#D4AF37]/25 shadow-2xl">
              <Image
                src="/images/salon-interior.webp"
                alt="Noor Atelier Luxury Salon Interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Menu */}
      <section id="salon-menu" className="border-t border-[#D4AF37]/15 bg-[#1B1713] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
                Service Menu
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-outfit)] text-3xl font-bold text-[#FAF6F0] sm:text-4xl">
                Curated Rituals
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1 rounded-xl border border-white/10 bg-[#15120F] p-1">
              {(['All', 'Hair', 'Skin', 'Bridal'] as Category[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                    category === cat
                      ? 'bg-[#D4AF37] text-[#15120F]'
                      : 'text-[#C8BEB0] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/15 bg-[#15120F] p-6 transition-colors hover:border-[#D4AF37]/45"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#C8BEB0]">
                    <span className="inline-flex items-center gap-1.5 text-[#D4AF37]">
                      {item.category === 'Hair' ? (
                        <Scissors className="h-3.5 w-3.5" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                      {item.category}
                    </span>
                    <span className="font-mono tabular-nums">{item.duration}</span>
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-outfit)] text-xl font-semibold text-[#FAF6F0]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8BEB0]">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="font-mono tabular-nums text-lg font-bold text-[#D4AF37]">
                    {item.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedService(item.name);
                      setBooked(false);
                      document
                        .getElementById('salon-booking')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-xs font-semibold text-[#FAF6F0] underline-offset-4 hover:underline"
                  >
                    Select Ritual
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Booking */}
      <section id="salon-booking" className="border-t border-[#D4AF37]/15 py-20">
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
          <div className="rounded-3xl border border-[#D4AF37]/25 bg-[#1B1713] p-7 sm:p-10">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
              <Calendar className="h-4 w-4" />
              Interactive Booking Preview
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-outfit)] text-2xl font-bold text-[#FAF6F0] sm:text-3xl">
              Reserve Your Chair
            </h2>
            <p className="mt-2 text-sm text-[#C8BEB0]">
              Demo flow showing how your salon visitors can pick a treatment and time slot
              before confirming on WhatsApp.
            </p>

            {booked ? (
              <div className="mt-6 rounded-2xl border border-[#D4AF37]/40 bg-[#15120F] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                  <div>
                    <p className="font-semibold text-[#FAF6F0]">
                      Demo request preview ready for {guestName}
                    </p>
                    <p className="mt-1 text-sm text-[#C8BEB0]">
                      {selectedService} · {slot}. This is a concept demo—no real
                      appointment was created.
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setBooked(false)}
                    className="rounded-full border border-white/20 px-5 py-2 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    Try Again
                  </button>
                  <a
                    href={buildDemoWhatsAppUrl('Luxury Salon Website')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#D4AF37] px-5 py-2 text-xs font-semibold text-[#15120F]"
                  >
                    Get This Site for Your Salon
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBook} className="mt-6 space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB0]">
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#15120F] px-4 py-3 text-sm text-white placeholder-[#7D7366] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB0]">
                    Selected Service
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#15120F] px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                  >
                    {SALON_SERVICES.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name} ({s.price})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C8BEB0]">
                    Preferred Time Slot
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-2.5">
                    {['11:00 AM', '2:00 PM', '4:00 PM', '5:30 PM', '6:30 PM', '7:30 PM'].map(
                      (t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSlot(t)}
                          className={`rounded-xl border py-2.5 font-mono text-xs transition-colors ${
                            slot === t
                              ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#FAF6F0]'
                              : 'border-white/10 bg-[#15120F] text-[#C8BEB0] hover:border-white/25'
                          }`}
                        >
                          {t}
                        </button>
                      )
                    )}
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#D4AF37] py-3.5 text-sm font-semibold text-[#15120F] transition-opacity hover:opacity-90"
                >
                  Preview Booking Confirmation
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
