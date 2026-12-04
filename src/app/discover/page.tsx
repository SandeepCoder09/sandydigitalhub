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
  getGameRoute,
} from '@/lib/mind-arena/catalog';
import { getPlatformCapabilities } from '@/lib/env';
import {
  EmptyTelemetryCard,
  GlassPanel,
  PlatformBadge,
  SectionHeader,
} from '@/components/platform/DesignPrimitives';

export const metadata: Metadata = {
  title: 'Daily Discovery | SANDY DIGITAL HUB',
  description:
    'Discover today’s featured Mind Arena challenge, game disciplines, and transparent platform readiness telemetry.',
};

export default function DiscoverPage() {
  const daily = getDailyFeaturedGame();
  const capabilities = getPlatformCapabilities();

  const statusRows = [
    { label: 'MongoDB Persistence Pool', active: capabilities.mongodb },
    { label: 'Auth Session Signing', active: capabilities.authSecret },
    { label: 'Google OAuth Identity', active: capabilities.googleOAuth },
    { label: 'Email Verification Transport', active: capabilities.emailTransport },
  ];

  return (
    <div className="min-h-screen bg-[#090D18] text-slate-50 py-8 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl space-y-12">
        <SectionHeader
          eyebrow="Discover Hub"
          eyebrowTone="cyan"
          title="Daily Challenge Spotlight & Real System State"
          description="Explore curated Mind Arena tracks and real runtime capability checks—never fabricated stats or placeholder rankings."
        />

        {/* Daily Spotlight + Real Environment Readiness */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <GlassPanel elevated className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <PlatformBadge tone="cyan">
                  <Calendar size={12} /> UTC Spotlight · {daily.dateKey}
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
                <span>Backend Capability Telemetry</span>
              </div>
              <PlatformBadge tone="slate">Boolean Only</PlatformBadge>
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
                    {row.active ? 'Configured' : 'Not Configured'}
                  </span>
                </li>
              ))}
            </ul>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              Evaluated server-side in <code className="text-slate-200">src/lib/env.ts</code> without exposing secrets.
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
            title="Verified Leaderboards Pending Backend Deployment"
            description="No synthetic player names, ranks, or scores are generated here. Live leaderboards activate automatically once Phase 4 scoring endpoints land."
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
            description="For citizen facilitation services and digital engineering feedback backed by MongoDB, visit the verified reviews & operational status directory."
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
