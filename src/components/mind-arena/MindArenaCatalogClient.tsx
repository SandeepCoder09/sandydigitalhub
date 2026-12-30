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
import { PerspectiveGrid } from '@/components/sdh/PerspectiveGrid';
import { EmptyPanel, SdhBadge } from '@/components/sdh/PlatformUI';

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
    <div className="min-h-screen w-full">
      {/* Dark flagship hero band */}
      <section className="relative overflow-hidden bg-[#090810] py-12 text-white sm:py-16">
        <PerspectiveGrid />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.34)_0%,transparent_66%)] blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#8B5CF6]/35 bg-[#111019]/90 p-6 backdrop-blur-xl sm:p-8 lg:col-span-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <SdhBadge tone="purple">
                  <BrainCircuit size={12} /> Mind Arena · Flagship
                </SdhBadge>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  <ShieldCheck size={12} /> Free Guest Access
                </span>
              </div>
              <h1 className="sdh-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
                Train Focus, Reflexes &amp;{' '}
                <span className="sdh-editorial italic font-normal text-[#C4B5FD]">
                  Logic.
                </span>
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#C6BEDA] sm:text-base">
                Launch any of our six browser-based mental skill challenges immediately with keyboard and touch support. All scoring logic stays intact and runs cleanly in your browser.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 sdh-mono text-xs text-[#B8B2C4]">
              <span>{MIND_ARENA_GAMES.length} Active Skill Modules</span>
              <span className="text-[#655F70]">·</span>
              <span>4 Difficulty Tiers</span>
              <span className="text-[#655F70]">·</span>
              <span className="text-[#C4B5FD]">Zero Account Wall</span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-3xl border border-[#A78BFA]/35 bg-gradient-to-b from-[#1e143b] to-[#111019] p-6 lg:col-span-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C4B5FD]">
                  <Calendar size={12} /> Daily Spotlight
                </span>
                <span className="sdh-mono text-[11px] text-[#9B93AC]">{daily.dateKey}</span>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#A78BFA]">
                  {GAME_CATEGORY_LABELS[daily.game.category]} ·{' '}
                  {DIFFICULTY_META[daily.recommendedDifficulty].label}
                </p>
                <h2 className="mt-1 sdh-display text-2xl font-bold text-white">
                  {daily.game.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C6BEDA]">
                  {daily.game.shortDescription}
                </p>
              </div>
            </div>

            <Link
              href={`${getGameRoute(daily.game.slug)}?difficulty=${daily.recommendedDifficulty}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] px-4 py-3 text-xs font-semibold text-white transition-colors"
            >
              <Sparkles size={14} />
              <span>Play Daily Spotlight</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Filter + 6-Game Grid */}
      <section className="bg-[var(--sdh-bg-soft)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="sdh-surface space-y-4 rounded-3xl p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="relative max-w-md flex-1">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--sdh-accent-text)]"
                />
                <input
                  id="mind-arena-search"
                  name="search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search games by skill or mechanic..."
                  aria-label="Search Mind Arena games"
                  className="w-full rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-input)] py-2.5 pl-10 pr-4 text-sm text-[var(--sdh-text)] placeholder:text-[var(--sdh-text-muted)] focus:border-[#8B5CF6] focus:outline-none"
                />
              </div>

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
                  className="cursor-pointer rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-input)] px-3 py-2 text-xs font-semibold text-[var(--sdh-text)] focus:border-[#8B5CF6] focus:outline-none"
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
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    pausableOnly
                      ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                      : 'border-[var(--sdh-border)] bg-[var(--sdh-input)] text-[var(--sdh-text-secondary)] hover:border-[#8B5CF6]'
                  }`}
                >
                  <Filter size={13} />
                  <span>Supports Pause</span>
                </button>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] px-3 py-2 text-xs font-semibold text-[var(--sdh-text-secondary)] hover:border-[#8B5CF6]"
                  >
                    <RotateCcw size={13} />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            <div
              className="flex flex-wrap items-center gap-2 border-t border-[var(--sdh-border)] pt-3"
              role="group"
              aria-label="Filter by discipline"
            >
              {CATEGORY_OPTIONS.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                        : 'border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] text-[var(--sdh-text-secondary)] hover:border-[#8B5CF6]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 sdh-mono text-xs text-[var(--sdh-text-muted)]">
            <span>
              Showing <strong className="text-[var(--sdh-text)]">{filteredGames.length}</strong> of{' '}
              {MIND_ARENA_GAMES.length} modules
            </span>
            <Link href="/dashboard" className="font-semibold text-[var(--sdh-accent-text)] hover:underline">
              Open Dashboard →
            </Link>
          </div>

          {filteredGames.length === 0 ? (
            <EmptyPanel
              icon={<Search size={22} />}
              badge="No Matches"
              title="No Games Match Your Filters"
              description="Try clearing your search or selecting All Disciplines to view all six Mind Arena challenges."
              action={
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5B21B6]"
                >
                  <RotateCcw size={13} /> Clear Filters
                </button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredGames.map((game) => (
                <GameCard key={game.slug} game={game} />
              ))}
            </div>
          )}

          <EmptyPanel
            icon={<Trophy size={22} />}
            badge="Global Leaderboards"
            title="Verified Rankings Coming Soon"
            description="Every game above is open for practice now. Verified rankings activate once competitive season calibration is complete."
          />
        </div>
      </section>
    </div>
  );
}
