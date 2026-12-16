'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Home, BrainCircuit, Compass, Sparkles, Menu } from 'lucide-react';
import { MobileNavDrawer } from '@/components/layout/MobileNavDrawer';
import { NotificationBell } from '@/components/layout/NotificationBell';
import { CartDrawer } from '@/components/cart/CartDrawer';

interface SessionLike {
  user?: {
    name?: string | null;
    email?: string | null;
    role?: string | null;
  } | null;
}

interface MobileBottomNavProps {
  session: SessionLike | null;
}

export function MobileBottomNav({ session }: MobileBottomNavProps) {
  const pathname = usePathname();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Arena', path: '/mind-arena', icon: BrainCircuit },
    { label: 'Explore', path: '/explore', icon: Compass },
    { label: 'Discover', path: '/discover', icon: Sparkles },
  ];

  return (
    <>
      <header className="sdh-mobile-header lg:hidden sticky top-0 z-40 w-full border-b border-[var(--sdh-border)] bg-[var(--sdh-header)] text-[var(--sdh-text)] backdrop-blur-2xl">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-2 px-3 sm:px-6">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] text-[var(--sdh-text)] transition-colors hover:bg-[var(--sdh-bg-soft)] active:scale-95"
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            aria-expanded={isDrawerOpen}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
          <Link href="/" className="flex min-w-0 flex-1 items-center gap-2 group">
            <span className="h-8 w-8 shrink-0 overflow-hidden rounded-xl ring-1 ring-[var(--sdh-border)]">
              <Image src="/icon.svg" alt="" width={32} height={32} className="h-full w-full object-contain" priority />
            </span>
            <span className="min-w-0 truncate font-display text-xs font-bold tracking-tight sm:text-sm">
              SANDY DIGITAL HUB
            </span>
          </Link>
          <div className="flex shrink-0 items-center gap-1">
            <NotificationBell
              theme="dark"
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)]"
            />
            <CartDrawer
              theme="dark"
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)]"
            />
          </div>
        </div>
      </header>

      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--sdh-border)] bg-[var(--sdh-header)] px-2 pb-[max(.45rem,env(safe-area-inset-bottom))] pt-1.5 shadow-[0_-12px_38px_-18px_rgba(20,12,45,.48)] backdrop-blur-2xl"
        aria-label="Mobile Navigation"
      >
        <div className="grid grid-cols-5 gap-1.5 max-w-md mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.path === '/'
                ? pathname === '/'
                : Boolean(pathname === item.path || pathname?.startsWith(`${item.path}/`));

            return (
              <Link
                key={item.path}
                href={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 transition-all duration-200 ${
                  isActive
                    ? 'border border-[var(--sdh-primary)] bg-[color-mix(in_srgb,var(--sdh-primary)_16%,var(--sdh-surface))] text-[var(--sdh-primary)] shadow-[0_8px_20px_-14px_var(--sdh-primary)]'
                    : 'border border-transparent text-[var(--sdh-text-muted)] hover:border-[var(--sdh-border-subtle)] hover:bg-[var(--sdh-surface)] hover:text-[var(--sdh-text)]'
                }`}
              >
                <Icon
                  size={18}
                  className={isActive ? 'stroke-[2.4] text-[var(--sdh-primary)]' : 'stroke-[1.9] text-[var(--sdh-text-muted)]'}
                />
                <span
                  className={`text-[10.5px] tracking-tight leading-none ${
                    isActive ? 'font-bold text-[var(--sdh-text)]' : 'font-semibold text-[var(--sdh-text-secondary)]'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl border border-transparent px-1 py-1.5 text-[var(--sdh-text-secondary)] transition-all duration-200 hover:border-[var(--sdh-border-subtle)] hover:bg-[var(--sdh-surface)] hover:text-[var(--sdh-text)] cursor-pointer"
            aria-label="Open Full Menu"
          >
            <Menu size={18} className="stroke-[2]" />
            <span className="text-[10.5px] font-semibold tracking-tight leading-none">
              Menu
            </span>
          </button>
        </div>
      </nav>

      <MobileNavDrawer
        session={session}
        controlledOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        hideTrigger={true}
      />
    </>
  );
}
