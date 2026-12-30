import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Binary,
  Calendar,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import {
  DIFFICULTY_META,
  GAME_CATEGORY_LABELS,
  MIND_ARENA_GAMES,
  formatDailySpotlightDate,
  getDailyFeaturedGame,
  getGameRoute,
} from "@/lib/mind-arena/catalog";
import {
  ActionLink,
  EmptyPanel,
  SdhBadge,
  SectionHeading,
} from "@/components/sdh/PlatformUI";
import { PerspectiveGrid } from "@/components/sdh/PerspectiveGrid";

export const metadata: Metadata = {
  title: "Daily Discovery",
  description:
    "Discover today’s featured Mind Arena challenge, integrated apps, and live platform availability.",
};

export default function DiscoverPage() {
  const daily = getDailyFeaturedGame();
  const statusRows = [
    { label: "Mind Arena practice games (6 modules)", active: true },
    { label: "Binary Language Hub (13 lessons, 77 questions)", active: true },
    { label: "Sandy Coder Portfolio (native route)", active: true },
    { label: "Free browser tools (12 utilities)", active: true },
    { label: "Verified global competitive rankings", active: false },
  ];

  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-14 sm:py-20">
        <PerspectiveGrid />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Discover Hub"
            title="Daily Spotlight &"
            accent="availability."
            description="A transparent view of today’s Mind Arena rotation and what is live across the platform — with zero fabricated player counts."
          />
        </div>
      </section>

      <section className="border-b border-[var(--sdh-border)] bg-[#090810] py-14 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#8B5CF6]/35 bg-gradient-to-br from-[#1b1236] via-[#111019] to-[#090810] lg:col-span-7">
            <div className="relative h-52 w-full sm:h-60">
              <Image
                src={`/games/${daily.game.slug}.jpg`}
                alt={daily.game.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111019] via-[#111019]/35 to-transparent" />
              <div className="absolute left-5 right-5 top-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A78BFA]/45 bg-[#090810]/75 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#EDE7FF] backdrop-blur-sm">
                  <Calendar size={12} /> UTC Spotlight ·{" "}
                  {formatDailySpotlightDate(daily.dateKey)}
                </span>
                <span
                  className={`sdh-mono rounded-full border bg-[#090810]/75 px-2.5 py-1 text-[11px] uppercase backdrop-blur-sm ${DIFFICULTY_META[daily.recommendedDifficulty].badgeClass}`}
                >
                  {DIFFICULTY_META[daily.recommendedDifficulty].label}{" "}
                  Recommended
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-6 p-7 pt-4 sm:p-9 sm:pt-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A78BFA]">
                  {GAME_CATEGORY_LABELS[daily.game.category]} Track
                </p>
                <h2 className="mt-1.5 sdh-display text-3xl font-bold text-white sm:text-4xl">
                  {daily.game.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#C6BEDA] sm:text-base">
                  {daily.game.shortDescription}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <span className="sdh-mono text-xs text-[#9B93AC]">
                  Est. Duration: {daily.game.estimatedTimeLabel}
                </span>
                <ActionLink
                  href={`${getGameRoute(daily.game.slug)}?difficulty=${daily.recommendedDifficulty}`}
                  variant="light"
                >
                  <Sparkles size={15} />
                  Play Spotlight Challenge
                  <ArrowRight size={15} />
                </ActionLink>
              </div>
            </div>
          </div>

          <div className="space-y-5 rounded-3xl border border-white/12 bg-[#111019] p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2 sdh-display text-base font-bold text-white">
                <Cpu size={18} className="text-[#A78BFA]" />
                <span>Platform Availability</span>
              </div>
              <SdhBadge tone="dark">Live Status</SdhBadge>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm">
              {statusRows.map((row) => (
                <li
                  key={row.label}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-[#090810] px-3.5 py-2.5"
                >
                  <span className="text-[#E4DEF2]">{row.label}</span>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 sdh-mono text-[11px] font-semibold ${
                      row.active ? "text-emerald-300" : "text-amber-300"
                    }`}
                  >
                    {row.active ? (
                      <CheckCircle2 size={13} />
                    ) : (
                      <XCircle size={13} />
                    )}
                    {row.active ? "Live" : "Planned"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="sdh-display text-2xl font-bold text-[var(--sdh-text)] sm:text-3xl">
              Jump by cognitive discipline
            </h2>
            <Link
              href="/binary-language-hub"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--sdh-accent-text)] hover:underline"
            >
              <Binary size={15} /> Or try Binary Language Hub
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MIND_ARENA_GAMES.map((game) => (
              <Link
                key={game.slug}
                href={getGameRoute(game.slug)}
                className="group flex items-center gap-3.5 rounded-2xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] p-3.5 transition-all hover:-translate-y-0.5 hover:border-[#8B5CF6]"
              >
                <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-[#111019]">
                  <Image
                    src={`/games/${game.slug}.jpg`}
                    alt={game.title}
                    fill
                    sizes="80px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--sdh-accent-text)]">
                    {GAME_CATEGORY_LABELS[game.category]}
                  </p>
                  <p className="truncate sdh-display text-base font-bold text-[var(--sdh-text)]">
                    {game.title}
                  </p>
                </div>
                <ArrowRight
                  size={16}
                  className="shrink-0 text-[var(--sdh-text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--sdh-accent-text)]"
                />
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 pt-4 md:grid-cols-2">
            <EmptyPanel
              icon={<Trophy size={22} />}
              badge="Global Leaderboards"
              title="Verified Rankings Coming Soon"
              description="Competitive global leaderboards activate only after server-verified scoring calibration is complete. Practice runs stay available right now."
              action={
                <ActionLink href="/mind-arena" variant="primary" className="text-xs">
                  Play Practice Modules <ArrowRight size={14} />
                </ActionLink>
              }
            />
            <EmptyPanel
              icon={<ShieldCheck size={22} />}
              badge="Transparency"
              title="Live Reviews & System Status"
              description="Inspect verified feedback or live operational status across SANDY DIGITAL HUB services."
              action={
                <ActionLink href="/status" variant="secondary" className="text-xs">
                  Check Operational Status <ArrowRight size={14} />
                </ActionLink>
              }
            />
          </div>
        </div>
      </section>
    </div>
  );
}
