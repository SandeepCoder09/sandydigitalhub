'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Binary,
  BrainCircuit,
  Calendar,
  History,
  LayoutDashboard,
  Lock,
  Settings,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  User,
} from 'lucide-react';
import {
  DIFFICULTY_META,
  MIND_ARENA_GAMES,
  getDailyFeaturedGame,
  getGameRoute,
} from '@/lib/mind-arena/catalog';
import type { PlatformEntitlements, PlatformRole } from '@/lib/security/entitlements';
import { EmptyPanel, SdhBadge } from '@/components/sdh/PlatformUI';

type DashboardTab = 'overview' | 'history' | 'achievements' | 'daily' | 'preferences';

interface PlatformUserDashboardClientProps {
  user: {
    name: string;
    email: string;
    role: PlatformRole;
    rawRole?: string;
    createdAt?: string;
  } | null;
  entitlements: PlatformEntitlements;
  realOrderStats: {
    totalOrders: number;
    processingOrders: number;
    completedOrders: number;
  };
}

const PREF_KEY = 'sdh_arena_ui_prefs_v1';
const PREF_EVENT = 'sdh-arena-prefs-updated';
const DEFAULT_PREFS_SNAPSHOT = JSON.stringify({
  soundCueEnabled: true,
  compactHud: false,
  favoriteSlugs: [] as string[],
});

function subscribeToPrefs(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(PREF_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(PREF_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getPrefsSnapshot(): string {
  if (typeof window === 'undefined') return DEFAULT_PREFS_SNAPSHOT;
  try {
    return window.localStorage.getItem(PREF_KEY) || DEFAULT_PREFS_SNAPSHOT;
  } catch {
    return DEFAULT_PREFS_SNAPSHOT;
  }
}

export function PlatformUserDashboardClient({
  user,
  entitlements,
  realOrderStats,
}: PlatformUserDashboardClientProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const prefsRaw = useSyncExternalStore(
    subscribeToPrefs,
    getPrefsSnapshot,
    () => DEFAULT_PREFS_SNAPSHOT,
  );

  let parsedPrefs: {
    soundCueEnabled?: boolean;
    compactHud?: boolean;
    favoriteSlugs?: string[];
  } = {};
  try {
    parsedPrefs = JSON.parse(prefsRaw) as typeof parsedPrefs;
  } catch {
    parsedPrefs = {};
  }

  const soundCueEnabled =
    typeof parsedPrefs.soundCueEnabled === 'boolean' ? parsedPrefs.soundCueEnabled : true;
  const compactHud = typeof parsedPrefs.compactHud === 'boolean' ? parsedPrefs.compactHud : false;
  const favoriteSlugs = Array.isArray(parsedPrefs.favoriteSlugs) ? parsedPrefs.favoriteSlugs : [];

  const persistPrefs = (next: {
    soundCueEnabled: boolean;
    compactHud: boolean;
    favoriteSlugs: string[];
  }) => {
    try {
      window.localStorage.setItem(PREF_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(PREF_EVENT));
    } catch {
      // Ignore storage quota errors
    }
  };

  const toggleFavorite = (slug: string) => {
    const exists = favoriteSlugs.includes(slug);
    const updated = exists
      ? favoriteSlugs.filter((item) => item !== slug)
      : [...favoriteSlugs, slug];
    persistPrefs({ soundCueEnabled, compactHud, favoriteSlugs: updated });
  };

  const daily = getDailyFeaturedGame();

  const tabs: Array<{ id: DashboardTab; label: string }> = [
    { id: 'overview', label: 'Overview' },
    { id: 'history', label: 'History & Scores' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'daily', label: 'Daily Challenge' },
    { id: 'preferences', label: 'Preferences' },
  ];

  return (
    <div className="min-h-[80vh] bg-[var(--sdh-bg-soft)] py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Profile Header Card */}
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#8B5CF6]/35 bg-[#111019] p-6 text-white shadow-[0_28px_60px_-28px_rgba(9,8,16,0.75)] sm:p-8 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4 sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#5B21B6] sdh-display text-xl font-bold text-white">
              {user ? user.name.charAt(0).toUpperCase() : <User size={24} />}
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate sdh-display text-xl font-bold text-white sm:text-2xl">
                  {user ? user.name : 'Guest Workspace'}
                </h1>
                <SdhBadge tone={user ? 'purple' : 'dark'}>
                  {user ? `${user.role} · ${entitlements.tier}` : 'Guest Session'}
                </SdhBadge>
              </div>
              <p className="truncate text-xs text-[#B8B2C4] sm:text-sm">
                {user
                  ? user.email
                  : 'Sign in to connect account security, requests, and synced platform experiences.'}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                  >
                    <Shield size={14} /> Admin Command Center
                  </Link>
                )}
                <Link
                  href="/account"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                >
                  <Settings size={14} className="text-[#A78BFA]" /> Account Security
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login?callbackUrl=/dashboard"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <Lock size={14} /> Sign In
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs font-semibold text-white"
                >
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Tab Strip */}
        <div
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Dashboard sections"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[42px] cursor-pointer whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-sm'
                    : 'border-[var(--sdh-border)] bg-[var(--sdh-surface)] text-[var(--sdh-text-secondary)] hover:border-[#8B5CF6]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="sdh-surface space-y-3 rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--sdh-text-muted)]">
                    Entitlements
                  </span>
                  <ShieldCheck size={17} className="text-[#7C3AED]" />
                </div>
                <div className="sdh-display text-xl font-bold uppercase text-[var(--sdh-text)]">
                  {entitlements.tier} Plan
                </div>
                <ul className="space-y-1 text-xs text-[var(--sdh-text-secondary)]">
                  <li>Core Mind Arena: {entitlements.coreGames ? 'Enabled' : 'Disabled'}</li>
                  <li>History Window: {entitlements.extendedHistoryDays} days</li>
                  <li>Pay-to-Win Boost: Prohibited</li>
                </ul>
              </div>

              <div className="sdh-surface space-y-3 rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--sdh-text-muted)]">
                    Service Requests (DB)
                  </span>
                  <ShoppingBag size={17} className="text-[#7C3AED]" />
                </div>
                <div className="sdh-display text-3xl font-extrabold text-[var(--sdh-text)]">
                  {user ? realOrderStats.totalOrders : '—'}
                </div>
                <p className="text-xs text-[var(--sdh-text-muted)]">
                  {user
                    ? `${realOrderStats.processingOrders} active · ${realOrderStats.completedOrders} completed`
                    : 'Sign in to inspect your real bookings.'}
                </p>
                {user && (
                  <Link
                    href="/requests"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--sdh-accent-text)] hover:underline"
                  >
                    Open Requests <ArrowRight size={12} />
                  </Link>
                )}
              </div>

              <div className="sdh-surface space-y-3 rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--sdh-text-muted)]">
                    Connected Apps
                  </span>
                  <LayoutDashboard size={17} className="text-[#7C3AED]" />
                </div>
                <div className="sdh-display text-xl font-bold text-[var(--sdh-text)]">
                  Ready to explore
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Link
                    href="/mind-arena"
                    className="inline-flex items-center gap-1 rounded-lg bg-[var(--sdh-primary-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--sdh-accent-text)]"
                  >
                    <BrainCircuit size={12} /> Mind Arena
                  </Link>
                  <Link
                    href="/binary-language-hub"
                    className="inline-flex items-center gap-1 rounded-lg bg-[var(--sdh-primary-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--sdh-accent-text)]"
                  >
                    <Binary size={12} /> Binary Hub
                  </Link>
                </div>
              </div>
            </div>

            <div className="sdh-surface space-y-4 rounded-3xl p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h2 className="sdh-display text-lg font-bold text-[var(--sdh-text)]">
                    Quick Launch &amp; Browser Favorites
                  </h2>
                  <p className="text-xs text-[var(--sdh-text-muted)]">
                    Pin favorite Mind Arena challenges locally in this browser.
                  </p>
                </div>
                <SdhBadge tone="purple">Local Storage</SdhBadge>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {MIND_ARENA_GAMES.map((game) => {
                  const pinned = favoriteSlugs.includes(game.slug);
                  return (
                    <div
                      key={game.slug}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] p-3.5"
                    >
                      <Link href={getGameRoute(game.slug)} className="group min-w-0 flex-1">
                        <div className="truncate sdh-display text-sm font-bold text-[var(--sdh-text)] group-hover:text-[var(--sdh-accent-text)]">
                          {game.title}
                        </div>
                        <div className="truncate sdh-mono text-[11px] text-[var(--sdh-text-muted)]">
                          {game.tagline}
                        </div>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(game.slug)}
                        aria-pressed={pinned}
                        className={`shrink-0 cursor-pointer rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold ${
                          pinned
                            ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                            : 'border-[var(--sdh-border)] bg-[var(--sdh-surface)] text-[var(--sdh-text-secondary)] hover:border-[#8B5CF6]'
                        }`}
                      >
                        {pinned ? 'Pinned' : 'Pin'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <EmptyPanel
            icon={<History size={24} />}
            badge="Server Sync Pending"
            title="Match History Not Synced Yet"
            description="To preserve honest telemetry without dummy data, server-side match history stays empty until verified scoring APIs are deployed."
            action={
              <Link
                href="/mind-arena"
                className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5B21B6]"
              >
                <BrainCircuit size={15} /> Play Mind Arena
              </Link>
            }
          />
        )}

        {activeTab === 'achievements' && (
          <EmptyPanel
            icon={<Award size={24} />}
            badge="Pending Verification"
            title="Achievements Activate With Cloud Scoring"
            description="Badges unlock from verified server-evaluated game sessions rather than hardcoded placeholders."
          />
        )}

        {activeTab === 'daily' && (
          <div className="space-y-5 rounded-3xl border border-[#8B5CF6]/35 bg-[#111019] p-6 text-white sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SdhBadge tone="purple">
                <Calendar size={12} /> UTC Spotlight · {daily.dateKey}
              </SdhBadge>
              <span
                className={`sdh-mono rounded-full border px-2.5 py-1 text-[11px] uppercase ${DIFFICULTY_META[daily.recommendedDifficulty].badgeClass}`}
              >
                {DIFFICULTY_META[daily.recommendedDifficulty].label}
              </span>
            </div>
            <div className="space-y-2">
              <h2 className="sdh-display text-2xl font-bold text-white">{daily.game.title}</h2>
              <p className="max-w-2xl text-sm text-[#C6BEDA]">{daily.game.shortDescription}</p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
              <span className="text-xs text-[#9B93AC]">
                Daily streak sync activates with server-backed challenge tracking.
              </span>
              <Link
                href={`${getGameRoute(daily.game.slug)}?difficulty=${daily.recommendedDifficulty}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] px-5 py-2.5 text-xs font-semibold text-white"
              >
                <Sparkles size={14} /> Launch Challenge <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}

        {activeTab === 'preferences' && (
          <div className="sdh-surface max-w-2xl space-y-5 rounded-3xl p-6">
            <div>
              <h2 className="sdh-display text-lg font-bold text-[var(--sdh-text)]">
                Browser Experience Preferences
              </h2>
              <p className="text-xs text-[var(--sdh-text-muted)]">
                Saved locally in this browser. Manage passwords and profile details in Account Security.
              </p>
            </div>
            <div className="space-y-3">
              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] p-4">
                <div>
                  <div className="text-sm font-semibold text-[var(--sdh-text)]">Compact HUD</div>
                  <div className="text-xs text-[var(--sdh-text-muted)]">
                    Tighter telemetry spacing on compact viewports
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={compactHud}
                  onChange={(e) =>
                    persistPrefs({ soundCueEnabled, compactHud: e.target.checked, favoriteSlugs })
                  }
                  className="h-4 w-4 accent-[#7C3AED]"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] p-4">
                <div>
                  <div className="text-sm font-semibold text-[var(--sdh-text)]">
                    Visual/Audio Feedback Cues
                  </div>
                  <div className="text-xs text-[var(--sdh-text-muted)]">
                    Enable feedback cues inside supported games
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={soundCueEnabled}
                  onChange={(e) =>
                    persistPrefs({ soundCueEnabled: e.target.checked, compactHud, favoriteSlugs })
                  }
                  className="h-4 w-4 accent-[#7C3AED]"
                />
              </label>
            </div>
            <Link
              href="/account"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--sdh-accent-text)] hover:underline"
            >
              Go to Account Security <ArrowRight size={13} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
