import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BrainCircuit, Keyboard } from 'lucide-react';
import { MIND_ARENA_GAMES, GAME_CATEGORY_LABELS } from '@/lib/mind-arena/catalog';
import { PerspectiveGrid } from '@/components/sdh/PerspectiveGrid';
import { ActionLink, SectionHeading } from '@/components/sdh/PlatformUI';

export const metadata: Metadata = {
  title: 'Games',
  description:
    'Play six interactive Mind Arena browser games — free practice with no account required.',
};

export default function GamesPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-14 sm:py-20">
        <PerspectiveGrid />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Mind Arena Collection"
            title="Play with your"
            accent="focus."
            description="Six browser-based challenges for reflexes, memory, speed, logic, and visual perception — all live today."
            action={
              <ActionLink href="/mind-arena" variant="primary">
                <BrainCircuit size={15} /> Open Mind Arena Hub
              </ActionLink>
            }
          />
        </div>
      </section>

      <section className="bg-[#090810] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {MIND_ARENA_GAMES.map((game, index) => (
              <Link
                key={game.slug}
                href={`/mind-arena/${game.slug}`}
                className="group flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-[#111019] p-5 transition-all hover:-translate-y-0.5 hover:border-[#8B5CF6]"
              >
                <div>
                  <div className="relative mb-4 h-40 overflow-hidden rounded-2xl border border-white/10 bg-[#090810]">
                    <Image
                      src={`/games/${game.slug}.jpg`}
                      alt={`${game.title} cover artwork`}
                      fill
                      sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 380px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090810]/70 via-transparent to-[#090810]/20"
                    />
                    <span className="absolute left-3 top-3 sdh-mono text-[10px] font-bold rounded-full border border-white/15 bg-[#090810]/78 px-2.5 py-1 text-[#EDE7FF] backdrop-blur-sm">
                      0{index + 1} / 06
                    </span>
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#A78BFA]">
                    {GAME_CATEGORY_LABELS[game.category]} · {game.estimatedTimeLabel}
                  </p>
                  <h2 className="mt-1 sdh-display text-xl font-bold text-white group-hover:text-[#C4B5FD]">
                    {game.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#A8A1B8]">
                    {game.shortDescription}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-3.5 text-xs text-[#9B93AC]">
                  <span className="inline-flex items-center gap-1.5">
                    <Keyboard size={13} className="text-[#A78BFA]" />
                    {game.controlsSummary.split(' or ')[0]}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white transition-colors group-hover:border-[#8B5CF6] group-hover:bg-[#7C3AED]">
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="text-center text-xs text-[#9B93AC]">
            Practice mode is open now. Verified competitive global rankings are planned for a future release.
          </p>
        </div>
      </section>
    </div>
  );
}
