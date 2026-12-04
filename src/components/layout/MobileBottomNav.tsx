'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BrainCircuit, Compass, Sparkles, Menu } from 'lucide-react';
import { MobileNavDrawer } from '@/components/layout/MobileNavDrawer';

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
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#090D18]/95 backdrop-blur-xl border-t border-[#8B5CF6]/25 shadow-[0_-8px_28px_rgba(9,13,24,0.7)] px-2 py-1.5"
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
                className={`min-h-[44px] flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-[#17152B] border border-[#8B5CF6]/55 text-[#22D3EE] shadow-xs'
                    : 'bg-transparent border border-transparent text-slate-400 hover:text-slate-100 hover:bg-white/5'
                }`}
              >
                <Icon
                  size={17}
                  className={isActive ? 'stroke-[2.3] text-[#22D3EE]' : 'stroke-[1.9] text-slate-300'}
                />
                <span
                  className={`text-[10px] tracking-tight mt-0.5 leading-none ${
                    isActive ? 'font-bold text-white' : 'font-medium text-slate-300'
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
            className="min-h-[44px] flex flex-col items-center justify-center py-1 px-1 rounded-xl bg-transparent border border-transparent text-slate-300 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
            aria-label="Open Full Menu"
          >
            <Menu size={17} className="stroke-[2] text-slate-200" />
            <span className="text-[10px] font-medium text-slate-300 tracking-tight mt-0.5 leading-none">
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
