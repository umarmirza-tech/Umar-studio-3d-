'use client';

import { useState } from 'react';
import Image from 'next/image';
import { BookOpen, CheckCircle2, Clock, Users } from 'lucide-react';
import { buildDemoWhatsAppUrl } from '@/lib/site-config';

type Track = 'All' | 'Engineering' | 'Medical' | 'Foundation';

const COURSES = [
  { id: 1, title: 'JEE Main & Advanced Integrated', track: 'Engineering', duration: '2 Years', batch: 'Morning & Evening', mode: 'Offline + Test Series' },
  { id: 2, title: 'JEE Dropper Target Batch', track: 'Engineering', duration: '1 Year', batch: 'Morning 8:30 AM', mode: 'Intensive Classroom' },
  { id: 3, title: 'NEET UG Comprehensive Program', track: 'Medical', duration: '2 Years', batch: 'Afternoon 3:00 PM', mode: 'NCERT + Lab Drills' },
  { id: 4, title: 'NEET Repeater Focus Batch', track: 'Medical', duration: '1 Year', batch: 'Morning 9:00 AM', mode: 'Daily Doubt Clinic' },
  { id: 5, title: 'Class 9 & 10 Olympiad Foundation', track: 'Foundation', duration: '1 Year', batch: 'Evening 5:00 PM', mode: 'Concept Building' },
  { id: 6, title: 'Board Excellence Sprint (Class 12)', track: 'Foundation', duration: '6 Months', batch: 'Weekend Batch', mode: 'Mock Papers & Review' },
];

export default function CoachingDemo() {
  const [track, setTrack] = useState<Track>('All');
  const [studentName, setStudentName] = useState('');
  const [courseChoice, setCourseChoice] = useState(COURSES[0].title);
  const [submitted, setSubmitted] = useState(false);

  const visible =
    track === 'All' ? COURSES : COURSES.filter((c) => c.track === track);

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#18221D]">
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#059669]">
            Apex Scholars · Concept Coaching Website
          </p>
          <h1 className="text-balance mt-4 font-[family-name:var(--font-outfit)] text-[clamp(2.4rem,4.8vw,4rem)] font-bold leading-[1.06] tracking-tight text-[#102119]">
            Structured Mentorship for Focused Students.
          </h1>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#4B5A52]">
            A clean, trustworthy academic website concept designed to help parents and
            students explore programs, batch schedules, and admission details quickly.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href="#coaching-courses"
              className="inline-flex min-h-[48px] items-center rounded-full bg-[#065F46] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#047857]"
            >
              Browse Programs
            </a>
            <a
              href="#coaching-enquiry"
              className="inline-flex min-h-[48px] items-center rounded-full border border-[#065F46]/30 px-7 py-3 text-sm font-semibold text-[#065F46] transition-colors hover:bg-[#065F46]/10"
            >
              Admission Enquiry
            </a>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#18221D]/10 shadow-xl">
            <Image
              src="/images/coaching-classroom.webp"
              alt="Apex Scholars Coaching Institute Study Lounge"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              referrerPolicy="no-referrer"
              className="object-cover"
              priority
            />
            <div className="absolute bottom-3 right-3 z-10 h-[30%] w-[38%] overflow-hidden rounded-xl border-2 border-white shadow-xl sm:bottom-4 sm:right-4 sm:rounded-2xl">
              <Image
                src="/images/coaching-classroom-wide.webp"
                alt="Modern coaching classroom interior"
                fill
                sizes="(max-width: 768px) 38vw, 220px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Course Filter Grid */}
      <section id="coaching-courses" className="border-t border-[#18221D]/10 bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#059669]">
                Academic Programs
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-outfit)] text-3xl font-bold text-[#102119]">
                Courses &amp; Batches
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1 rounded-xl bg-[#EEF2EF] p-1">
              {(['All', 'Engineering', 'Medical', 'Foundation'] as Track[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTrack(t)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                    track === t
                      ? 'bg-[#065F46] text-white'
                      : 'text-[#3F4F47] hover:text-[#102119]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((c) => (
              <div
                key={c.id}
                className="flex flex-col justify-between rounded-2xl border border-[#18221D]/10 bg-[#F9F8F5] p-6"
              >
                <div>
                  <span className="text-xs font-semibold text-[#059669]">{c.track}</span>
                  <h3 className="mt-2 font-[family-name:var(--font-outfit)] text-xl font-bold text-[#102119]">
                    {c.title}
                  </h3>
                  <div className="mt-4 space-y-2 text-sm text-[#4B5A52]">
                    <p className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-[#059669]" />
                      {c.duration} · {c.batch}
                    </p>
                    <p className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-[#059669]" />
                      {c.mode}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCourseChoice(c.title);
                    setSubmitted(false);
                    document
                      .getElementById('coaching-enquiry')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[#065F46]/25 text-xs font-semibold text-[#065F46] transition-colors hover:bg-[#065F46] hover:text-white"
                >
                  Enquire About Batch
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Enquiry Preview */}
      <section id="coaching-enquiry" className="border-t border-[#18221D]/10 py-20">
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
          <div className="rounded-3xl border border-[#18221D]/10 bg-white p-7 shadow-sm sm:p-10">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#059669]">
              <Users className="h-4 w-4" />
              Counselling Form Preview
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-outfit)] text-2xl font-bold text-[#102119]">
              Book a Demo Class
            </h2>
            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#059669]/30 bg-[#ECFDF5] p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#059669]" />
                  <div>
                    <p className="font-semibold text-[#064E3B]">
                      Demo enquiry preview ready for {studentName}
                    </p>
                    <p className="mt-1 text-sm text-[#065F46]">
                      Selected: {courseChoice}. Concept showcase only—no student record is
                      stored.
                    </p>
                  </div>
                </div>
                <a
                  href={buildDemoWhatsAppUrl('Coaching Institute Website')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex rounded-full bg-[#065F46] px-5 py-2 text-xs font-semibold text-white"
                >
                  Build This for Your Institute
                </a>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!studentName.trim()) return;
                  setSubmitted(true);
                }}
                className="mt-6 space-y-4"
              >
                <div>
                  <label className="text-xs font-semibold text-[#3F4F47]">
                    Student / Parent Name
                  </label>
                  <input
                    required
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter name"
                    className="mt-1.5 w-full rounded-xl border border-[#18221D]/15 bg-[#F9F8F5] px-4 py-3 text-sm focus:border-[#059669] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#3F4F47]">
                    Preferred Program
                  </label>
                  <select
                    value={courseChoice}
                    onChange={(e) => setCourseChoice(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#18221D]/15 bg-[#F9F8F5] px-4 py-3 text-sm focus:border-[#059669] focus:outline-none"
                  >
                    {COURSES.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#065F46] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#047857]"
                >
                  Preview Admission Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
