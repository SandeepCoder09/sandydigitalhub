'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import {
  Bell, Check, Trash2, Filter, X, ShieldAlert, ShoppingBag, UserPlus,
  CreditCard, RefreshCw, ExternalLink, Megaphone, CheckCheck, ArrowRight,
  AlertCircle
} from 'lucide-react';

interface NotificationItem {
  id: string;
  category: 'PAYMENT' | 'ORDER' | 'CUSTOMER' | 'SERVICE' | 'SYSTEM' | 'ANNOUNCEMENT';
  title: string;
  desc: string;
  time: string;
  read: boolean;
  link?: string;
}

const READ_STORAGE_KEY = 'sdh_admin_read_notifs';
const DELETED_STORAGE_KEY = 'sdh_admin_deleted_notifs';

export function AdminNotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [filter, setFilter] = useState<'ALL' | 'UNREAD' | 'PAYMENT' | 'ORDER' | 'ANNOUNCEMENT'>('ALL');
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [readIds, setReadIds] = useState<string[]>([]);
  const [deletedIds, setDeletedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const savedRead = JSON.parse(localStorage.getItem(READ_STORAGE_KEY) || '[]');
      const savedDeleted = JSON.parse(localStorage.getItem(DELETED_STORAGE_KEY) || '[]');
      setReadIds(savedRead);
      setDeletedIds(savedDeleted);
    } catch {
      // ignore
    }
  }, []);

  // Prevent body scrolling when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/notifications');
      if (res.ok) {
        const data = await res.json();
        const rawNotifs: NotificationItem[] = data.notifications || [];

        // Merge with local read/deleted states
        const savedRead = JSON.parse(localStorage.getItem(READ_STORAGE_KEY) || '[]');
        const savedDeleted = JSON.parse(localStorage.getItem(DELETED_STORAGE_KEY) || '[]');

        const processed = rawNotifs
          .filter((n) => !savedDeleted.includes(n.id))
          .map((n) => ({
            ...n,
            read: n.read || savedRead.includes(n.id),
          }));

        // Also fetch platform announcements targeted to ADMIN
        try {
          const annRes = await fetch('/api/notifications?limit=10');
          if (annRes.ok) {
            const annData = await annRes.json();
            const annNotifs: NotificationItem[] = (annData.notifications || [])
              .filter((n: any) => n.isAnnouncement)
              .filter((n: any) => !savedDeleted.includes(n.id))
              .map((n: any) => ({
                id: n.id,
                category: 'ANNOUNCEMENT' as const,
                title: n.title,
                desc: n.body,
                time: n.createdAt,
                read: n.isRead || savedRead.includes(n.id),
                link: '/admin/announcements',
              }));
            setNotifications([...processed, ...annNotifs]);
            return;
          }
        } catch { }

        setNotifications(processed);
      }
    } catch (err) {
      console.error('Failed to load admin notifications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(() => {
      if (!document.hidden) fetchNotifications();
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    const allIds = notifications.map((n) => n.id);
    const updated = Array.from(new Set([...readIds, ...allIds]));
    setReadIds(updated);
    try {
      localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(updated));
    } catch { }
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markItemRead = (id: string) => {
    const updated = Array.from(new Set([...readIds, id]));
    setReadIds(updated);
    try {
      localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(updated));
    } catch { }
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const deleteNotification = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    const updated = Array.from(new Set([...deletedIds, id]));
    setDeletedIds(updated);
    try {
      localStorage.setItem(DELETED_STORAGE_KEY, JSON.stringify(updated));
    } catch { }
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'UNREAD') return !n.read;
    if (filter === 'PAYMENT') return n.category === 'PAYMENT';
    if (filter === 'ORDER') return n.category === 'ORDER';
    if (filter === 'ANNOUNCEMENT') return n.category === 'ANNOUNCEMENT';
    return true;
  });

  const getCategoryIcon = (category: NotificationItem['category']) => {
    switch (category) {
      case 'PAYMENT':
        return <CreditCard size={15} className="text-emerald-600" />;
      case 'ORDER':
        return <ShoppingBag size={15} className="text-violet-600" />;
      case 'CUSTOMER':
        return <UserPlus size={15} className="text-purple-600" />;
      case 'SERVICE':
        return <ShieldAlert size={15} className="text-red-600" />;
      case 'ANNOUNCEMENT':
        return <Megaphone size={15} className="text-indigo-600" />;
      case 'SYSTEM':
      default:
        return <AlertCircle size={15} className="text-amber-600" />;
    }
  };

  const drawerContent = isOpen ? (
    <div className="fixed inset-0 z-[9999] flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={() => setIsOpen(false)}
      />

      {/* Slide-out Drawer Panel */}
      <div className="relative z-10 flex h-full w-full sm:w-[420px] flex-col border-l border-[#8B5CF6]/30 bg-[#111019] text-[#F8F7FC] shadow-2xl animate-in slide-in-from-right duration-250">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#0b0a12] p-4 text-white sm:p-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#8B5CF6]/45 bg-[#8B5CF6]/20 text-[#C4B5FD]">
              <Bell size={18} />
            </div>
            <div>
              <h2 className="sdh-display text-sm font-bold tracking-tight text-white">Admin Notifications</h2>
              <p className="sdh-mono text-[10px] font-bold uppercase tracking-wider text-[#A78BFA]">
                {unreadCount} Unread Events
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchNotifications}
              className="cursor-pointer rounded-lg p-1.5 text-[#9B93AC] transition-colors hover:bg-white/10 hover:text-white"
              title="Refresh"
            >
              <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="cursor-pointer rounded-lg p-1.5 text-[#9B93AC] transition-colors hover:bg-white/10 hover:text-white"
              title="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Action Controls & Single-Row Horizontal Filter Chips */}
        <div className="shrink-0 space-y-2.5 border-b border-white/10 bg-[#161422] p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[11px] font-semibold text-[#9B93AC]">
              {filteredNotifications.length} of {notifications.length} notifications
            </span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="flex cursor-pointer items-center gap-1 text-[11px] font-bold text-[#C4B5FD] hover:text-white hover:underline"
              >
                <CheckCheck size={14} />
                <span>Mark all read</span>
              </button>
            )}
          </div>

          <div className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 text-[11px] font-bold">
            {(['ALL', 'UNREAD', 'PAYMENT', 'ORDER', 'ANNOUNCEMENT'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-xl px-3 py-1 transition-all ${filter === f
                  ? 'bg-[#7C3AED] text-white font-extrabold'
                  : 'border border-white/12 bg-[#0e0d16] text-[#B8B2C4] hover:border-[#8B5CF6]/50 hover:text-white'
                  }`}
              >
                {f === 'ANNOUNCEMENT' && <Megaphone size={11} />}
                <span>{f === 'ALL' ? 'All' : f === 'UNREAD' ? 'Unread' : f === 'PAYMENT' ? 'Payment' : f === 'ORDER' ? 'Order' : 'Platform'}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Notifications Feed List */}
        <div className="flex-1 divide-y divide-white/8 overflow-y-auto bg-[#0e0d16]">
          {loading && notifications.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center text-[#9B93AC]">
              <RefreshCw size={28} className="mb-2 animate-spin text-[#A78BFA]" />
              <p className="text-xs font-bold text-[#D8D3E4]">Loading live updates...</p>
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center text-[#9B93AC]">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1a1728] text-[#A78BFA]">
                <Bell size={22} />
              </div>
              <p className="text-xs font-bold text-white">No notifications found</p>
              <p className="mt-0.5 text-[11px] text-[#9B93AC]">You are all caught up!</p>
            </div>
          ) : (
            filteredNotifications.map((n) => (
              <Link
                key={n.id}
                href={n.link || '/admin/orders'}
                onClick={() => {
                  markItemRead(n.id);
                  setIsOpen(false);
                }}
                className={`group flex items-start justify-between gap-3 p-3.5 text-left transition-colors hover:bg-[#8B5CF6]/12 ${!n.read ? 'bg-[#8B5CF6]/10' : 'bg-[#111019]'
                  }`}
              >
                <div className="flex min-w-0 flex-1 items-start gap-2.5">
                  <div className="mt-0.5 shrink-0 rounded-xl border border-white/10 bg-[#181624] p-2">
                    {getCategoryIcon(n.category)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="truncate text-xs font-bold text-white group-hover:text-[#C4B5FD]">
                        {n.title}
                      </span>
                      {!n.read && (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#A78BFA]" />
                      )}
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-[#B8B2C4]">
                      {n.desc}
                    </p>
                    <span className="mt-1 block sdh-mono text-[10px] text-[#7f7791]">
                      {n.time}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => deleteNotification(e, n.id)}
                  className="shrink-0 cursor-pointer p-1 text-[#7f7791] transition-colors hover:text-rose-400"
                  title="Dismiss notification"
                >
                  <Trash2 size={13} />
                </button>
              </Link>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="shrink-0 border-t border-white/10 bg-[#111019] p-3.5">
          <Link
            href="/admin/notifications"
            onClick={() => setIsOpen(false)}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#7C3AED] py-2.5 text-xs font-bold text-white shadow-[0_12px_28px_-12px_rgba(124,58,237,0.85)] transition-all hover:bg-[#8B5CF6]"
          >
            <span>Open Full Notification Hub</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="relative cursor-pointer rounded-xl border border-white/12 bg-[#161422] p-2 text-[#D8D3E4] transition-all hover:border-[#8B5CF6] hover:text-white"
        title="Admin Notifications Center"
        aria-label="Admin Notifications"
      >
        <Bell size={16} />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-extrabold text-white shadow-xs">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {mounted && createPortal(drawerContent, document.body)}
    </>
  );
}
