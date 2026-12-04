'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { User, ShieldCheck, LogOut, ChevronUp, ChevronDown, ShoppingBag } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { ConfirmModal } from '@/components/ui/ConfirmModal';

interface UserNavMenuProps {
  user: {
    name?: string | null;
    email?: string | null;
    role?: string | null;
    image?: string | null;
  };
  placement?: 'up' | 'down' | 'auto';
  fullWidth?: boolean;
  theme?: 'light' | 'dark';
}

export function UserNavMenu({ user, placement = 'auto', fullWidth = false, theme = 'light' }: UserNavMenuProps) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN' || user?.role === 'admin';

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await signOut({ callbackUrl: '/login' });
  };

  const getInitials = (name?: string | null) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const isUp = placement === 'up';

  return (
    <div className={`relative ${fullWidth ? 'w-full' : ''}`} ref={dropdownRef}>
      {/* ── Trigger Button ── */}
      {fullWidth ? (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between p-2 rounded-xl border transition-all cursor-pointer group text-left ${
            isDark
              ? 'bg-[#17152B] hover:bg-[#1E1B3A] border-[#8B5CF6]/25 hover:border-[#8B5CF6]/50'
              : 'bg-slate-50/90 hover:bg-purple-50/60 border-slate-200/70 hover:border-purple-200/80'
          }`}
          aria-label="User Menu"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#8B5CF6] text-white flex items-center justify-center text-xs font-bold shadow-xs shrink-0">
              {getInitials(user?.name)}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <p
                  className={`text-[13px] font-semibold truncate leading-tight ${
                    isDark
                      ? 'text-slate-100 group-hover:text-[#22D3EE]'
                      : 'text-slate-800 group-hover:text-[#7C3AED]'
                  }`}
                >
                  {user?.name || 'Account'}
                </p>
                {isAdmin && (
                  <span
                    className={`px-1.5 py-0.2 text-[9px] font-bold rounded uppercase tracking-wider ${
                      isDark ? 'bg-[#8B5CF6]/25 text-[#22D3EE]' : 'bg-purple-100 text-[#7C3AED]'
                    }`}
                  >
                    Admin
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 truncate mt-0.5">{user?.email || ''}</p>
            </div>
          </div>
          {isUp ? (
            <ChevronUp size={14} className={`text-slate-400 transition-transform duration-200 shrink-0 ml-1.5 ${isOpen ? 'rotate-180' : ''}`} />
          ) : (
            <ChevronDown size={14} className={`text-slate-400 transition-transform duration-200 shrink-0 ml-1.5 ${isOpen ? 'rotate-180' : ''}`} />
          )}
        </button>
      ) : (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-full border transition-all cursor-pointer shadow-xs group ${
            isDark
              ? 'border-[#8B5CF6]/30 bg-[#17152B] hover:bg-[#1E1B3A]'
              : 'border-slate-200 bg-slate-50 hover:bg-purple-50 hover:border-purple-200'
          }`}
        >
          <div className="w-7 h-7 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center text-xs font-bold shadow-xs">
            {getInitials(user?.name)}
          </div>
          <span
            className={`text-xs font-semibold max-w-[100px] truncate ${
              isDark ? 'text-slate-100 group-hover:text-[#22D3EE]' : 'text-slate-700 group-hover:text-[#7C3AED]'
            }`}
          >
            {user?.name || 'Account'}
          </span>
          {isAdmin && (
            <span className={`px-1.5 py-0.5 text-[9px] font-bold rounded uppercase ${isDark ? 'bg-[#8B5CF6]/25 text-[#22D3EE]' : 'bg-purple-100 text-[#7C3AED]'}`}>
              Admin
            </span>
          )}
          <ChevronDown size={12} className={`text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      )}

      {/* ── Dropdown Menu ── */}
      {isOpen && (
        <div
          className={`absolute ${fullWidth ? 'left-0 right-0 w-full' : 'right-0 w-56'} ${isUp ? 'bottom-full mb-2 animate-in fade-in slide-in-from-bottom-2' : 'top-full mt-2 animate-in fade-in slide-in-from-top-2'
            } rounded-xl shadow-xl py-1.5 z-50 duration-150 border ${
            isDark
              ? 'bg-[#17152B] border-[#8B5CF6]/35 text-slate-100 shadow-black/60'
              : 'bg-white border-slate-200/90 shadow-slate-900/10'
          }`}
        >
          {/* User Info Header (if not fullWidth) */}
          {!fullWidth && (
            <div className={`px-3.5 py-2 border-b mb-1 ${isDark ? 'border-white/10' : 'border-slate-100'}`}>
              <p className={`text-xs font-semibold truncate ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>{user?.name || 'User'}</p>
              <p className="text-[11px] text-slate-400 truncate">{user?.email || ''}</p>
            </div>
          )}

          {/* Menu Links */}
          <div className="space-y-0.5 px-1.5">
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium rounded-lg transition-colors ${
                  isDark ? 'text-slate-200 hover:text-[#22D3EE] hover:bg-white/5' : 'text-slate-700 hover:text-[#7C3AED] hover:bg-purple-50/70'
                }`}
              >
                <ShieldCheck size={15} className={isDark ? 'text-[#22D3EE]' : 'text-[#7C3AED]'} />
                <span>{t('Admin Dashboard', 'Admin Dashboard')}</span>
              </Link>
            )}

            <Link
              href="/dashboard"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium rounded-lg transition-colors ${
                isDark ? 'text-slate-200 hover:text-[#22D3EE] hover:bg-white/5' : 'text-slate-700 hover:text-[#7C3AED] hover:bg-purple-50/70'
              }`}
            >
              <User size={15} className={isDark ? 'text-[#8B5CF6]' : 'text-[#7C3AED]'} />
              <span>{t('User Dashboard', 'User Dashboard')}</span>
            </Link>

            <Link
              href="/requests"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium rounded-lg transition-colors ${
                isDark ? 'text-slate-200 hover:text-[#22D3EE] hover:bg-white/5' : 'text-slate-700 hover:text-[#7C3AED] hover:bg-purple-50/70'
              }`}
            >
              <ShoppingBag size={15} className={isDark ? 'text-[#8B5CF6]' : 'text-[#7C3AED]'} />
              <span>{t('My Requested Services', 'My Requested Services')}</span>
            </Link>

            <Link
              href="/account"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium rounded-lg transition-colors ${
                isDark ? 'text-slate-200 hover:text-[#22D3EE] hover:bg-white/5' : 'text-slate-700 hover:text-[#7C3AED] hover:bg-purple-50/70'
              }`}
            >
              <User size={15} className={isDark ? 'text-[#8B5CF6]' : 'text-[#7C3AED]'} />
              <span>{t('My Account', 'My Account')}</span>
            </Link>
          </div>

          {/* Logout Option */}
          <div className={`border-t mt-1 pt-1 px-1.5 ${isDark ? 'border-white/10' : 'border-slate-100'}`}>
            <button
              onClick={() => {
                setIsOpen(false);
                setShowConfirm(true);
              }}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium text-red-400 rounded-lg transition-colors text-left cursor-pointer ${
                isDark ? 'hover:bg-red-500/10' : 'text-red-600 hover:bg-red-50/70'
              }`}
            >
              <LogOut size={15} className="text-red-400" />
              <span>{t('Logout', 'Sign Out')}</span>
            </button>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleLogout}
        title="Sign Out Account"
        message="Are you sure you want to sign out of your Sandy Digital Hub account?"
        confirmText="Sign Out"
        cancelText="Cancel"
        isLoading={isLoggingOut}
      />
    </div>
  );
}
