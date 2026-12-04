'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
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
import {
  EmptyTelemetryCard,
  GlassPanel,
  PlatformBadge,
} from '@/components/platform/DesignPrimitives';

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
    { id: 'history', label: 'History & Best Scores' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'daily', label: 'Daily Challenge' },
    { id: 'preferences', label: 'Preferences' },
  ];

  return (
    <div className="min-h-screen bg-[#090D18] text-slate-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl space-y-8">
        {/* Top Profile / Guest Header Card */}
        <GlassPanel elevated className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#8B5CF6] to-[#22D3EE] text-[#090D18] font-display font-bold text-xl flex items-center justify-center shrink-0">
              {user ? user.name.charAt(0).toUpperCase() : <User size={24} />}
            </div>

            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-xl sm:text-2xl font-bold text-white truncate">
                  {user ? user.name : 'Guest Explorer Workspace'}
                </h1>
                <PlatformBadge tone={user ? 'cyan' : 'slate'}>
                  {user ? `${user.role} · ${entitlements.tier}` : 'Guest Session'}
                </PlatformBadge>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 truncate">
                {user
                  ? user.email
                  : 'Sign in to connect profile security, service bookings, and upcoming cloud game statistics.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                  >
                    <Shield size={14} />
                    <span>Admin Console</span>
                  </Link>
                )}
                <Link
                  href="/account"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#17152B] hover:bg-[#1E1B3A] border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-100 transition-colors"
                >
                  <Settings size={14} className="text-[#22D3EE]" />
                  <span>Account Security</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login?callbackUrl=/dashboard"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                >
                  <Lock size={14} />
                  <span>Sign In</span>
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#17152B] hover:bg-[#1E1B3A] border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-100 transition-colors"
                >
                  <span>Create Account</span>
                </Link>
              </>
            )}
          </div>
        </GlassPanel>

        {/* Sub-navigation Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          role="tablist"
          aria-label="User Dashboard Sections"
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
                className={`rounded-xl px-4 py-2.5 text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer min-h-[42px] ${
                  active
                    ? 'bg-[#8B5CF6] border-[#8B5CF6] text-white'
                    : 'bg-[#17152B]/70 border-white/10 text-slate-300 hover:border-[#22D3EE]/40 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Views */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Server-Resolved Entitlements */}
              <GlassPanel className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono-tech uppercase text-slate-400">
                    Tier Entitlements
                  </span>
                  <ShieldCheck size={16} className="text-[#22D3EE]" />
                </div>
                <div className="font-display text-lg font-bold text-white uppercase">
                  {entitlements.tier} Plan
                </div>
                <ul className="space-y-1 text-xs text-slate-300">
                  <li>Core Mind Arena: {entitlements.coreGames ? 'Enabled' : 'Disabled'}</li>
                  <li>History Window: {entitlements.extendedHistoryDays} days</li>
                  <li>Pay-to-Win Boost: Prohibited</li>
                </ul>
              </GlassPanel>

              {/* Real MongoDB Order Bookings (Verified when signed in) */}
              <GlassPanel className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono-tech uppercase text-slate-400">
                    Service Requests (Live DB)
                  </span>
                  <ShoppingBag size={16} className="text-[#8B5CF6]" />
                </div>
                <div className="font-mono-tech text-2xl font-bold text-white">
                  {user ? realOrderStats.totalOrders : '—'}
                </div>
                <p className="text-xs text-slate-400">
                  {user
                    ? `${realOrderStats.processingOrders} active · ${realOrderStats.completedOrders} completed`
                    : 'Sign in to inspect your real service requests.'}
                </p>
                {user && (
                  <Link
                    href="/requests"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:underline"
                  >
                    Open Requests <ArrowRight size={12} />
                  </Link>
                )}
              </GlassPanel>

              {/* Mind Arena Sync Status */}
              <GlassPanel className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono-tech uppercase text-slate-400">
                    Mind Arena Telemetry
                  </span>
                  <LayoutDashboard size={16} className="text-[#22D3EE]" />
                </div>
                <div className="font-display text-lg font-bold text-white">Practice Mode Active</div>
                <p className="text-xs text-slate-400">
                  All 6 games playable locally. Cloud match history connects in backend Phase 4.
                </p>
              </GlassPanel>
            </div>

            {/* Favorite Games Pinboard (Browser-local convenience clearly labeled) */}
            <GlassPanel className="p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    Quick Launch &amp; Browser Favorites
                  </h2>
                  <p className="text-xs text-slate-400">
                    Pin favorite modules locally in this browser for one-click training.
                  </p>
                </div>
                <PlatformBadge tone="slate">Browser Stored</PlatformBadge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {MIND_ARENA_GAMES.map((game) => {
                  const pinned = favoriteSlugs.includes(game.slug);
                  return (
                    <div
                      key={game.slug}
                      className="rounded-xl bg-[#090D18]/85 border border-white/10 p-3.5 flex items-center justify-between gap-3"
                    >
                      <Link
                        href={getGameRoute(game.slug)}
                        className="min-w-0 flex-1 group"
                      >
                        <div className="font-display text-sm font-semibold text-white group-hover:text-[#22D3EE] truncate">
                          {game.title}
                        </div>
                        <div className="text-[11px] font-mono-tech text-slate-400 truncate">
                          {game.tagline}
                        </div>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(game.slug)}
                        aria-pressed={pinned}
                        className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold border cursor-pointer shrink-0 ${
                          pinned
                            ? 'bg-[#8B5CF6] border-[#8B5CF6] text-white'
                            : 'bg-[#17152B] border-white/10 text-slate-300 hover:border-[#22D3EE]/50'
                        }`}
                      >
                        {pinned ? 'Pinned' : 'Pin'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </GlassPanel>
          </div>
        )}

        {activeTab === 'history' && (
          <EmptyTelemetryCard
            icon={<History size={24} />}
            badgeText="Server History Pending"
            title="Personal Best Scores & Match History Not Synced Yet"
            description="To preserve strict honesty and server-authoritative anti-cheat integrity, persistent run history and personal best records remain empty until backend scoring APIs (/api/user/mind-arena/stats) are deployed."
            action={
              <Link
                href="/mind-arena"
                className="inline-flex items-center gap-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] px-5 py-2.5 text-xs font-semibold text-white"
              >
                <BrainCircuit size={15} />
                <span>Play Mind Arena Practice</span>
              </Link>
            }
          />
        )}

        {activeTab === 'achievements' && (
          <EmptyTelemetryCard
            icon={<Award size={24} />}
            badgeText="Achievement Backend Pending"
            title="Verified Achievement Unlocks Activate in Phase 4"
            description="Achievement badges will unlock from verified server-evaluated GameSession completions rather than hardcoded placeholders."
          />
        )}

        {activeTab === 'daily' && (
          <GlassPanel elevated className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <PlatformBadge tone="cyan">
                <Calendar size={12} /> Today’s UTC Challenge · {daily.dateKey}
              </PlatformBadge>
              <span
                className={`text-[11px] font-mono-tech uppercase px-2.5 py-1 rounded-full border ${DIFFICULTY_META[daily.recommendedDifficulty].badgeClass}`}
              >
                {DIFFICULTY_META[daily.recommendedDifficulty].label} Difficulty
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-white">{daily.game.title}</h2>
              <p className="text-sm text-slate-300 max-w-2xl">{daily.game.shortDescription}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
              <span className="text-xs text-slate-400">
                Streak persistence awaits `/api/mind-arena/daily-challenge` backend sync.
              </span>
              <Link
                href={`${getGameRoute(daily.game.slug)}?difficulty=${daily.recommendedDifficulty}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] px-5 py-2.5 text-xs font-semibold text-white"
              >
                <Sparkles size={14} className="text-[#22D3EE]" />
                <span>Launch Today’s Challenge</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </GlassPanel>
        )}

        {activeTab === 'preferences' && (
          <GlassPanel className="p-6 space-y-5 max-w-2xl">
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Local Arena Experience Preferences
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Stored cleanly in this browser. Account password &amp; contact updates are managed in Account Security.
              </p>
            </div>

            <div className="space-y-3">
              <label className="flex items-center justify-between rounded-xl bg-[#090D18] border border-white/10 p-4 cursor-pointer">
                <div>
                  <div className="text-sm font-semibold text-white">Compact HUD Readout</div>
                  <div className="text-xs text-slate-400">
                    Prefer tighter telemetry spacing on smaller screens
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={compactHud}
                  onChange={(e) => {
                    const next = e.target.checked;
                    persistPrefs({ soundCueEnabled, compactHud: next, favoriteSlugs });
                  }}
                  className="h-4 w-4 accent-[#8B5CF6]"
                />
              </label>

              <label className="flex items-center justify-between rounded-xl bg-[#090D18] border border-white/10 p-4 cursor-pointer">
                <div>
                  <div className="text-sm font-semibold text-white">Arena Feedback Preference</div>
                  <div className="text-xs text-slate-400">
                    Enable visual/audio-ready round feedback cues when supported
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={soundCueEnabled}
                  onChange={(e) => {
                    const next = e.target.checked;
                    persistPrefs({ soundCueEnabled: next, compactHud, favoriteSlugs });
                  }}
                  className="h-4 w-4 accent-[#8B5CF6]"
                />
              </label>
            </div>

            <div className="pt-2">
              <Link
                href="/account"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#22D3EE] hover:underline"
              >
                Go to Account Settings &amp; Password Management <ArrowRight size={13} />
              </Link>
            </div>
          </GlassPanel>
        )}
      </div>
    </div>
  );
}
