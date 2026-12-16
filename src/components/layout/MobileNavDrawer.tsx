'use client';

import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  Search,
  Home,
  BrainCircuit,
  Compass,
  Sparkles,
  LayoutDashboard,
  Zap,
  PackageCheck,
  Wrench,
  Briefcase,
  Tag,
  PhoneCall,
  ShieldCheck,
  ArrowRight,
  ChevronRight,
  ShoppingBag,
  Layers,
} from 'lucide-react';
import { NavLogoutButton } from './NavLogoutButton';
import { LanguageNavToggle } from './LanguageNavToggle';
import { ThemeSwitcher } from './ThemeSwitcher';

interface SessionLike {
  user?: {
    name?: string | null;
    email?: string | null;
    role?: string | null;
  } | null;
}

interface MobileNavDrawerProps {
  session: SessionLike | null;
  controlledOpen?: boolean;
  onClose?: () => void;
  hideTrigger?: boolean;
}

export function MobileNavDrawer({
  session,
  controlledOpen,
  onClose,
  hideTrigger = false,
}: MobileNavDrawerProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const pathname = usePathname();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  const handleClose = () => {
    if (isControlled && onClose) {
      onClose();
    } else {
      setInternalOpen(false);
    }
    requestAnimationFrame(() => returnFocusRef.current?.focus());
  };

  // Close drawer on browser history navigation
  useEffect(() => {
    const onPopState = () => handleClose();
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    returnFocusRef.current = (document.activeElement as HTMLElement | null) ?? triggerRef.current;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => searchInputRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleClose();
        return;
      }

      if (event.key !== 'Tab' || !drawerRef.current) return;
      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) {
        event.preventDefault();
        drawerRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
    // handleClose is intentionally read from the active render when opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const isAdmin =
    session?.user?.role === 'ADMIN' ||
    session?.user?.role === 'SUPER_ADMIN' ||
    session?.user?.role === 'admin';

  const menuSections = [
    {
      title: 'SANDY DIGITAL HUB & MIND ARENA',
      items: [
        { label: 'Home Overview', path: '/', icon: Home },
        {
          label: 'Mind Arena (6 Games)',
          path: '/mind-arena',
          icon: BrainCircuit,
          badge: 'LIVE',
          color: 'text-[#22D3EE] bg-[#22D3EE]/10 border-[#22D3EE]/30',
        },
        { label: 'Explore Future Worlds', path: '/explore', icon: Compass },
        { label: 'Daily Discovery & Rankings', path: '/discover', icon: Sparkles },
        { label: 'Personal Dashboard', path: '/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      title: 'DIGITAL SERVICES & UTILITIES',
      items: [
        { label: 'Citizen Services Catalog', path: '/services', icon: Zap },
        { label: 'My Requested Services', path: '/requests', icon: ShoppingBag },
        { label: 'Track Service Request', path: '/track-order', icon: PackageCheck },
        { label: 'Free Digital Tools Hub', path: '/tools', icon: Wrench },
      ],
    },
    {
      title: 'SANDY DIGITAL STUDIO & SUPPORT',
      items: [
        { label: 'Sandy Digital Studio', path: '/studio', icon: Briefcase },
        { label: 'Portfolio & Case Studies', path: '/portfolio', icon: Layers },
        { label: 'Development Packages', path: '/pricing', icon: Tag },
        { label: 'Support & Help Center', path: '/support', icon: PhoneCall },
      ],
    },
  ];

  const drawerContent = (
    <div ref={drawerRef} tabIndex={-1} className="fixed inset-0 z-[999999] overflow-hidden outline-none" role="dialog" aria-modal="true" aria-labelledby="mobile-navigation-title">
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        aria-hidden="true"
      />

      <aside className="fixed top-0 right-0 bottom-0 h-full w-full max-w-sm bg-[#090D18] text-slate-100 shadow-2xl border-l border-[#8B5CF6]/25 flex flex-col z-10 overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-white/10 bg-[#090D18] flex items-center justify-between gap-3 shrink-0">
          <Link href="/" onClick={handleClose} className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl overflow-hidden ring-1 ring-[#8B5CF6]/40 shrink-0">
              <Image src="/icon.svg" alt="SDH" width={32} height={32} className="w-full h-full object-contain" priority />
            </div>
            <div className="min-w-0">
              <div id="mobile-navigation-title" className="font-display text-sm font-bold text-white truncate">SANDY DIGITAL HUB</div>
              <div className="text-[10px] font-mono-tech text-[#22D3EE] truncate">Explore Beyond Ordinary.</div>
            </div>
          </Link>

          <button
            type="button"
            onClick={handleClose}
            className="min-h-11 min-w-11 rounded-xl bg-[#17152B] hover:bg-[#8B5CF6]/25 text-slate-300 hover:text-white transition-colors flex items-center justify-center cursor-pointer border border-white/10 active:scale-95"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Search Bar */}
        <div className="p-4 border-b border-white/10 shrink-0">
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#22D3EE] pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Jump to game, world, or tool..."
              aria-label="Search navigation menu"
              className="w-full min-h-11 bg-[#17152B] border border-[#8B5CF6]/25 focus:border-[#22D3EE] rounded-xl pl-10 pr-9 py-2.5 text-xs font-medium text-white placeholder:text-slate-400 outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-300 hover:text-white bg-white/10 rounded-full min-h-11 min-w-11 flex items-center justify-center cursor-pointer"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Navigation Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 no-scrollbar">
          {isAdmin && (
            <div className="bg-gradient-to-r from-[#8B5CF6]/25 to-[#22D3EE]/15 p-4 rounded-2xl border border-[#8B5CF6]/40 text-white space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono-tech uppercase tracking-wider bg-[#8B5CF6] px-2.5 py-0.5 rounded-full">
                  ADMIN MODE
                </span>
                <ShieldCheck size={17} className="text-[#22D3EE]" />
              </div>
              <div className="font-display text-sm font-bold">Platform Control Center</div>
              <Link
                href="/admin"
                onClick={handleClose}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#090D18] font-bold text-xs hover:bg-slate-100 transition-colors w-full justify-center"
              >
                <span>Open Admin Console</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          )}

          {menuSections.map((section) => {
            const filteredItems = section.items.filter(
              (item) =>
                !searchQuery.trim() ||
                item.label.toLowerCase().includes(searchQuery.toLowerCase().trim()),
            );

            if (filteredItems.length === 0) return null;

            return (
              <div key={section.title} className="space-y-2">
                <div className="text-[10px] font-mono-tech font-semibold text-slate-400 uppercase tracking-widest px-1">
                  {section.title}
                </div>

                <div className="space-y-1.5">
                  {filteredItems.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                      item.path === '/'
                        ? pathname === '/'
                        : Boolean(pathname === item.path || pathname?.startsWith(`${item.path}/`));

                    return (
                      <Link
                        key={item.path}
                        href={item.path}
                        onClick={handleClose}
                        className={`flex min-h-11 items-center justify-between p-3 rounded-xl text-xs transition-all group border active:scale-[0.99] ${
                          isActive
                            ? 'bg-[#17152B] border-[#8B5CF6]/55 text-white font-semibold'
                            : 'bg-[#17152B]/45 hover:bg-[#17152B] text-slate-300 hover:text-white border-white/5 hover:border-[#8B5CF6]/30'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                              isActive
                                ? 'bg-[#8B5CF6] text-white'
                                : 'bg-white/5 text-slate-300 group-hover:text-[#22D3EE]'
                            }`}
                          >
                            <Icon size={16} />
                          </div>
                          <span className="truncate">{item.label}</span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {'badge' in item && item.badge && (
                            <span
                              className={`text-[9.5px] font-mono-tech font-bold uppercase px-2 py-0.5 rounded-full border ${
                                'color' in item && item.color ? item.color : ''
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                          <ChevronRight size={14} className="shrink-0 text-slate-500 group-hover:text-slate-200" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Auth Block */}
        <div className="p-4 border-t border-white/10 bg-[#090D18] shrink-0 space-y-2">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#17152B] px-3 py-2">
            <span className="text-xs font-medium text-slate-300">Language</span>
            <LanguageNavToggle theme="dark" />
            <ThemeSwitcher compact />
          </div>
          {session ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#17152B] border border-white/10">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#8B5CF6] text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {session.user?.name ? session.user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">
                      {session.user?.name || 'User Account'}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">{session.user?.email}</div>
                  </div>
                </div>

                <Link
                  href="/dashboard"
                  onClick={handleClose}
                  className="px-3 py-1.5 rounded-lg bg-[#8B5CF6]/20 hover:bg-[#8B5CF6]/35 text-[#22D3EE] text-xs font-semibold border border-[#8B5CF6]/35 transition-colors shrink-0"
                >
                  Dashboard
                </Link>
              </div>

              <NavLogoutButton className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold transition-all cursor-pointer h-9" />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/login"
                onClick={handleClose}
                className="py-2.5 px-4 rounded-xl bg-[#17152B] border border-white/15 text-slate-100 text-xs font-semibold hover:bg-white/10 text-center transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                onClick={handleClose}
                className="py-2.5 px-4 rounded-xl bg-[#8B5CF6] text-white text-xs font-semibold hover:bg-[#7C3AED] text-center transition-all"
              >
                Create Account
              </Link>
            </div>
          )}
        </div>
      </aside>
    </div>
  );

  return (
    <>
      {!hideTrigger && (
        <button
          type="button"
          ref={triggerRef}
          onClick={() => setInternalOpen(true)}
          className="min-h-11 min-w-11 rounded-xl bg-[#17152B] hover:bg-[#8B5CF6]/25 text-slate-100 transition-all cursor-pointer border border-white/10 flex items-center justify-center active:scale-95"
          aria-label="Open Navigation Drawer"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}

      {isOpen && mounted && createPortal(drawerContent, document.body)}
    </>
  );
}
