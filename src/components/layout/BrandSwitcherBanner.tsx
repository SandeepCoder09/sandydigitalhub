'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrainCircuit, ShieldCheck, Code2 } from 'lucide-react';
import { NotificationBell } from '@/components/layout/NotificationBell';
import { CartDrawer } from '@/components/cart/CartDrawer';

export function BrandSwitcherBanner() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) return null;

  const isStudio =
    pathname?.startsWith('/studio') ||
    pathname?.startsWith('/portfolio') ||
    pathname?.startsWith('/pricing') ||
    pathname?.startsWith('/calculator');

  const isServices =
    pathname?.startsWith('/services') ||
    pathname?.startsWith('/track-order') ||
    pathname?.startsWith('/requests') ||
    pathname?.startsWith('/partners') ||
    pathname?.startsWith('/partner-centers');

  const isArenaOrHub = !isStudio && !isServices;

  return (
    <nav
      aria-label="SANDY DIGITAL HUB Switcher"
      className="w-full bg-[#090D18]/95 backdrop-blur-md text-slate-300 text-xs border-b border-[#8B5CF6]/20 py-2 px-3.5 sm:px-6 relative z-30"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 sm:gap-3">
        {/* Left: Official Platform Telemetry Indicator */}
        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400 text-center sm:text-left">
          <span className="w-2 h-2 rounded-full bg-[#22D3EE] shrink-0" aria-hidden="true" />
          <span className="font-display font-bold text-slate-100 uppercase tracking-wider text-[10px]">
            SANDY DIGITAL HUB
          </span>
          <span className="hidden sm:inline text-slate-500">·</span>
          <span className="hidden sm:inline font-mono-tech text-[11px] text-[#22D3EE]/90">
            sandydigitalhub.org
          </span>
          <span className="hidden xl:inline text-slate-400">— Explore Beyond Ordinary.</span>
        </div>

        {/* Right: Workspace Pills + Notification & Cart */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap justify-center">
          <div className="flex items-center gap-1 p-1 bg-[#17152B]/90 rounded-2xl border border-[#8B5CF6]/25 shrink-0">
            <Link
              href="/mind-arena"
              className={`px-3 py-1 rounded-xl text-[11px] font-bold flex items-center gap-1.5 transition-all duration-200 ${isArenaOrHub
                ? 'bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/30'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
            >
              <BrainCircuit size={13} className={isArenaOrHub ? 'text-[#22D3EE]' : 'text-[#22D3EE]'} />
              <span>MIND ARENA</span>
            </Link>

            <Link
              href="/services"
              className={`px-3 py-1 rounded-xl text-[11px] font-bold flex items-center gap-1.5 transition-all duration-200 ${isServices
                ? 'bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/30'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
            >
              <ShieldCheck size={13} className={isServices ? 'text-white' : 'text-purple-400'} />
              <span>SERVICES</span>
            </Link>

            <Link
              href="/studio"
              className={`px-3 py-1 rounded-xl text-[11px] font-bold flex items-center gap-1.5 transition-all duration-200 ${isStudio
                ? 'bg-gradient-to-r from-[#8B5CF6] to-cyan-500 text-white shadow-md shadow-cyan-950/40'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
            >
              <Code2 size={13} className={isStudio ? 'text-white' : 'text-cyan-400'} />
              <span>STUDIO</span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <NotificationBell placement="down" align="right" theme="dark" />
            <CartDrawer theme="dark" />
          </div>
        </div>
      </div>
    </nav>
  );
}
