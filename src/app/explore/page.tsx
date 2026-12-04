import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BrainCircuit,
  Clock,
  Code2,
  Compass,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { FUTURE_EXPERIENCE_MODULES } from '@/lib/mind-arena/types';
import {
  GlassPanel,
  PlatformBadge,
  SectionHeader,
} from '@/components/platform/DesignPrimitives';

export const metadata: Metadata = {
  title: 'Explore Future Worlds | SANDY DIGITAL HUB',
  description:
    'Explore active divisions of SANDY DIGITAL HUB alongside upcoming modular worlds currently marked Coming Soon.',
};

const ACTIVE_PLATFORMS = [
  {
    title: 'Mind Arena',
    badge: 'Live Flagship',
    description:
      'Six playable cognitive games spanning reflex speed, memory recall, number sprinting, logical deduction, and visual perception.',
    href: '/mind-arena',
    cta: 'Enter Mind Arena',
    icon: BrainCircuit,
  },
  {
    title: 'Free Digital Tools',
    badge: 'Live Utilities',
    description:
      'Client-side utilities including image processing, PDF conversion, QR generation, password utilities, and word counters.',
    href: '/tools',
    cta: 'Open Utility Suite',
    icon: Wrench,
  },
  {
    title: 'Citizen & Form Services',
    badge: 'Live Services',
    description:
      'Guided facilitation requests, live order timeline tracking, document checklists, and verified partner directory.',
    href: '/services',
    cta: 'Browse Citizen Hub',
    icon: ShieldCheck,
  },
  {
    title: 'Sandy Digital Studio',
    badge: 'Engineering Studio',
    description:
      'Custom web engineering, full-stack application development, UI/UX systems, cost calculators, and case studies.',
    href: '/studio',
    cta: 'Visit Studio',
    icon: Code2,
  },
  {
    title: 'User Dashboard',
    badge: 'Workspace',
    description:
      'Manage your profile, service bookings, account links, preferences, and Mind Arena readiness status.',
    href: '/dashboard',
    cta: 'Open Dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Daily Discovery',
    badge: 'Spotlight',
    description:
      'Daily cognitive spotlight rotation and real platform readiness diagnostics.',
    href: '/discover',
    cta: 'Visit Discover',
    icon: Sparkles,
  },
];

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-[#090D18] text-slate-50 py-8 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl space-y-14">
        <SectionHeader
          eyebrow="Ecosystem Directory"
          eyebrowTone="cyan"
          title="Explore SANDY DIGITAL HUB"
          description="Live interactive destinations are ready right now. Upcoming experiential modules remain clearly marked as Coming Soon until built and verified."
        />

        {/* Active Live Worlds */}
        <div className="space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#22D3EE]">
            <Compass size={14} />
            <span>Active Live Modules ({ACTIVE_PLATFORMS.length})</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACTIVE_PLATFORMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-2xl p-6 sdh-glass hover:border-[#22D3EE]/55 transition-all flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 text-[#22D3EE] flex items-center justify-center">
                        <Icon size={20} />
                      </div>
                      <PlatformBadge tone="cyan">{item.badge}</PlatformBadge>
                    </div>
                    <h2 className="font-display text-xl font-bold text-white group-hover:text-[#22D3EE] transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#22D3EE]">
                    <span>{item.cta}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Future Experience Modules (Coming Soon Only) */}
        <div className="space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-amber-300">
              <Clock size={14} />
              <span>Upcoming Horizon Modules ({FUTURE_EXPERIENCE_MODULES.length})</span>
            </div>
            <span className="text-xs text-slate-400">
              Architectural previews only — inactive until implemented
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FUTURE_EXPERIENCE_MODULES.map((mod) => {
              const anchorId = mod.href.split('#')[1] || mod.slug;
              return (
                <GlassPanel
                  key={mod.slug}
                  className="p-6 space-y-4 border-white/10"
                >
                  <div id={anchorId} className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                      {mod.slug}
                    </span>
                    <PlatformBadge tone="amber">Coming Soon</PlatformBadge>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-bold text-white">{mod.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {mod.tagline}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/10 text-[11px] font-mono-tech text-slate-500">
                    Status: Planned Architecture
                  </div>
                </GlassPanel>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
