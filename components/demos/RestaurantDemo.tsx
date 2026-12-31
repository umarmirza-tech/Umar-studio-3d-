'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CheckCircle2, Clock, MapPin, UtensilsCrossed } from 'lucide-react';
import { buildDemoWhatsAppUrl } from '@/lib/site-config';

type DietFilter = 'All' | 'Veg' | 'Non-Veg' | 'Dessert';

const DISHES = [
  { id: 1, name: 'Charred Paneer Lababdar', type: 'Veg', section: 'Mains', price: '₹420', note: 'House tomato-cashew reduction, smoked butter, fenugreek.' },
  { id: 2, name: 'Truffle Dal Bukhara', type: 'Veg', section: 'Mains', price: '₹390', note: 'Slow-simmered black lentils finished overnight over embers.' },
  { id: 3, name: 'Smoked Malabar Fish Curry', type: 'Non-Veg', section: 'Mains', price: '₹620', note: 'Sea bass seared crisp in roasted coconut & curry leaf gravy.' },
  { id: 4, name: 'Awadhi Galouti Sliders', type: 'Non-Veg', section: 'Starters', price: '₹540', note: 'Melt-in-mouth spiced medallions on saffron warqi paratha.' },
  { id: 5, name: 'Crispy Lotus Stem Chaat', type: 'Veg', section: 'Starters', price: '₹340', note: 'Tangy tamarind glaze, whipped curd, toasted sesame.' },
  { id: 6, name: 'Saffron Pistachio Rasmalai', type: 'Dessert', section: 'Desserts', price: '₹280', note: 'Chilled saffron milk, cardamom sponge, roasted slivered nuts.' },
];

export default function RestaurantDemo() {
  const [filter, setFilter] = useState<DietFilter>('All');
  const [guests, setGuests] = useState('2 Guests');
  const [time, setTime] = useState('8:00 PM');
  const [guestName, setGuestName] = useState('');
  const [reserved, setReserved] = useState(false);

  const visible =
    filter === 'All' ? DISHES : DISHES.filter((d) => d.type === filter);

  return (
    <div className="min-h-screen bg-[#140F0B] text-[#FAF3E8]">
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#F59E0B]">
            Zaffran Courtyard · Concept Restaurant Website
          </p>
          <h1 className="text-balance mt-4 font-[family-name:var(--font-outfit)] text-[clamp(2.6rem,5vw,4.3rem)] font-bold leading-[1.03] tracking-tight">
            Modern Indian Flavours, Served Slowly.
          </h1>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#D0C2AE]">
            An atmospheric dining showcase featuring live menu filters and a clean table
            reservation flow built for restaurants and cafés.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href="#restaurant-reserve"
              className="inline-flex min-h-[48px] items-center rounded-full bg-[#F59E0B] px-7 py-3 text-sm font-semibold text-[#140F0B] transition-opacity hover:opacity-90"
            >
              Reserve a Table
            </a>
            <a
              href="#restaurant-menu"
              className="inline-flex min-h-[48px] items-center rounded-full border border-[#F59E0B]/40 px-7 py-3 text-sm font-semibold text-[#FAF3E8] transition-colors hover:bg-[#F59E0B]/10"
            >
              Explore Menu
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-xs text-[#D0C2AE]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#F59E0B]" />
              Daily · 12:30 PM – 11:30 PM
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
              Demo Location · India
            </span>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#F59E0B]/25 shadow-2xl">
            <Image
              src="/images/restaurant-interior.webp"
              alt="Zaffran Courtyard Fine Dining Table"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              referrerPolicy="no-referrer"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="restaurant-menu" className="border-t border-[#F59E0B]/15 bg-[#1C150F] py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#F59E0B]">
                Kitchen Menu
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-outfit)] text-3xl font-bold">
                Signature Plates
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1 rounded-xl border border-white/10 bg-[#140F0B] p-1">
              {(['All', 'Veg', 'Non-Veg', 'Dessert'] as DietFilter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                    filter === f
                      ? 'bg-[#F59E0B] text-[#140F0B]'
                      : 'text-[#D0C2AE] hover:text-white'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {visible.map((dish) => (
              <div
                key={dish.id}
                className="flex flex-col justify-between rounded-2xl border border-[#F59E0B]/15 bg-[#140F0B] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#F59E0B]">
                      <UtensilsCrossed className="h-3.5 w-3.5" />
                      {dish.section} · {dish.type}
                    </span>
                    <span className="font-mono tabular-nums text-base font-bold text-[#FAF3E8]">
                      {dish.price}
                    </span>
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-outfit)] text-xl font-semibold">
                    {dish.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#D0C2AE]">
                    {dish.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation Form */}
      <section id="restaurant-reserve" className="border-t border-[#F59E0B]/15 py-20">
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
          <div className="rounded-3xl border border-[#F59E0B]/25 bg-[#1C150F] p-7 sm:p-10">
            <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-bold sm:text-3xl">
              Reserve Your Table
            </h2>
            <p className="mt-2 text-sm text-[#D0C2AE]">
              Concept preview for quick guest table requests.
            </p>
            {reserved ? (
              <div className="mt-6 rounded-2xl border border-[#F59E0B]/40 bg-[#140F0B] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#F59E0B]" />
                  <div>
                    <p className="font-semibold">
                      Demo reservation preview for {guestName}
                    </p>
                    <p className="mt-1 text-sm text-[#D0C2AE]">
                      {guests} at {time}. Concept showcase only—no real table was booked.
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setReserved(false)}
                    className="rounded-full border border-white/20 px-5 py-2 text-xs font-semibold"
                  >
                    Edit Request
                  </button>
                  <a
                    href={buildDemoWhatsAppUrl('Restaurant Website')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#F59E0B] px-5 py-2 text-xs font-semibold text-[#140F0B]"
                  >
                    Build This for Your Restaurant
                  </a>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!guestName.trim()) return;
                  setReserved(true);
                }}
                className="mt-6 space-y-4"
              >
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#D0C2AE]">
                    Guest Name
                  </label>
                  <input
                    required
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#140F0B] px-4 py-3 text-sm text-white focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#D0C2AE]">
                      Party Size
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#140F0B] px-4 py-3 text-sm text-white focus:border-[#F59E0B] focus:outline-none"
                    >
                      {['2 Guests', '4 Guests', '6 Guests', '8+ Family Table'].map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#D0C2AE]">
                      Preferred Time
                    </label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#140F0B] px-4 py-3 text-sm text-white focus:border-[#F59E0B] focus:outline-none"
                    >
                      {['1:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM'].map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#F59E0B] py-3.5 text-sm font-semibold text-[#140F0B] transition-opacity hover:opacity-90"
                >
                  Preview Table Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
