import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  DIFFICULTY_META,
  GAME_CATEGORY_LABELS,
  MIND_ARENA_GAMES,
  getDailyFeaturedGame,
  formatDailySpotlightDate,
  getGameRoute,
} from '@/lib/mind-arena/catalog';
import {
  EmptyTelemetryCard,
  GlassPanel,
  PlatformBadge,
  SectionHeader,
} from '@/components/platform/DesignPrimitives';

export const metadata: Metadata = {
  title: 'Daily Discovery | SANDY DIGITAL HUB',
  description:
    'Discover today’s featured Mind Arena challenge, explore game disciplines, and see what is available now.',
};

export default function DiscoverPage() {
  const daily = getDailyFeaturedGame();
  const statusRows = [
    { label: 'Mind Arena practice games', active: true },
    { label: 'Daily featured challenge', active: true },
    { label: 'Verified global rankings', active: false },
  ];

  return (
    <div className="min-h-screen bg-[#090D18] text-slate-50 py-8 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl space-y-12">
        <SectionHeader
          eyebrow="Discover Hub"
          eyebrowTone="cyan"
          title="Daily Spotlight & What’s Available"
          description="Explore Mind Arena tracks with clear status updates and no fabricated player rankings."
        />

        {/* Daily Spotlight + Real Environment Readiness */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <GlassPanel elevated className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <PlatformBadge tone="cyan">
                  <Calendar size={12} /> UTC Spotlight · {formatDailySpotlightDate(daily.dateKey)}
                </PlatformBadge>
                <span
                  className={`text-[11px] font-mono-tech uppercase px-2.5 py-1 rounded-full border ${DIFFICULTY_META[daily.recommendedDifficulty].badgeClass}`}
                >
                  {DIFFICULTY_META[daily.recommendedDifficulty].label} Recommended
                </span>
              </div>

              <div>
                <div className="text-xs font-mono-tech uppercase tracking-wider text-[#22D3EE]">
                  {GAME_CATEGORY_LABELS[daily.game.category]} Track
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                  {daily.game.title}
                </h2>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  {daily.game.shortDescription}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs font-mono-tech text-slate-400">
                Estimated Duration: {daily.game.estimatedTimeLabel}
              </div>
              <Link
                href={`${getGameRoute(daily.game.slug)}?difficulty=${daily.recommendedDifficulty}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                <Sparkles size={15} className="text-[#22D3EE]" />
                <span>Play Spotlight Challenge</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </GlassPanel>

          <GlassPanel className="lg:col-span-5 p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 font-display text-base font-bold text-white">
                <Cpu size={18} className="text-[#22D3EE]" />
                <span>What’s Available</span>
              </div>
              <PlatformBadge tone="slate">Live &amp; Upcoming</PlatformBadge>
            </div>

            <ul className="space-y-2.5 text-xs">
              {statusRows.map((row) => (
                <li
                  key={row.label}
                  className="flex items-center justify-between rounded-xl bg-[#090D18]/80 border border-white/10 px-3.5 py-2.5"
                >
                  <span className="text-slate-200 font-medium">{row.label}</span>
                  <span
                    className={`inline-flex items-center gap-1 font-mono-tech text-[11px] ${
                      row.active ? 'text-emerald-300' : 'text-amber-300'
                    }`}
                  >
                    {row.active ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                    {row.active ? 'Available' : 'Coming Soon'}
                  </span>
                </li>
              ))}
            </ul>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              Play any challenge now. Verified competitive rankings are being prepared for a future season.
            </p>
          </GlassPanel>
        </div>

        {/* Discipline Tracks */}
        <div className="space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Explore by Cognitive Discipline
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MIND_ARENA_GAMES.map((game) => (
              <Link
                key={game.slug}
                href={getGameRoute(game.slug)}
                className="rounded-xl p-4 sdh-glass hover:border-[#8B5CF6]/55 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-mono-tech uppercase text-[#22D3EE]">
                    {GAME_CATEGORY_LABELS[game.category]}
                  </div>
                  <div className="font-display text-base font-semibold text-white truncate">
                    {game.title}
                  </div>
                </div>
                <ArrowRight size={15} className="text-slate-400 shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        {/* Honest Empty State for Global Rankings & Community Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <EmptyTelemetryCard
            icon={<Trophy size={22} />}
            badgeText="Global Rankings"
            title="Global Leaderboards Coming Soon"
            description="Verified rankings will go live once competitive season calibration is complete. Practice runs are open now."
            action={
              <Link
                href="/mind-arena"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                Play Practice Modules <ArrowRight size={13} />
              </Link>
            }
          />

          <EmptyTelemetryCard
            icon={<ShieldCheck size={22} />}
            badgeText="Verified Service Reviews"
            title="Live Ecosystem Operational Status"
            description="Explore community feedback for citizen services and digital projects in our reviews and operational status directory."
            action={
              <Link
                href="/reviews"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#17152B] hover:bg-[#1E1B3A] border border-white/15 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors"
              >
                View Verified Service Reviews <ArrowRight size={13} />
              </Link>
            }
          />
        </div>
      </div>
    </div>
  );
}
