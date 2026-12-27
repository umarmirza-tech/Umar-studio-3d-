import Link from 'next/link';
import { ArrowLeft, Mail, MessageCircle } from 'lucide-react';
import { BRAND, buildDemoWhatsAppUrl } from '@/lib/site-config';

export default function DemoShowcaseBar({
  projectTitle,
  category,
}: {
  projectTitle: string;
  category: string;
}) {
  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-[#050507]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/#portfolio"
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-medium text-[#D4D4D8] transition-colors hover:text-white sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>

        <p className="hidden truncate text-xs text-[#A1A1AA] md:block">
          <span className="font-semibold text-[#C4B5FD]">Concept Showcase</span>
          <span aria-hidden="true" className="mx-2 text-white/25">
            ·
          </span>
          <span className="text-white">{projectTitle}</span>
          <span aria-hidden="true" className="mx-2 text-white/25">
            ·
          </span>
          <span>{category}</span>
        </p>

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={BRAND.mailtoUrl}
            aria-label={`Email ${BRAND.ownerName}`}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#D4D4D8] transition-colors hover:border-white/30 hover:text-white sm:inline-flex"
          >
            <Mail className="h-3.5 w-3.5" />
          </a>
          <a
            href={buildDemoWhatsAppUrl(projectTitle)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 text-xs font-semibold text-white transition-all hover:brightness-110"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Build Similar</span>
          </a>
        </div>
      </div>
    </div>
  );
}
