'use client';

import Link from 'next/link';
import { Play } from 'lucide-react';
import { NotificationBell } from '@/components/layout/NotificationBell';
import { CartDrawer } from '@/components/cart/CartDrawer';

export function BrandSwitcherBanner() {
  return (
    <nav
      aria-label="SANDY DIGITAL HUB Switcher"
      className="relative z-30 hidden w-full border-b border-[var(--sdh-border)] bg-[var(--sdh-header)] px-3.5 py-2 text-xs text-[var(--sdh-text-secondary)] backdrop-blur-xl sm:px-6 lg:block"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 sm:gap-3">
        {/* Left: Official Platform Telemetry Indicator */}
        <div className="flex items-center gap-2 text-[11px] font-medium text-[var(--sdh-text-muted)] text-center sm:text-left">
          <span className="w-2 h-2 rounded-full bg-[var(--sdh-accent)] shrink-0" aria-hidden="true" />
          <span className="font-display font-bold text-[var(--sdh-text)] uppercase tracking-wider text-[10px]">
            SANDY DIGITAL HUB
          </span>
          <span className="hidden sm:inline text-slate-500">·</span>
          <span className="hidden sm:inline font-mono-tech text-[11px] text-[#22D3EE]/90">
            sandydigitalhub.org
          </span>
          <span className="hidden xl:inline text-slate-400">— Explore Beyond Ordinary.</span>
        </div>

        {/* Utility actions; section navigation lives in the persistent sidebar. */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap justify-center">
          <div className="hidden lg:flex items-center gap-2">
            <Link
              href="/mind-arena/reaction-rush"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--sdh-button)] px-3 text-xs font-semibold text-white transition-colors hover:bg-[var(--sdh-primary-hover)]"
            >
              <Play size={14} aria-hidden="true" />
              <span>Quick Launch</span>
            </Link>
            <NotificationBell placement="down" align="right" theme="dark" />
            <CartDrawer theme="dark" />
          </div>
        </div>
      </div>
    </nav>
  );
}
