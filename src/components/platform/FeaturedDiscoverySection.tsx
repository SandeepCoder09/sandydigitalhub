import Link from 'next/link';
import { ArrowRight, Calendar, Sparkles, Trophy, ShieldCheck } from 'lucide-react';
import {
  DIFFICULTY_META,
  GAME_CATEGORY_LABELS,
  getDailyFeaturedGame,
  getGameRoute,
} from '@/lib/mind-arena/catalog';
import {
  EmptyTelemetryCard,
  GlassPanel,
  PlatformBadge,
  SectionHeader,
} from '@/components/platform/DesignPrimitives';

export function FeaturedDiscoverySection() {
  const { dateKey, game, recommendedDifficulty } = getDailyFeaturedGame();
  const difficultyInfo = DIFFICULTY_META[recommendedDifficulty];

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#090D18] border-b border-white/10">
      <div className="container mx-auto max-w-7xl space-y-10">
        <SectionHeader
          eyebrow="Daily Discovery"
          eyebrowTone="cyan"
          title="Today’s Featured Experience & Leaderboard Status"
          description="Daily spotlight rotates deterministically across live Mind Arena games. Community leaderboard cards stay strictly honest until server score verification is active."
          action={
            <Link
              href="/discover"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#22D3EE] hover:text-white transition-colors"
            >
              <span>Open Discover Hub</span>
              <ArrowRight size={15} />
            </Link>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Daily Spotlight Module (Real playable game) */}
          <GlassPanel elevated className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <PlatformBadge tone="cyan">
                  <Calendar size={12} /> UTC Spotlight · {dateKey}
                </PlatformBadge>
                <span
                  className={`text-[11px] font-mono-tech uppercase px-2.5 py-1 rounded-full border ${difficultyInfo.badgeClass}`}
                >
                  Target Tier: {difficultyInfo.label}
                </span>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono-tech uppercase tracking-wider text-[#C4B5FD]">
                  {GAME_CATEGORY_LABELS[game.category]} Focus · {game.tagline}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {game.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                  {game.shortDescription}
                </p>
              </div>

              <div className="rounded-xl bg-[#090D18]/80 border border-white/10 p-4 space-y-2">
                <div className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400">
                  Run Protocol
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {game.instructions.slice(0, 2).map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Sparkles size={13} className="text-[#22D3EE] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck size={15} className="text-emerald-400 shrink-0" />
                <span>Practice run available without login</span>
              </div>
              <Link
                href={`${getGameRoute(game.slug)}?difficulty=${recommendedDifficulty}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                <span>Launch Today’s Challenge</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </GlassPanel>

          {/* Honest Empty State for Global Leaderboard */}
          <div className="lg:col-span-5 flex">
            <EmptyTelemetryCard
              className="w-full flex flex-col justify-center"
              icon={<Trophy size={24} />}
              badgeText="No Fabricated Rankings"
              title="Server Leaderboards Not Yet Active"
              description="Per platform integrity standards, verified rankings are only shown after server-authoritative score validation APIs (/api/mind-arena/scores and /api/mind-arena/leaderboards) are deployed and persisted in MongoDB."
              action={
                <Link
                  href="/discover"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#17152B] hover:bg-[#1E1B3A] border border-white/15 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors"
                >
                  Inspect Discovery Status <ArrowRight size={13} />
                </Link>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
