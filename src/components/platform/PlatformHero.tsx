'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  Compass,
  Cpu,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PlatformBadge, GlassPanel } from '@/components/platform/DesignPrimitives';

export function PlatformHero() {
  return (
    <section className="relative overflow-hidden bg-[#090D18] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-white/10">
      {/* Controlled Radial Illumination & Coordinate Grid */}
      <div className="pointer-events-none absolute inset-0 sdh-grid-backdrop opacity-55" />
      <div className="pointer-events-none absolute -top-24 left-1/3 w-[520px] h-[520px] rounded-full bg-[#8B5CF6]/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-[420px] h-[420px] rounded-full bg-[#22D3EE]/10 blur-[120px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Primary Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <PlatformBadge tone="cyan">
                <Sparkles size={12} /> SANDY DIGITAL HUB
              </PlatformBadge>
              <span className="text-xs font-mono-tech text-slate-400">
                sandydigitalhub.org · Public Access
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.08]">
                Explore Beyond{' '}
                <span className="bg-gradient-to-r from-[#22D3EE] via-[#8B5CF6] to-[#C4B5FD] bg-clip-text text-transparent">
                  Ordinary.
                </span>
              </h1>
              <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Welcome to SANDY DIGITAL HUB — an interactive digital experience platform led by{' '}
                <strong className="text-white font-semibold">Mind Arena</strong>, our browser-based mental skill arena alongside utility tools, web engineering studio, and facilitation services.
              </p>
            </div>

            {/* Primary Calls to Action */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
              <Link
                href="/mind-arena"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:from-[#9D74F8] hover:to-[#7C3AED] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#8B5CF6]/25 transition-all"
              >
                <BrainCircuit size={18} className="text-[#22D3EE]" />
                <span>Enter Mind Arena</span>
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/explore"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#17152B] hover:bg-[#1E1B3A] border border-white/15 hover:border-[#22D3EE]/45 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-all"
              >
                <Compass size={17} className="text-[#22D3EE]" />
                <span>Explore Digital Worlds</span>
              </Link>
            </div>

            {/* Verifiable Core Invariants */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10 text-left">
              <div className="flex items-center gap-2.5 text-xs text-slate-300">
                <ShieldCheck size={16} className="text-[#22D3EE] shrink-0" />
                <span>Instant Guest Play</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-300">
                <Cpu size={16} className="text-[#8B5CF6] shrink-0" />
                <span>6 Skill Modules Live</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-300 col-span-2 sm:col-span-1">
                <Terminal size={16} className="text-emerald-400 shrink-0" />
                <span>Free Core Access</span>
              </div>
            </div>
          </motion.div>

          {/* Right Telemetry Deck */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <GlassPanel elevated className="p-5 sm:p-6 sdh-glow-border space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                  <span className="font-mono-tech text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    PLATFORM MATRIX · LIVE
                  </span>
                </div>
                <PlatformBadge tone="purple">v2 Architecture</PlatformBadge>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#090D18]/80 border border-white/10 p-3.5 space-y-1">
                  <div className="text-[11px] font-mono-tech text-slate-400 uppercase">Flagship</div>
                  <div className="font-display text-lg font-bold text-white">MIND ARENA</div>
                  <div className="text-xs text-[#22D3EE] font-mono-tech">6 Interactive Games</div>
                </div>

                <div className="rounded-xl bg-[#090D18]/80 border border-white/10 p-3.5 space-y-1">
                  <div className="text-[11px] font-mono-tech text-slate-400 uppercase">Roadmap</div>
                  <div className="font-display text-lg font-bold text-white">7 Worlds</div>
                  <div className="text-xs text-slate-400 font-mono-tech">Coming Soon Previews</div>
                </div>
              </div>

              {/* Honest Live Gateway Shortcuts */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400">
                  Direct Entry Modules
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Link
                    href="/mind-arena/reaction-rush"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#090D18]/85 border border-white/10 hover:border-[#22D3EE]/50 text-xs font-medium text-slate-200 hover:text-white transition-colors"
                  >
                    <span>Reaction Rush</span>
                    <ArrowRight size={13} className="text-[#22D3EE]" />
                  </Link>
                  <Link
                    href="/mind-arena/memory-matrix"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#090D18]/85 border border-white/10 hover:border-[#8B5CF6]/55 text-xs font-medium text-slate-200 hover:text-white transition-colors"
                  >
                    <span>Memory Matrix</span>
                    <ArrowRight size={13} className="text-[#8B5CF6]" />
                  </Link>
                  <Link
                    href="/mind-arena/pattern-detective"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#090D18]/85 border border-white/10 hover:border-[#22D3EE]/50 text-xs font-medium text-slate-200 hover:text-white transition-colors"
                  >
                    <span>Pattern Detective</span>
                    <ArrowRight size={13} className="text-[#22D3EE]" />
                  </Link>
                  <Link
                    href="/discover"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#090D18]/85 border border-white/10 hover:border-[#8B5CF6]/55 text-xs font-medium text-slate-200 hover:text-white transition-colors"
                  >
                    <span>Daily Discovery</span>
                    <ArrowRight size={13} className="text-[#8B5CF6]" />
                  </Link>
                </div>
              </div>

              <div className="rounded-xl bg-[#17152B]/90 border border-[#8B5CF6]/25 px-3.5 py-2.5 flex items-center justify-between text-[11px] font-mono-tech text-slate-300">
                <span>Access Policy</span>
                <span className="text-[#22D3EE]">No Account Needed to Play</span>
              </div>
            </GlassPanel>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
