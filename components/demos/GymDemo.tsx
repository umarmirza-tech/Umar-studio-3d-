'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Check, Clock, Dumbbell, Flame } from 'lucide-react';
import { buildDemoWhatsAppUrl } from '@/lib/site-config';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

const SCHEDULE: Record<(typeof DAYS)[number], Array<{ time: string; name: string; coach: string; intensity: string }>> = {
  Mon: [
    { time: '6:00 AM', name: 'Barbell Strength', coach: 'Vikram R.', intensity: 'High' },
    { time: '7:30 AM', name: 'Mobility & Core', coach: 'Ananya S.', intensity: 'Moderate' },
    { time: '6:30 PM', name: 'HIIT Conditioning', coach: 'Kabir M.', intensity: 'Intense' },
  ],
  Tue: [
    { time: '6:30 AM', name: 'Upper Body Power', coach: 'Vikram R.', intensity: 'High' },
    { time: '5:30 PM', name: 'Athletic Cardio', coach: 'Kabir M.', intensity: 'High' },
    { time: '7:00 PM', name: 'Recovery Stretch', coach: 'Ananya S.', intensity: 'Low' },
  ],
  Wed: [
    { time: '6:00 AM', name: 'Kettlebell Flow', coach: 'Kabir M.', intensity: 'Moderate' },
    { time: '6:00 PM', name: 'Lower Body Hypertrophy', coach: 'Vikram R.', intensity: 'High' },
  ],
  Thu: [
    { time: '6:30 AM', name: 'Core & Stability', coach: 'Ananya S.', intensity: 'Moderate' },
    { time: '6:30 PM', name: 'Boxing Conditioning', coach: 'Kabir M.', intensity: 'Intense' },
  ],
  Fri: [
    { time: '6:00 AM', name: 'Full-Body Strength', coach: 'Vikram R.', intensity: 'High' },
    { time: '7:00 PM', name: 'Metabolic Finisher', coach: 'Kabir M.', intensity: 'Intense' },
  ],
  Sat: [
    { time: '7:30 AM', name: 'Team Endurance Session', coach: 'All Coaches', intensity: 'High' },
    { time: '9:00 AM', name: 'Open Floor Mobility', coach: 'Ananya S.', intensity: 'Low' },
  ],
};

export default function GymDemo() {
  const [day, setDay] = useState<(typeof DAYS)[number]>('Mon');
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const [weight, setWeight] = useState('72');
  const [height, setHeight] = useState('175');

  const w = parseFloat(weight);
  const h = parseFloat(height) / 100;
  const bmi = w > 0 && h > 0 ? (w / (h * h)).toFixed(1) : null;
  const bmiLabel =
    bmi === null
      ? 'Enter valid metrics'
      : Number(bmi) < 18.5
        ? 'Underweight range'
        : Number(bmi) < 25
          ? 'Balanced range'
          : Number(bmi) < 30
            ? 'Overweight range'
            : 'Elevated range';

  const plans = [
    {
      name: 'Essential',
      price: billing === 'monthly' ? '₹1,999/mo' : '₹19,990/yr',
      perks: ['Full gym floor access', 'Locker & shower facility', 'Starter orientation'],
    },
    {
      name: 'Performance',
      price: billing === 'monthly' ? '₹3,299/mo' : '₹32,990/yr',
      perks: ['Unlimited group classes', 'Monthly body assessment', 'Nutrition starter plan'],
      highlight: true,
    },
    {
      name: 'Private Coaching',
      price: billing === 'monthly' ? '₹6,999/mo' : '₹69,990/yr',
      perks: ['1-on-1 dedicated trainer', 'Custom split programming', 'Weekly check-ins'],
    },
  ];

  return (
    <div className="min-h-screen bg-[#070B12] text-white">
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#60A5FA]">
            IronPulse · Concept Fitness Website
          </p>
          <h1 className="text-balance mt-4 font-[family-name:var(--font-outfit)] text-[clamp(2.6rem,5.2vw,4.5rem)] font-extrabold leading-[0.98] tracking-tight">
            Built for Strength, Discipline &amp; Results.
          </h1>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#94A3B8]">
            Modern training club concept with class timetables, flexible memberships, and
            built-in fitness tools that keep members coming back.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href="#gym-plans"
              className="inline-flex min-h-[48px] items-center rounded-full bg-[#3B82F6] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
            >
              View Memberships
            </a>
            <a
              href="#gym-schedule"
              className="inline-flex min-h-[48px] items-center rounded-full border border-white/15 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Class Schedule
            </a>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#3B82F6]/30 shadow-2xl">
            <Image
              src="/images/gym-interior.webp"
              alt="IronPulse Strength Gym Interior"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              referrerPolicy="no-referrer"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Interactive Schedule */}
      <section id="gym-schedule" className="border-t border-white/10 bg-[#0B111E] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
                Weekly Timetable
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-outfit)] text-3xl font-bold sm:text-4xl">
                Group Training Schedule
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#070B12] p-1">
              {DAYS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDay(d)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    day === d
                      ? 'bg-[#3B82F6] text-white'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#070B12]">
            {SCHEDULE[day].map((cls) => (
              <div
                key={cls.time + cls.name}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex min-w-[92px] items-center gap-1.5 font-mono tabular-nums text-xs text-[#60A5FA]">
                    <Clock className="h-3.5 w-3.5" />
                    {cls.time}
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-outfit)] text-lg font-semibold">
                      {cls.name}
                    </p>
                    <p className="text-xs text-[#94A3B8]">Coach: {cls.coach}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CBD5E1]">
                  <Flame className="h-3.5 w-3.5 text-[#3B82F6]" />
                  {cls.intensity} intensity
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Memberships + Interactive BMI Helper */}
      <section id="gym-plans" className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
                Memberships
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-outfit)] text-3xl font-bold">
                Simple Training Plans
              </h2>
            </div>

            <div className="inline-flex rounded-xl border border-white/10 bg-[#0B111E] p-1">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  billing === 'monthly' ? 'bg-[#3B82F6] text-white' : 'text-[#94A3B8]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  billing === 'annual' ? 'bg-[#3B82F6] text-white' : 'text-[#94A3B8]'
                }`}
              >
                Annual (Save ~16%)
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`flex flex-col rounded-2xl p-7 ${
                  p.highlight
                    ? 'border border-[#3B82F6] bg-[#3B82F6]/10'
                    : 'border border-white/10 bg-[#0B111E]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Dumbbell className="h-5 w-5 text-[#60A5FA]" />
                  {p.highlight && (
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                      Most Chosen
                    </span>
                  )}
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-outfit)] text-2xl font-bold">
                  {p.name}
                </h3>
                <p className="mt-2 font-mono tabular-nums text-3xl font-bold">
                  {p.price}
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-[#CBD5E1]">
                  {p.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#60A5FA]" />
                      {perk}
                    </li>
                  ))}
                </ul>
                <a
                  href={buildDemoWhatsAppUrl('Fitness Gym Website')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white transition-colors hover:bg-[#3B82F6]"
                >
                  Request Similar Gym Site
                </a>
              </div>
            ))}
          </div>

          {/* Interactive BMI Estimator */}
          <div className="mt-14 rounded-3xl border border-white/10 bg-[#0B111E] p-7 sm:p-9">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
                  Interactive Tool
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-outfit)] text-2xl font-bold">
                  Quick BMI Estimator
                </h3>
                <p className="mt-2 text-sm text-[#94A3B8]">
                  Example interactive widget your members can use right on your gym
                  website.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 md:col-span-4">
                <div>
                  <label className="text-xs font-medium text-[#CBD5E1]">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    min="25"
                    max="250"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#070B12] px-4 py-2.5 font-mono text-sm text-white focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#CBD5E1]">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    min="100"
                    max="240"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#070B12] px-4 py-2.5 font-mono text-sm text-white focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
              </div>
              <div className="rounded-2xl border border-[#3B82F6]/30 bg-[#070B12] p-5 text-center md:col-span-3">
                <p className="font-mono tabular-nums text-3xl font-bold text-[#60A5FA]">
                  {bmi ?? '--'}
                </p>
                <p className="mt-1 text-xs text-[#CBD5E1]">{bmiLabel}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
