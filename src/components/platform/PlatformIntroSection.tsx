import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Cpu,
  Globe,
  LayoutDashboard,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { GlassPanel, SectionHeader } from '@/components/platform/DesignPrimitives';

const ARCHITECTURE_PILLARS = [
  {
    icon: Cpu,
    title: 'Purpose-Built Brain Games',
    description:
      'Mind Arena challenges are designed to feel quick, clear, and enjoyable on phones, tablets, and desktop screens.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Competitive Pay-to-Win',
    description:
      'Core games, difficulty tiers, and daily discoveries remain free for everyone. Optional future premium perks strictly cover cosmetic themes and extended personal analytics.',
  },
  {
    icon: Lock,
    title: 'Fair & Secure Play',
    description:
      'Verified competitive rankings are being prepared carefully, while practice play remains open to everyone.',
  },
  {
    icon: Globe,
    title: 'Connected Public Ecosystem',
    description:
      'Alongside interactive brain games, access real browser utilities, request tracking, and full-stack software services in one modular platform.',
  },
];

export function PlatformIntroSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="container mx-auto max-w-7xl space-y-10">
        <SectionHeader
          eyebrow="Our Platform"
          eyebrowTone="purple"
          title="Built for Precision, Fairness & Everyday Utility"
          description="SANDY DIGITAL HUB brings together playful cognitive challenges, useful digital services, and thoughtful software experiences."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ARCHITECTURE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <GlassPanel key={pillar.title} className="p-5 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/35 text-[#22D3EE] flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <h3 className="font-display text-base font-bold text-white">{pillar.title}</h3>
                <p className="text-xs text-slate-300/90 leading-relaxed">{pillar.description}</p>
              </GlassPanel>
            );
          })}
        </div>

        {/* Bottom Ecosystem Action Strip */}
        <GlassPanel elevated className="p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#22D3EE]">
              Personal Workspace & Service Gateway
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Track Activity Across Mind Arena & SANDY DIGITAL HUB
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Visit your User Dashboard to inspect account status, live service orders, and accessibility preferences, or explore verified citizen & studio services.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              <LayoutDashboard size={16} />
              <span>Open User Dashboard</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-[#090D18] hover:bg-white/10 border border-white/15 px-5 py-3 text-xs sm:text-sm font-semibold text-slate-200 transition-colors"
            >
              <BarChart3 size={16} className="text-[#22D3EE]" />
              <span>Browse Digital Services</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </GlassPanel>
      </div>
    </section>
  );
}
