'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '@/lib/site-config';

function TiltProjectCard({
  project,
  index,
}: {
  project: PortfolioProject;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  const [imgFailed, setImgFailed] = useState(false);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.07, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: tilt.active
            ? 'transform 120ms ease-out'
            : 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="glass-panel group relative flex h-full flex-col overflow-hidden rounded-2xl will-change-transform hover:border-[#8B5CF6]/45"
      >
        {/* Subtle cursor glare spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(139, 92, 246, 0.14), rgba(59, 130, 246, 0.06) 40%, transparent 70%)`,
          }}
        />

        {/* Desktop + Mobile Device Mockup Viewport */}
        <Link
          href={`/demos/${project.slug}`}
          className="relative block overflow-hidden bg-[#0E0E18] p-5 pb-0 sm:p-6 sm:pb-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8B5CF6]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-25 blur-3xl transition-opacity duration-300 group-hover:opacity-45"
            style={{ backgroundColor: project.accentHex }}
          />

          {/* Desktop Browser Frame */}
          <div className="relative overflow-hidden rounded-t-xl border border-b-0 border-white/15 bg-[#09090F] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
              </div>
              <span className="truncate font-mono text-[10px] text-[#A1A1AA]">
                {project.slug}.umar.dev
              </span>
              <span className="w-6" aria-hidden="true" />
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden">
              {imgFailed ? (
                <div
                  className="flex h-full w-full flex-col items-center justify-center p-4 text-center"
                  style={{
                    background: `linear-gradient(135deg, ${project.secondaryHex} 0%, #09090F 100%)`,
                  }}
                >
                  <p className="font-[family-name:var(--font-outfit)] text-lg font-bold text-white">
                    {project.conceptBrand}
                  </p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">{project.category}</p>
                </div>
              ) : (
                <Image
                  src={project.image}
                  alt={`${project.title} concept preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
              />
              <div className="absolute bottom-3 left-3 right-16">
                <p className="truncate font-[family-name:var(--font-outfit)] text-sm font-semibold text-white">
                  {project.conceptBrand}
                </p>
                <p className="truncate text-[11px] text-white/75">
                  {project.devicePreviewLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Overlapping Compact Mobile Device Frame */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 right-6 z-10 w-[23%] min-w-[66px] max-w-[88px] overflow-hidden rounded-t-xl border border-b-0 border-white/20 bg-[#050507] p-1 pb-0 shadow-[0_-8px_24px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:-translate-y-1.5"
          >
            <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-white/20" />
            <div className="relative aspect-[9/14] w-full overflow-hidden rounded-t-md">
              {!imgFailed && (
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="100px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />
            </div>
          </div>
        </Link>

        {/* Card Copy */}
        <div className="relative z-10 flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A1A1AA]">
            <span className="font-mono tabular-nums text-[#C4B5FD]">{project.index}</span>
            <span aria-hidden="true" className="text-white/20">
              ·
            </span>
            <span>{project.category}</span>
            <span aria-hidden="true" className="text-white/20">
              ·
            </span>
            <span className="text-white/75">Concept Project</span>
          </div>

          <h3 className="mt-2.5 font-[family-name:var(--font-outfit)] text-xl font-bold tracking-tight text-white">
            {project.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
            {project.summary}
          </p>

          <p className="mt-4 text-xs text-[#D4D4D8]/80">
            {project.highlights.join(' · ')}
          </p>

          <div className="mt-auto pt-6">
            <Link
              href={`/demos/${project.slug}`}
              className="inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:border-[#8B5CF6]/55 hover:bg-gradient-to-r hover:from-[#8B5CF6]/18 hover:to-[#3B82F6]/18 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              <span>View Project</span>
              <ArrowUpRight className="h-4 w-4 text-[#A78BFA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="relative border-t border-white/[0.06] bg-[#0B0B12] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#A78BFA] uppercase">
              Portfolio
            </p>
            <h2 className="text-balance mt-3 font-[family-name:var(--font-outfit)] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
              Selected Creative Work
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#A1A1AA] sm:text-base">
              Digital experiences designed to make businesses stand out.
            </p>
          </motion.div>

          <p className="max-w-sm text-sm leading-relaxed text-[#A1A1AA] lg:text-right">
            Interactive showcase concepts built to demonstrate layout quality and user
            flows. Click any project to explore its live demo.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_PROJECTS.map((project, idx) => (
            <TiltProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
