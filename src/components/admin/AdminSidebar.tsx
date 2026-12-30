'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import {
  AlertOctagon,
  BarChart3,
  Bell,
  Binary,
  BrainCircuit,
  Building2,
  Code2,
  FolderCheck,
  LayoutDashboard,
  Megaphone,
  Menu,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldAlert,
  ShoppingBag,
  User,
  Users,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react';
import { AdminNotificationCenter } from './AdminNotificationCenter';

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
  badge?: number;
  external?: boolean;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

export function AdminSidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [chatAlertCount, setChatAlertCount] = useState<number>(0);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!session?.user || session.user.role !== 'ADMIN') return;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const fetchChatAlerts = async () => {
      if (document.hidden) return;
      try {
        const res = await fetch('/api/admin/chat');
        if (res.ok) {
          const data = await res.json();
          setChatAlertCount(data.alertCount || 0);
        } else if (res.status === 401 || res.status === 403) {
          if (intervalId) clearInterval(intervalId);
        }
      } catch (error) {
        console.error('Error fetching admin chat alerts:', error);
      }
    };

    void fetchChatAlerts();
    intervalId = setInterval(() => void fetchChatAlerts(), 15000);
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [session]);

  const navGroups: NavGroup[] = [
    {
      title: 'COMMAND',
      items: [
        { href: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
        { href: '/admin/mind-arena', label: 'Mind Arena & Hub', icon: BrainCircuit },
        { href: '/admin/analytics', label: 'Visitor Analytics', icon: BarChart3 },
      ],
    },
    {
      title: 'OPERATIONS',
      items: [
        { href: '/admin/orders', label: 'Orders', icon: ShoppingBag },
        { href: '/admin/partners', label: 'Partner Centers', icon: Building2 },
        { href: '/admin/services', label: 'Services', icon: Wrench },
        { href: '/admin/uploads', label: 'User Uploads', icon: FolderCheck },
        { href: '/admin/chat', label: 'Live Support Chat', icon: MessageSquare, badge: chatAlertCount },
      ],
    },
    {
      title: 'PEOPLE & COMMS',
      items: [
        { href: '/admin/users', label: 'Users', icon: Users },
        { href: '/admin/announcements', label: 'Announcements', icon: Megaphone },
        { href: '/admin/notifications', label: 'Notifications', icon: Bell },
      ],
    },
    {
      title: 'SYSTEM',
      items: [
        { href: '/admin/site-control', label: 'Site Control', icon: ShieldAlert },
        { href: '/admin/security-logs', label: 'Security Logs', icon: AlertOctagon },
        { href: '/account', label: 'Admin Account', icon: User },
      ],
    },
    {
      title: 'LIVE APPS',
      items: [
        { href: '/portfolio', label: 'Portfolio', icon: Code2, external: true },
        { href: '/binary-language-hub', label: 'Binary Hub', icon: Binary, external: true },
      ],
    },
  ];

  const isActive = (item: NavItem) =>
    item.exact ? pathname === item.href : Boolean(pathname?.startsWith(item.href));

  return (
    <>
      {/* Unified Mobile Header (< lg) */}
      <div className="sticky top-0 z-30 block lg:hidden">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#111019] px-3.5 py-2.5 text-white shadow-lg">
          <Link href="/admin" className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#090810] ring-1 ring-[#8B5CF6]/55">
              <Image src="/wolf-logo-icon.png" alt="Sandy Digital Hub wolf logo" width={32} height={32} className="h-full w-full object-cover" />
            </span>
            <div className="min-w-0 leading-tight">
              <div className="truncate sdh-display text-xs font-extrabold tracking-wide text-white">
                SANDY DIGITAL HUB
              </div>
              <div className="sdh-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#A78BFA]">
                Command Center
              </div>
            </div>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <AdminNotificationCenter />
            <Link
              href="/account"
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#7C3AED] text-xs font-bold text-white"
              title="Admin Profile"
            >
              {session?.user?.name ? session.user.name.charAt(0).toUpperCase() : 'A'}
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle admin menu"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#181624] text-[#D8D3E4] hover:text-white"
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="max-h-[80vh] space-y-4 overflow-y-auto border-b border-white/10 bg-[#111019] p-4 shadow-2xl">
            {navGroups.map((group) => (
              <div key={group.title} className="space-y-1">
                <p className="px-2 py-1 sdh-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#777181]">
                  {group.title}
                </p>
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = !item.external && isActive(item);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
                          active
                            ? 'border border-[#8B5CF6]/45 bg-[#8B5CF6]/18 text-white'
                            : 'text-[#B8B2C4] hover:bg-[#1a1728] hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon size={15} className={active ? 'text-[#A78BFA]' : 'text-[#777181]'} />
                          {item.label}
                        </span>
                        {item.badge && item.badge > 0 ? (
                          <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white">
                            {item.badge}
                          </span>
                        ) : null}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Desktop Collapsible Graphite Sidebar */}
      <aside
        className={`sticky top-0 z-30 hidden h-screen shrink-0 flex-col border-r border-white/10 bg-[#111019] text-[#D8D3E4] transition-all duration-300 lg:flex ${
          isCollapsed ? 'w-[76px] p-3' : 'w-[264px] p-4'
        }`}
      >
        <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
          {!isCollapsed && (
            <Link href="/admin" className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#090810] ring-1 ring-[#8B5CF6]/55">
                <Image src="/wolf-logo-icon.png" alt="Sandy Digital Hub wolf logo" width={36} height={36} className="h-full w-full object-cover" />
              </span>
              <div className="min-w-0 leading-tight">
                <h2 className="truncate sdh-display text-xs font-extrabold tracking-wide text-white">
                  SANDY DIGITAL HUB
                </h2>
                <span className="sdh-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#A78BFA]">
                  Control Center
                </span>
              </div>
            </Link>
          )}
          <button
            type="button"
            onClick={() => setIsCollapsed((v) => !v)}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#9B93AC] transition-colors hover:bg-white/8 hover:text-white ${
              isCollapsed ? 'mx-auto' : 'ml-auto'
            }`}
          >
            {isCollapsed ? <PanelLeftOpen size={17} className="text-[#A78BFA]" /> : <PanelLeftClose size={17} />}
          </button>
        </div>

        <nav className="no-scrollbar flex-1 space-y-5 overflow-y-auto pr-0.5" aria-label="Admin sidebar navigation">
          {navGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              {!isCollapsed && (
                <div className="px-3 py-1 sdh-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#6e677e]">
                  {group.title}
                </div>
              )}
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = !item.external && isActive(item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    title={isCollapsed ? item.label : undefined}
                    className={`group relative flex items-center rounded-xl text-xs font-semibold transition-all ${
                      isCollapsed ? 'justify-center p-2.5' : 'justify-between px-3 py-2.5'
                    } ${
                      active
                        ? 'border border-[#8B5CF6]/45 bg-[#8B5CF6]/18 text-white shadow-[0_0_24px_-12px_rgba(139,92,246,0.75)]'
                        : 'border border-transparent text-[#A8A1B8] hover:bg-white/6 hover:text-white'
                    }`}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-[#A78BFA]"
                      />
                    )}
                    <span className="flex min-w-0 items-center gap-3">
                      <Icon
                        size={17}
                        className={`shrink-0 ${
                          active ? 'text-[#C4B5FD]' : 'text-[#7f7791] group-hover:text-[#D8D3E4]'
                        }`}
                      />
                      {!isCollapsed && <span className="truncate">{item.label}</span>}
                    </span>
                    {!isCollapsed && item.badge && item.badge > 0 ? (
                      <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white">
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="mt-4 border-t border-white/10 pt-3">
          <div className={`flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#181624] p-2 ${isCollapsed ? 'justify-center' : ''}`}>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7C3AED] text-xs font-bold text-white">
              {session?.user?.name ? session.user.name.charAt(0).toUpperCase() : 'A'}
            </span>
            {!isCollapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-white">
                  {session?.user?.name || 'Admin'}
                </p>
                <p className="flex items-center gap-1.5 text-[10px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Online
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
