import Link from 'next/link';
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Compass,
  Clock,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { FUTURE_EXPERIENCE_MODULES } from '@/lib/mind-arena/types';
import {
  GlassPanel,
  PlatformBadge,
  SectionHeader,
} from '@/components/platform/DesignPrimitives';

const LIVE_WORLDS = [
  {
    slug: 'mind-arena',
    title: 'Mind Arena',
    subtitle: 'Flagship Cognitive Gaming',
    description:
      'Six playable reflex, memory, numerical speed, logic, and perception challenges engineered for zero-friction browser play.',
    href: '/mind-arena',
    badge: 'LIVE FLAGSHIP',
    icon: BrainCircuit,
    tone: 'cyan' as const,
  },
  {
    slug: 'digital-tools',
    title: 'Browser Utility Suite',
    subtitle: 'Zero-Upload Local Utilities',
    description:
      'Instant browser tools including image compression, cropping, PDF conversion, QR generation, and password strength generators.',
    href: '/tools',
    badge: 'LIVE TOOLS',
    icon: Wrench,
    tone: 'purple' as const,
  },
  {
    slug: 'citizen-services',
    title: 'Citizen & Form Facilitation',
    subtitle: 'SARA Digital Services Hub — A Sandy Digital Hub Initiative',
    description:
      'Independent guided assistance for document applications, request tracking, partner center lookups, and verification checklists.',
    href: '/services',
    badge: 'LIVE PORTAL',
    icon: ShieldCheck,
    tone: 'emerald' as const,
  },
  {
    slug: 'digital-studio',
    title: 'Sandy Digital Studio',
    subtitle: 'Full-Stack Web & App Engineering',
    description:
      'Custom web applications, UI/UX engineering, interactive digital products, transparent project pricing, and portfolio case studies.',
    href: '/studio',
    badge: 'STUDIO',
    icon: Code2,
    tone: 'purple' as const,
  },
];

export function PlatformWorldsSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-transparent border-b border-[var(--sdh-border-subtle)]">
      <div className="container mx-auto max-w-7xl space-y-12">
        <SectionHeader
          eyebrow="Platform Ecosystem"
          eyebrowTone="cyan"
          title="One Connected Digital Universe"
          description="Explore active divisions today and take a first look at experiences coming soon."
          action={
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 rounded-xl bg-[#17152B] hover:bg-[#1E1B3A] border border-white/15 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-100 transition-colors"
            >
              <Compass size={16} className="text-[#22D3EE]" />
              <span>Open Full Explore Directory</span>
              <ArrowRight size={15} />
            </Link>
          }
        />

        {/* Active Live Worlds */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {LIVE_WORLDS.map((world) => {
            const Icon = world.icon;
            return (
              <Link
                key={world.slug}
                href={world.href}
                className="group rounded-3xl p-6 sdh-glass hover:border-[var(--sdh-primary)] transition-all duration-300 flex flex-col justify-between space-y-5 hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-[#17152B] border border-[#8B5CF6]/35 text-[#22D3EE] flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <PlatformBadge tone={world.tone}>{world.badge}</PlatformBadge>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[11px] font-mono-tech text-[#22D3EE]">{world.subtitle}</div>
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-[#22D3EE] transition-colors">
                      {world.title}
                    </h3>
                    <p className="text-xs text-slate-300/90 leading-relaxed">{world.description}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-slate-200 group-hover:text-[#22D3EE]">
                  <span>Open World</span>
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Upcoming Horizon Modules (Strictly marked Coming Soon) */}
        <GlassPanel className="p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="space-y-1">
              <div className="text-[11px] font-mono-tech uppercase tracking-wider text-amber-300">
                On the Horizon
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                Future SANDY DIGITAL HUB Modules
              </h3>
            </div>
            <PlatformBadge tone="amber">
              <Clock size={12} /> Coming Soon Roadmap
            </PlatformBadge>
          </div>

          <div className="-mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:px-0 md:pb-0 lg:grid-cols-4">
            {FUTURE_EXPERIENCE_MODULES.map((mod) => (
              <Link
                key={mod.slug}
                href={mod.href}
                className="w-[min(84vw,20rem)] shrink-0 snap-start rounded-2xl bg-[var(--sdh-surface)] border border-[var(--sdh-border-subtle)] hover:border-[var(--sdh-primary)] p-5 space-y-2 transition-all duration-300 group hover:-translate-y-0.5 md:w-auto md:shrink"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-slate-100 group-hover:text-[#C4B5FD] transition-colors">
                    {mod.title}
                  </span>
                  <span className="text-[9.5px] font-mono-tech uppercase px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-400/25 shrink-0">
                    Coming Soon
                  </span>
                </div>
                <p className="text-[11.5px] text-slate-400 leading-relaxed">{mod.tagline}</p>
              </Link>
            ))}
          </div>
        </GlassPanel>
      </div>
    </section>
  );
}
