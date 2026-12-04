'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BrainCircuit,
  Calendar,
  Filter,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  DIFFICULTY_META,
  GAME_CATEGORY_LABELS,
  MIND_ARENA_GAMES,
  getDailyFeaturedGame,
  getGameRoute,
} from '@/lib/mind-arena/catalog';
import type { GameConfig, GameDifficulty } from '@/lib/mind-arena/types';
import { GameCard } from '@/components/mind-arena/GameCard';
import {
  EmptyTelemetryCard,
  GlassPanel,
  PlatformBadge,
} from '@/components/platform/DesignPrimitives';

const CATEGORY_OPTIONS: Array<{ id: 'all' | GameConfig['category']; label: string }> = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'reflex', label: 'Reflex' },
  { id: 'memory', label: 'Memory' },
  { id: 'speed', label: 'Speed' },
  { id: 'logic', label: 'Logic' },
  { id: 'perception', label: 'Perception' },
];

const DIFFICULTY_OPTIONS: Array<{ id: 'all' | GameDifficulty; label: string }> = [
  { id: 'all', label: 'Any Difficulty' },
  { id: 'easy', label: 'Easy' },
  { id: 'medium', label: 'Medium' },
  { id: 'hard', label: 'Hard' },
  { id: 'expert', label: 'Expert' },
];

export function MindArenaCatalogClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | GameConfig['category']>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | GameDifficulty>('all');
  const [pausableOnly, setPausableOnly] = useState(false);

  const daily = useMemo(() => getDailyFeaturedGame(), []);

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MIND_ARENA_GAMES.filter((game) => {
      if (selectedCategory !== 'all' && game.category !== selectedCategory) return false;
      if (
        selectedDifficulty !== 'all' &&
        !game.supportedDifficulties.includes(selectedDifficulty)
      ) {
        return false;
      }
      if (pausableOnly && !game.supportsPause) return false;
      if (q) {
        const haystack = `${game.title} ${game.tagline} ${game.shortDescription} ${GAME_CATEGORY_LABELS[game.category]}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty, pausableOnly]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedDifficulty !== 'all' ||
    pausableOnly;

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedDifficulty('all');
    setPausableOnly(false);
  };

  return (
    <div className="min-h-screen bg-[#090D18] text-slate-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl space-y-10">
        {/* Arena Hero Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <GlassPanel elevated className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-5 relative overflow-hidden">
            <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#8B5CF6]/20 blur-3xl" />

            <div className="space-y-4 relative z-10">
              <div className="flex flex-wrap items-center gap-2.5">
                <PlatformBadge tone="cyan">
                  <BrainCircuit size={12} /> MIND ARENA · FLAGSHIP
                </PlatformBadge>
                <PlatformBadge tone="emerald">
                  <ShieldCheck size={12} /> Free Guest Access
                </PlatformBadge>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Train Focus, Reflexes &amp; Logic.
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                Launch any of our six browser-based mental skill challenges immediately with keyboard and touch support. Practice sessions run cleanly locally while verified account leaderboards prepare for Phase 4 rollout.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-white/10 text-xs font-mono-tech text-slate-300">
              <span>{MIND_ARENA_GAMES.length} Active Skill Modules</span>
              <span className="text-slate-500">·</span>
              <span>4 Difficulty Tiers</span>
              <span className="text-slate-500">·</span>
              <span className="text-[#22D3EE]">Zero Account Wall</span>
            </div>
          </GlassPanel>

          {/* Daily Focus Shortcut */}
          <GlassPanel className="lg:col-span-4 p-6 flex flex-col justify-between space-y-5 border-[#22D3EE]/30">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <PlatformBadge tone="purple">
                  <Calendar size={12} /> Daily Spotlight
                </PlatformBadge>
                <span className="text-[11px] font-mono-tech text-slate-400">{daily.dateKey}</span>
              </div>

              <div>
                <div className="text-[11px] font-mono-tech text-[#22D3EE] uppercase">
                  {GAME_CATEGORY_LABELS[daily.game.category]} ·{' '}
                  {DIFFICULTY_META[daily.recommendedDifficulty].label}
                </div>
                <h2 className="font-display text-xl font-bold text-white mt-0.5">
                  {daily.game.title}
                </h2>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  {daily.game.shortDescription}
                </p>
              </div>
            </div>

            <Link
              href={`${getGameRoute(daily.game.slug)}?difficulty=${daily.recommendedDifficulty}`}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] px-4 py-3 text-xs font-semibold text-white transition-colors"
            >
              <Sparkles size={14} className="text-[#22D3EE]" />
              <span>Play Daily Spotlight</span>
              <ArrowRight size={14} />
            </Link>
          </GlassPanel>
        </div>

        {/* Discovery Filter Bar */}
        <GlassPanel className="p-4 sm:p-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#22D3EE] pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search games by skill or mechanic..."
                aria-label="Search Mind Arena games"
                className="w-full rounded-xl bg-[#090D18] border border-white/15 focus:border-[#22D3EE] pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-400 outline-none transition-colors"
              />
            </div>

            {/* Difficulty & Pausable Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <label className="sr-only" htmlFor="difficulty-filter">
                Difficulty Filter
              </label>
              <select
                id="difficulty-filter"
                value={selectedDifficulty}
                onChange={(e) =>
                  setSelectedDifficulty(e.target.value as 'all' | GameDifficulty)
                }
                className="rounded-xl bg-[#090D18] border border-white/15 px-3 py-2 text-xs font-medium text-slate-100 outline-none focus:border-[#8B5CF6] cursor-pointer"
              >
                {DIFFICULTY_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setPausableOnly((prev) => !prev)}
                aria-pressed={pausableOnly}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                  pausableOnly
                    ? 'bg-[#8B5CF6]/25 border-[#8B5CF6] text-white'
                    : 'bg-[#090D18] border-white/15 text-slate-300 hover:border-white/30'
                }`}
              >
                <Filter size={13} />
                <span>Supports Pause</span>
              </button>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 hover:bg-white/10 px-3 py-2 text-xs font-medium text-slate-300 cursor-pointer"
                >
                  <RotateCcw size={13} />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10" role="group" aria-label="Filter by discipline">
            {CATEGORY_OPTIONS.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#22D3EE] text-[#090D18] border-[#22D3EE] shadow-sm'
                      : 'bg-[#090D18]/80 text-slate-300 border-white/10 hover:border-[#8B5CF6]/45 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </GlassPanel>

        {/* Results Count */}
        <div className="flex items-center justify-between text-xs font-mono-tech text-slate-400">
          <span>
            Showing <strong className="text-slate-100">{filteredGames.length}</strong> of{' '}
            {MIND_ARENA_GAMES.length} modules
          </span>
          <Link href="/dashboard" className="text-[#22D3EE] hover:underline">
            View User Dashboard →
          </Link>
        </div>

        {/* Game Cards Grid or Filter Empty State */}
        {filteredGames.length === 0 ? (
          <EmptyTelemetryCard
            icon={<Search size={22} />}
            badgeText="No Matches"
            title="No Games Match Your Current Filters"
            description="Try clearing your search term or selecting All Disciplines to view all six cognitive challenges."
            action={
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>Clear All Filters</span>
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGames.map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>
        )}

        {/* Honest Leaderboard Availability State */}
        <EmptyTelemetryCard
          icon={<Trophy size={22} />}
          badgeText="Server Leaderboard Status"
          title="Verified Global Rankings Connect in Backend Phase 4"
          description="Every game card above launches cleanly right now in local practice mode. Server-verified leaderboards, anti-cheat seed validation, and persistent personal records will populate automatically once backend scoring endpoints are active."
        />
      </div>
    </div>
  );
}
