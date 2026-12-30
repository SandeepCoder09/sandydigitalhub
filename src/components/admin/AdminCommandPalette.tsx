'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertOctagon,
  ArrowRight,
  BarChart3,
  Bell,
  Binary,
  BrainCircuit,
  Building2,
  Code2,
  Command,
  ExternalLink,
  FolderCheck,
  LayoutDashboard,
  Megaphone,
  MessageSquare,
  Search,
  ShieldAlert,
  ShoppingBag,
  User,
  Users,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react';

interface CommandItem {
  id: string;
  title: string;
  category: string;
  href?: string;
  action?: () => void;
  icon: LucideIcon;
}

export function AdminCommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const commands: CommandItem[] = [
    { id: 'dashboard', title: 'Command Overview', category: 'Command', href: '/admin', icon: LayoutDashboard },
    { id: 'mind-arena', title: 'Mind Arena & Integrated Modules', category: 'Command', href: '/admin/mind-arena', icon: BrainCircuit },
    { id: 'analytics', title: 'Visitor Analytics & Telemetry', category: 'Command', href: '/admin/analytics', icon: BarChart3 },
    { id: 'orders', title: 'Manage Orders', category: 'Operations', href: '/admin/orders', icon: ShoppingBag },
    { id: 'partners', title: 'Partner Centers', category: 'Operations', href: '/admin/partners', icon: Building2 },
    { id: 'services', title: 'Services Catalog', category: 'Operations', href: '/admin/services', icon: Wrench },
    { id: 'uploads', title: 'User Uploads', category: 'Operations', href: '/admin/uploads', icon: FolderCheck },
    { id: 'chat', title: 'Live Support Chat', category: 'Operations', href: '/admin/chat', icon: MessageSquare },
    { id: 'users', title: 'Manage Users', category: 'People', href: '/admin/users', icon: Users },
    { id: 'announcements', title: 'Announcements', category: 'Comms', href: '/admin/announcements', icon: Megaphone },
    { id: 'notifications', title: 'Notification Center', category: 'Comms', href: '/admin/notifications', icon: Bell },
    { id: 'site-control', title: 'Site & Access Control', category: 'System', href: '/admin/site-control', icon: ShieldAlert },
    { id: 'security-logs', title: 'Security Audit Logs', category: 'System', href: '/admin/security-logs', icon: AlertOctagon },
    { id: 'account', title: 'Admin Account', category: 'Account', href: '/account', icon: User },
    { id: 'portfolio', title: 'Open Sandy Coder Portfolio', category: 'Live App', action: () => window.open('/portfolio', '_blank'), icon: Code2 },
    { id: 'binary-hub', title: 'Open Binary Language Hub', category: 'Live App', action: () => window.open('/binary-language-hub', '_blank'), icon: Binary },
    { id: 'public-site', title: 'Open Public Platform', category: 'Live App', action: () => window.open('/', '_blank'), icon: ExternalLink },
  ];

  const filtered = commands.filter((cmd) => {
    const q = query.toLowerCase().trim();
    if (!q) return true;
    return cmd.title.toLowerCase().includes(q) || cmd.category.toLowerCase().includes(q);
  });

  const handleSelect = (cmd: CommandItem) => {
    setIsOpen(false);
    setQuery('');
    if (cmd.action) cmd.action();
    else if (cmd.href) router.push(cmd.href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="hidden cursor-pointer items-center gap-3 rounded-xl border border-white/12 bg-[#161422] px-3.5 py-2 text-xs font-medium text-[#9B93AC] transition-colors hover:border-[#8B5CF6] hover:text-white md:inline-flex"
      >
        <Search size={14} className="text-[#A78BFA]" />
        <span>Search command center...</span>
        <kbd className="rounded-md border border-white/15 bg-[#090810] px-1.5 py-0.5 sdh-mono text-[10px] font-bold text-[#C4B5FD]">
          ⌘K
        </kbd>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="flex w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-[#8B5CF6]/40 bg-[#111019] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 p-4">
              <Search size={18} className="shrink-0 text-[#A78BFA]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to module, page, or live app..."
                className="w-full bg-transparent text-sm font-medium text-white placeholder:text-[#777181] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close palette"
                className="cursor-pointer rounded-lg p-1 text-[#9B93AC] hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <div className="max-h-80 space-y-1 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="p-6 text-center text-xs font-medium text-[#777181]">
                  No matching commands.
                </div>
              ) : (
                filtered.map((cmd) => {
                  const Icon = cmd.icon;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      onClick={() => handleSelect(cmd)}
                      className="group flex w-full cursor-pointer items-center justify-between rounded-xl p-3 text-left transition-colors hover:bg-[#8B5CF6]/15"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1a1728] text-[#A78BFA] group-hover:bg-[#7C3AED] group-hover:text-white">
                          <Icon size={15} />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-xs font-bold text-white">
                            {cmd.title}
                          </span>
                          <span className="sdh-mono text-[10px] uppercase tracking-wider text-[#9B93AC]">
                            {cmd.category}
                          </span>
                        </span>
                      </span>
                      <ArrowRight size={14} className="shrink-0 text-[#655F70] group-hover:text-[#A78BFA]" />
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-[#090810] px-4 py-2.5 text-[11px] text-[#9B93AC]">
              <span className="inline-flex items-center gap-1.5">
                <Command size={12} className="text-[#A78BFA]" /> SDH Command Palette
              </span>
              <span>
                <kbd className="rounded border border-white/15 px-1 sdh-mono text-[10px]">ESC</kbd> to close
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
