'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { ChevronRight, ExternalLink, LogOut, Shield, User } from 'lucide-react';
import { AdminCommandPalette } from './AdminCommandPalette';
import { AdminNotificationCenter } from './AdminNotificationCenter';

export function AdminHeader() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [profileOpen, setProfileOpen] = useState(false);

  const getTitle = (path: string) => {
    if (path === '/admin') return 'Command Overview';
    if (path.startsWith('/admin/mind-arena')) return 'Mind Arena & Integrated Modules';
    if (path.startsWith('/admin/orders')) return 'Orders Management';
    if (path.startsWith('/admin/partners')) return 'Partner Centers';
    if (path.startsWith('/admin/users')) return 'Users Management';
    if (path.startsWith('/admin/services')) return 'Services Catalog';
    if (path.startsWith('/admin/uploads')) return 'User Uploads';
    if (path.startsWith('/admin/announcements')) return 'Announcements';
    if (path.startsWith('/admin/notifications')) return 'Notification Center';
    if (path.startsWith('/admin/site-control')) return 'Site & Access Control';
    if (path.startsWith('/admin/security-logs')) return 'Security Audit Logs';
    if (path.startsWith('/admin/analytics')) return 'Visitor Analytics';
    if (path.startsWith('/admin/chat')) return 'Live Support Chat';
    return 'Admin Control Center';
  };

  return (
    <header className="sticky top-0 z-20 hidden h-16 items-center border-b border-white/10 bg-[#0d0c15]/90 backdrop-blur-xl lg:flex">
      <div className="flex w-full items-center justify-between gap-4 px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B93AC]">
            <Shield size={14} className="text-[#A78BFA]" />
            Admin
            <ChevronRight size={13} className="text-[#655F70]" />
          </span>
          <h1 className="truncate sdh-display text-sm font-bold text-white">
            {getTitle(pathname || '/admin')}
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <AdminCommandPalette />
          <AdminNotificationCenter />
          <Link
            href="/"
            target="_blank"
            className="hidden items-center gap-1.5 rounded-xl border border-white/12 bg-[#161422] px-3 py-2 text-xs font-semibold text-[#D8D3E4] transition-colors hover:border-[#8B5CF6] hover:text-white md:inline-flex"
          >
            <span>View Site</span>
            <ExternalLink size={13} />
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((v) => !v)}
              className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/12 bg-[#161422] p-1 pr-3 transition-colors hover:border-[#8B5CF6]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7C3AED] text-xs font-bold text-white">
                {session?.user?.name ? session.user.name.charAt(0).toUpperCase() : 'A'}
              </span>
              <div className="hidden text-left leading-tight sm:block">
                <div className="text-xs font-bold text-white">
                  {session?.user?.name || 'Admin'}
                </div>
                <div className="sdh-mono text-[9px] font-bold uppercase tracking-wider text-[#A78BFA]">
                  {session?.user?.role || 'ADMIN'}
                </div>
              </div>
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 space-y-1 rounded-2xl border border-[#8B5CF6]/35 bg-[#161422] p-2 shadow-2xl">
                <div className="border-b border-white/10 px-3 py-2">
                  <p className="truncate text-xs font-bold text-white">
                    {session?.user?.name || 'Admin'}
                  </p>
                  <p className="truncate text-[11px] text-[#9B93AC]">
                    {session?.user?.email}
                  </p>
                </div>
                <Link
                  href="/account"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#D8D3E4] hover:bg-white/8 hover:text-white"
                >
                  <User size={14} className="text-[#A78BFA]" /> Admin Profile
                </Link>
                <Link
                  href="/admin/site-control"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#D8D3E4] hover:bg-white/8 hover:text-white"
                >
                  <Shield size={14} className="text-[#A78BFA]" /> Site Control
                </Link>
                <button
                  type="button"
                  onClick={() => void signOut({ callbackUrl: '/login' })}
                  className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-rose-300 hover:bg-rose-500/15"
                >
                  <LogOut size={14} /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
