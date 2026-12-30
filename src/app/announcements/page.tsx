'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Calendar,
  Megaphone,
  Package,
  Pin,
  Search,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useDebounceValue } from '@/hooks/useDebounce';
import { PerspectiveGrid } from '@/components/sdh/PerspectiveGrid';
import { SectionHeading } from '@/components/sdh/PlatformUI';

interface AnnouncementItem {
  id: string;
  type: string;
  title: string;
  body: string;
  priority: string;
  pinned: boolean;
  createdAt: string;
}

export default function PublicAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounceValue(search, 250);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/notifications?limit=40');
        if (res.ok) {
          const data = await res.json();
          const publicOnly = (data.notifications || []).filter(
            (n: { isAnnouncement?: boolean }) => n.isAnnouncement,
          );
          setAnnouncements(publicOnly);
        }
      } catch (err) {
        console.error('Failed to load announcements:', err);
      } finally {
        setLoading(false);
      }
    };
    void fetchAnnouncements();
  }, []);

  const filtered = announcements.filter((a) => {
    const matchType = typeFilter === 'ALL' || a.type === typeFilter;
    const matchSearch =
      !debouncedSearch ||
      a.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      a.body.toLowerCase().includes(debouncedSearch.toLowerCase());
    return matchType && matchSearch;
  });

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'MAINTENANCE':
        return (
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/12 px-2.5 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
            <Wrench size={11} /> Maintenance
          </span>
        );
      case 'SECURITY_NOTICE':
        return (
          <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/35 bg-rose-500/12 px-2.5 py-0.5 text-[10px] font-bold text-rose-700 dark:text-rose-300">
            <ShieldAlert size={11} /> Security
          </span>
        );
      case 'NEW_FEATURE':
        return (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#8B5CF6]/35 bg-[var(--sdh-primary-soft)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--sdh-accent-text)]">
            <Sparkles size={11} /> New Feature
          </span>
        );
      case 'NEW_SERVICE':
        return (
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
            <Package size={11} /> New Service
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--sdh-text-secondary)]">
            <Megaphone size={11} /> Notice
          </span>
        );
    }
  };

  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-14 sm:py-20">
        <PerspectiveGrid />
        <div className="relative mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            align="center"
            eyebrow="Platform Updates"
            title="Official"
            accent="announcements."
            description="Releases, updates, maintenance windows, and security notices across SANDY DIGITAL HUB."
          />
          <div className="mx-auto max-w-xl">
            <div className="relative">
              <Search
                size={16}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--sdh-accent-text)]"
              />
              <input
                id="announcements-search"
                name="search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search announcements..."
                className="w-full rounded-2xl border border-[var(--sdh-border-strong)] bg-[var(--sdh-surface)] py-3 pl-11 pr-4 text-sm text-[var(--sdh-text)] placeholder:text-[var(--sdh-text-muted)] shadow-sm focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>
          </div>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-[#8B5CF6]/30 bg-[#111019]">
            <div className="relative aspect-[21/6] w-full">
              <Image
                src="/auth-bg.png"
                alt="SANDY DIGITAL HUB platform release updates"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 768px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090810]/75 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-[55vh] bg-[var(--sdh-bg-soft)] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {['ALL', 'NEW_SERVICE', 'NEW_FEATURE', 'MAINTENANCE', 'SECURITY_NOTICE'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setTypeFilter(type)}
                className={`cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                  typeFilter === type
                    ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                    : 'border-[var(--sdh-border)] bg-[var(--sdh-surface)] text-[var(--sdh-text-secondary)] hover:border-[#8B5CF6]'
                }`}
              >
                {type === 'ALL'
                  ? 'All Updates'
                  : type === 'NEW_SERVICE'
                    ? 'Services'
                    : type === 'NEW_FEATURE'
                      ? 'Features'
                      : type === 'MAINTENANCE'
                        ? 'Maintenance'
                        : 'Security'}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="py-16 text-center text-sm font-medium text-[var(--sdh-text-muted)] animate-pulse">
              Loading announcements...
            </div>
          ) : filtered.length === 0 ? (
            <div className="sdh-surface mx-auto max-w-md space-y-3 rounded-3xl p-10 text-center">
              <Megaphone size={28} className="mx-auto text-[var(--sdh-text-muted)]" />
              <h2 className="sdh-display text-lg font-bold text-[var(--sdh-text)]">
                No Announcements Found
              </h2>
              <p className="text-xs text-[var(--sdh-text-muted)]">
                {search ? 'Try clearing your search keyword.' : 'Published updates will appear here.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((item) => (
                <article key={item.id} className="sdh-surface space-y-3 rounded-3xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        {getTypeBadge(item.type)}
                        {item.pinned && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/12 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                            <Pin size={10} /> Pinned
                          </span>
                        )}
                      </div>
                      <h2 className="sdh-display text-lg font-bold text-[var(--sdh-text)]">
                        {item.title}
                      </h2>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs text-[var(--sdh-text-muted)]">
                      <Calendar size={12} />
                      {new Date(item.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <p className="whitespace-pre-wrap rounded-2xl border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] p-4 text-sm leading-relaxed text-[var(--sdh-text-secondary)]">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
