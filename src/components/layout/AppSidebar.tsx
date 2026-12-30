'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import {
  Home,
  BrainCircuit,
  Compass,
  Sparkles,
  LayoutDashboard,
  Zap,
  PackageCheck,
  ShoppingBag,
  Wrench,
  Calculator,
  Briefcase,
  Tag,
  PhoneCall,
  LogIn,
  UserPlus,
  Layers,
  Binary,
  PanelLeftClose,
  PanelLeftOpen,
  FileCheck,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useSidebar } from '@/context/SidebarContext';
import { LanguageNavToggle } from '@/components/layout/LanguageNavToggle';
import { UserNavMenu } from '@/components/layout/UserNavMenu';
import { Button } from '@/components/ui/button';
import { ThemeSwitcher } from '@/components/layout/ThemeSwitcher';

interface NavItem {
  key: string;
  label: string;
  path: string;
  icon: LucideIcon;
  badge?: {
    text: string;
    variant: 'purple' | 'cyan' | 'green';
  };
  target?: '_blank' | '_self' | '_parent' | '_top';
}

const platformCoreItems: NavItem[] = [
  { key: 'Home', label: 'Home', path: '/', icon: Home },
  {
    key: 'Mind Arena',
    label: 'Mind Arena',
    path: '/mind-arena',
    icon: BrainCircuit,
    badge: { text: '6', variant: 'cyan' },
  },
  { key: 'Explore', label: 'Explore Worlds', path: '/explore', icon: Compass },
  { key: 'Discover', label: 'Discover', path: '/discover', icon: Sparkles },
  { key: 'Dashboard', label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
];

const ecosystemNavItems: NavItem[] = [
  { key: 'Services', label: 'Citizen Services', path: '/services', icon: Zap },
  {
    key: 'Track Order',
    label: 'Track Request',
    path: '/track-order',
    icon: PackageCheck,
    badge: { text: 'LIVE', variant: 'green' },
  },
  { key: 'My Requests', label: 'My Requests', path: '/requests', icon: ShoppingBag },
  { key: 'Tools', label: 'Free Tools', path: '/tools', icon: Wrench },
  { key: 'Studio', label: 'Digital Studio', path: '/studio', icon: Briefcase },
  { key: 'Support', label: 'Support & Help', path: '/support', icon: PhoneCall },
  { key: 'Portfolio', label: 'SANDY CODER Portfolio', path: '/portfolio', icon: Layers },
  { key: 'Binary Hub', label: 'Binary Language Hub', path: '/binary-language-hub', icon: Binary },
];

const studioMainNavItems: NavItem[] = [
  { key: 'Studio Home', label: 'Studio Overview', path: '/studio', icon: Briefcase },
  { key: 'Studio Services', label: 'Tech & App Services', path: '/studio#services', icon: Zap },
  { key: 'Portfolio', label: 'Featured Portfolio', path: '/portfolio', icon: Layers },
  { key: 'Pricing', label: 'Studio Packages', path: '/pricing', icon: Tag },
  { key: 'Calculator', label: 'Project Calculator', path: '/calculator', icon: Calculator },
  {
    key: 'Start Project',
    label: 'Start a Project',
    path: '/studio#quote',
    icon: FileCheck,
    badge: { text: 'QUOTE', variant: 'green' },
  },
];

const studioSecondaryNavItems: NavItem[] = [
  { key: 'Platform Home', label: 'SANDY DIGITAL HUB', path: '/', icon: Home },
  { key: 'Mind Arena', label: 'Mind Arena Games', path: '/mind-arena', icon: BrainCircuit },
  { key: 'Services', label: 'Citizen Services', path: '/services', icon: Zap },
  { key: 'Support', label: 'Support Center', path: '/support', icon: PhoneCall },
];

interface SessionUserLike {
  name?: string | null;
  email?: string | null;
  role?: string | null;
  image?: string | null;
}

interface AppSidebarProps {
  initialSession?: { user?: SessionUserLike | null } | null;
}

export function AppSidebar({ initialSession }: AppSidebarProps = {}) {
  const pathname = usePathname();
  const { data: clientSession } = useSession();
  const session = clientSession || initialSession;
  const { t } = useLanguage();
  const { isCollapsed, toggleCollapse } = useSidebar();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const isStudio = pathname?.startsWith('/studio');

  const renderNavList = (items: NavItem[]) => (
    <ul className="space-y-1">
      {items.map((item) => {
        const Icon = item.icon;
        const cleanPath = item.path.split('#')[0];
        const isActive =
          cleanPath === '/'
            ? pathname === '/'
            : Boolean(pathname === cleanPath || pathname?.startsWith(`${cleanPath}/`));
        const translatedLabel = t(item.key, item.label);

        if (isCollapsed) {
          return (
            <li key={item.path} className="flex justify-center">
              <Link
                href={item.path}
                target={item.target}
                rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
                title={translatedLabel}
                className={`min-h-11 min-w-11 rounded-xl flex items-center justify-center transition-colors relative ${
                  isActive
                    ? 'bg-[var(--sdh-button)] text-white border border-[var(--sdh-button)] shadow-sm'
                    : 'text-[var(--sdh-text-muted)] hover:text-[var(--sdh-text)] hover:bg-[var(--sdh-surface)]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={18} className={isActive ? 'stroke-[2.2]' : 'stroke-[1.8]'} />
                {item.badge?.variant === 'cyan' && !isActive && (
                  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />
                )}
              </Link>
            </li>
          );
        }

        return (
          <li key={item.path}>
            <Link
              href={item.path}
              target={item.target}
              rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
              className={`group flex min-h-11 items-center justify-between px-3 py-2 rounded-xl text-[13px] transition-all ${
                isActive
                  ? 'bg-[var(--sdh-button)] text-white border border-[var(--sdh-button)] shadow-sm'
                  : 'text-[var(--sdh-text-muted)] hover:text-[var(--sdh-text)] hover:bg-[var(--sdh-surface)]'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon
                  size={17}
                  className={`shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#22D3EE] stroke-[2.2]'
                      : 'text-[var(--sdh-text-muted)] group-hover:text-[var(--sdh-primary)] stroke-[1.8]'
                  }`}
                />
                <span className="truncate">{translatedLabel}</span>
              </div>

              {item.badge && (
                <span
                  className={`text-[9.5px] font-mono-tech font-bold px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0 ml-1.5 ${
                    item.badge.variant === 'cyan'
                      ? 'bg-[#22D3EE]/15 text-[#22D3EE] border border-[#22D3EE]/30'
                      : item.badge.variant === 'green'
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                        : 'bg-[#8B5CF6]/20 text-[#C4B5FD] border border-[#8B5CF6]/35'
                  }`}
                >
                  {item.badge.text}
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <aside
      aria-label="Primary Navigation"
      className={`hidden lg:flex fixed top-0 left-0 bottom-0 ${
        isCollapsed ? 'w-[72px]' : 'w-[272px]'
      } bg-[var(--sdh-sidebar)] text-[var(--sdh-text-secondary)] border-r border-[var(--sdh-border)] z-40 flex-col justify-between overflow-visible transition-all duration-300 ease-in-out`}
    >
      {/* Top Brand Header & Collapse Control */}
      <div
        className={`${
          isCollapsed ? 'py-3.5 px-2 flex-col gap-2.5 min-h-[88px]' : 'h-[72px] px-3.5 justify-between'
        } border-b border-[var(--sdh-border-subtle)] bg-[var(--sdh-sidebar)] flex items-center shrink-0 transition-all`}
      >
        {isCollapsed ? (
          <>
            <Link
              href="/"
              className="w-10 h-10 rounded-xl overflow-hidden hover:scale-105 transition-transform shrink-0 flex items-center justify-center ring-1 ring-[#8B5CF6]/35 mt-0.5"
              aria-label="SANDY DIGITAL HUB"
              title="SANDY DIGITAL HUB"
            >
              <Image src="/icon.svg" alt="SDH" width={38} height={38} className="w-full h-full object-contain" />
            </Link>
            <button
              onClick={toggleCollapse}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#17152B] transition-colors cursor-pointer"
              aria-label="Expand Sidebar"
              title="Expand Sidebar"
            >
              <PanelLeftOpen size={16} />
            </button>
          </>
        ) : (
          <>
            <Link href="/" className="flex items-center gap-2.5 group min-w-0">
              <div className="w-9 h-9 rounded-xl overflow-hidden shrink-0 flex items-center justify-center ring-1 ring-[#8B5CF6]/40 transition-transform group-hover:scale-105">
                <Image src="/icon.svg" alt="SDH" width={36} height={36} className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-display text-[14px] font-bold tracking-tight text-white leading-none truncate">
                  SANDY DIGITAL HUB
                </span>
                <span className="text-[9.5px] font-mono-tech uppercase tracking-[0.14em] text-[#22D3EE] leading-tight mt-1">
                  {isStudio ? 'Digital Studio' : 'Explore Beyond Ordinary'}
                </span>
              </div>
            </Link>
            <button
              onClick={toggleCollapse}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#17152B] transition-colors cursor-pointer shrink-0 ml-1"
              aria-label="Collapse Sidebar"
              title="Collapse Sidebar"
            >
              <PanelLeftClose size={16} />
            </button>
          </>
        )}
      </div>

      {/* Scrollable Navigation Body */}
      <div className="relative min-h-0 flex-1 overflow-y-auto scroll-smooth px-3 py-3 pb-8 space-y-5 no-scrollbar after:sticky after:bottom-0 after:block after:h-6 after:-mt-6 after:bg-gradient-to-t after:from-[var(--sdh-sidebar)] after:to-transparent after:pointer-events-none">
        {!isCollapsed && (
          <div className="p-2.5 rounded-xl bg-[var(--sdh-surface)] border border-[var(--sdh-border)] text-left">
            <div className="text-[9px] font-mono-tech uppercase tracking-widest text-[#22D3EE]">
              FLAGSHIP EXPERIENCE
            </div>
            <Link
              href="/mind-arena"
              className="mt-0.5 flex min-h-11 items-center justify-between text-[13px] font-display font-bold text-white hover:text-[#22D3EE] transition-colors"
            >
              <span>MIND ARENA</span>
              <span className="text-[10px] font-mono-tech px-1.5 py-0.5 rounded bg-[#8B5CF6]/25 text-[#C4B5FD]">
                PLAY
              </span>
            </Link>
            <p className="text-[11px] text-[var(--sdh-text-muted)] truncate mt-0.5">
              6 Interactive Mental Skill Games
            </p>
          </div>
        )}

        <div>
          {!isCollapsed && (
            <div className="text-[10px] font-mono-tech font-bold uppercase tracking-widest text-[var(--sdh-text-muted)] px-3 mb-1.5">
              {isStudio ? 'Studio Workspace' : 'Platform Core'}
            </div>
          )}
          {renderNavList(isStudio ? studioMainNavItems : platformCoreItems)}
        </div>

        <div>
          {!isCollapsed ? (
            <div className="text-[10px] font-mono-tech font-semibold uppercase tracking-widest text-slate-400 px-3 mb-1.5">
              {isStudio ? 'Switch Platform' : 'Digital Ecosystem'}
            </div>
          ) : (
            <div className="w-6 h-px bg-white/10 mx-auto my-2" />
          )}
          {renderNavList(isStudio ? studioSecondaryNavItems : ecosystemNavItems)}
        </div>
      </div>

      {/* Bottom Utility Actions & User Profile */}
      <div
        className={`p-3 border-t border-[var(--sdh-border-subtle)] bg-[var(--sdh-sidebar)] shrink-0 ${
          isCollapsed ? 'flex flex-col items-center gap-2.5' : 'space-y-2'
        }`}
      >
        {!isCollapsed ? (
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-[var(--sdh-surface)] border border-[var(--sdh-border-subtle)] flex-1">
              <span className="text-[11px] font-medium text-[var(--sdh-text-muted)]">Language</span>
              <LanguageNavToggle placement="up" theme="dark" />
            </div>
            <ThemeSwitcher />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 py-1">
            <LanguageNavToggle placement="up" compact={true} theme="dark" />
            <ThemeSwitcher compact />
          </div>
        )}

        {session?.user ? (
          isCollapsed ? (
            <Link
              href="/dashboard"
              title="User Dashboard"
              className="w-9 h-9 rounded-xl bg-[#8B5CF6] text-white flex items-center justify-center text-xs font-bold shadow-xs hover:scale-105 transition-transform"
            >
              {session.user.name?.[0]?.toUpperCase() || 'U'}
            </Link>
          ) : (
            <UserNavMenu user={session.user} placement="up" fullWidth={true} theme="dark" />
          )
        ) : isCollapsed ? (
          <Link
            href="/login"
            title="Login"
            className="w-9 h-9 rounded-xl bg-[#17152B] hover:bg-[#8B5CF6]/25 text-slate-300 hover:text-white flex items-center justify-center text-xs font-semibold border border-white/10 transition-colors"
            aria-label="Login"
          >
            <LogIn size={15} />
          </Link>
        ) : (
          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <Link href="/login" className="w-full">
              <Button
                variant="outline"
                size="sm"
                className="w-full text-xs font-semibold rounded-lg border-white/15 bg-[#17152B] text-slate-200 hover:bg-white/10 hover:text-white transition-all h-9 cursor-pointer"
              >
                <LogIn size={13} className="mr-1" /> Sign In
              </Button>
            </Link>
            <Link href="/signup" className="w-full">
              <Button
                size="sm"
                className="w-full text-xs font-semibold rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white shadow-xs transition-all h-9 cursor-pointer"
              >
                <UserPlus size={13} className="mr-1" /> Join
              </Button>
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
}
