import Link from 'next/link';
import { ArrowRight, BrainCircuit } from 'lucide-react';
import { MIND_ARENA_GAMES } from '@/lib/mind-arena/catalog';
import { GameCard } from '@/components/mind-arena/GameCard';
import { SectionHeader } from '@/components/platform/DesignPrimitives';

export function MindArenaShowcase() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-transparent border-b border-[var(--sdh-border-subtle)]">
      <div className="container mx-auto max-w-7xl space-y-10">
        <SectionHeader
          eyebrow="Flagship Arena"
          eyebrowTone="purple"
          title="MIND ARENA — Six Precision Skill Modules"
          description="Sharpen reflex latency, working memory, numerical velocity, pattern deduction, and visual perception directly in your browser. Zero pay-to-win mechanics."
          action={
            <Link
              href="/mind-arena"
              className="inline-flex items-center gap-2 rounded-xl bg-[#17152B] hover:bg-[#1E1B3A] border border-[#8B5CF6]/40 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              <BrainCircuit size={16} className="text-[#22D3EE]" />
              <span>Filter & Explore All 6 Games</span>
              <ArrowRight size={15} />
            </Link>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {MIND_ARENA_GAMES.map((game, index) => (
            <GameCard key={game.slug} game={game} featured={index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
