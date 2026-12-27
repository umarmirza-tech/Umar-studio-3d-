import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Mail, MessageCircle } from 'lucide-react';
import {
  BRAND,
  PORTFOLIO_PROJECTS,
  buildDemoWhatsAppUrl,
  type DemoSlug,
} from '@/lib/site-config';
import DemoShowcaseBar from '@/components/demos/DemoShowcaseBar';
import SalonDemo from '@/components/demos/SalonDemo';
import GymDemo from '@/components/demos/GymDemo';
import CoachingDemo from '@/components/demos/CoachingDemo';
import RestaurantDemo from '@/components/demos/RestaurantDemo';
import ClothingDemo from '@/components/demos/ClothingDemo';
import DentalDemo from '@/components/demos/DentalDemo';

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: 'Demo Not Found — UMAR STUDIO' };

  return {
    title: `${project.title} (Concept Demo) — UMAR STUDIO`,
    description: project.summary,
  };
}

const DEMO_COMPONENTS: Record<DemoSlug, React.ComponentType> = {
  salon: SalonDemo,
  gym: GymDemo,
  coaching: CoachingDemo,
  restaurant: RestaurantDemo,
  clothing: ClothingDemo,
  dental: DentalDemo,
};

export default async function DemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const DemoComponent = DEMO_COMPONENTS[project.slug];

  return (
    <div className="min-h-screen bg-[#050507]">
      <DemoShowcaseBar projectTitle={project.title} category={project.category} />
      <DemoComponent />
      <footer className="border-t border-white/10 bg-[#050507] px-5 py-8 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-[family-name:var(--font-outfit)] text-sm font-bold tracking-wide text-white">
              {project.title} · Concept Showcase by {BRAND.studioName}
            </p>
            <p className="mt-0.5 text-xs text-[#A1A1AA]">
              Demo website created by {BRAND.ownerName}. Not a confirmed client project.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a
              href={buildDemoWhatsAppUrl(project.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#C4B5FD] hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              {BRAND.whatsappDisplay}
            </a>
            <a
              href={BRAND.mailtoUrl}
              className="inline-flex items-center gap-1.5 text-[#D4D4D8] hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#3B82F6]" />
              {BRAND.email}
            </a>
            <Link
              href="/#portfolio"
              className="text-[#A1A1AA] underline-offset-4 hover:text-white hover:underline"
            >
              Back to Portfolio
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
