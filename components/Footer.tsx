import { Github, Hexagon, Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/lib/site-config';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
] as const;

export default function Footer() {
  const configuredSocials = [
    { label: 'Instagram', href: BRAND.socials.instagram, icon: Instagram },
    { label: 'LinkedIn', href: BRAND.socials.linkedin, icon: Linkedin },
    { label: 'GitHub', href: BRAND.socials.github, icon: Github },
  ].filter((item) => Boolean(item.href));

  return (
    <footer className="border-t border-white/[0.08] bg-[#050507]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-md"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-gradient-to-br from-[#8B5CF6]/25 to-[#3B82F6]/20">
                <Hexagon className="h-4 w-4 text-white" strokeWidth={2} />
              </span>
              <span className="font-[family-name:var(--font-outfit)] text-lg font-bold tracking-[0.04em] text-white">
                {BRAND.logoMark}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              Building digital experiences that help businesses grow.
            </p>
            <p className="mt-2 text-xs text-[#71717A]">
              {BRAND.ownerName} · {BRAND.location}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#A1A1AA]">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#D4D4D8] transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column (Primary WhatsApp + Secondary Email) */}
          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#A1A1AA]">
              Get in Touch
            </p>
            <div className="mt-4 space-y-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm font-medium text-white transition-colors hover:text-[#C4B5FD]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#8B5CF6]" />
                <span className="font-mono tabular-nums">{BRAND.whatsappDisplay}</span>
                <span className="text-xs text-[#A1A1AA]">· WhatsApp</span>
              </a>

              <a
                href={BRAND.mailtoUrl}
                className="flex items-center gap-2.5 text-sm text-[#D4D4D8] transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#3B82F6]" />
                <span className="truncate">{BRAND.email}</span>
              </a>
            </div>

            {configuredSocials.length > 0 && (
              <div className="mt-5 flex items-center gap-3">
                {configuredSocials.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-[#D4D4D8] transition-colors hover:border-[#8B5CF6]/55 hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.07] pt-7 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>© 2026 {BRAND.studioName}. All Rights Reserved.</p>
          <p>Serving businesses across {BRAND.workingArea}.</p>
        </div>
      </div>
    </footer>
  );
}
