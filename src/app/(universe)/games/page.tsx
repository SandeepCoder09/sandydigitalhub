import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, BrainCircuit, Gamepad2, Keyboard, Sparkles } from 'lucide-react';
import { MIND_ARENA_GAMES, GAME_CATEGORY_LABELS } from '@/lib/mind-arena/catalog';
import { UniversePageIntro } from '@/components/universe/UniversePageIntro';

export const metadata: Metadata = {
  title: 'Games',
  description: 'Explore six real, playable Mind Arena browser games — practice is open without an account.',
};

export default function GamesPage() {
  return (
    <div className="universe-page">
      <UniversePageIntro eyebrow="Play / practice / repeat" title="A little play goes a long way." description="Quick browser-based challenges for attention, reflexes, memory, speed, logic, and perception. All six are playable today." index="03" />
      <section className="universe-container universe-games-directory" id="content">
        <div className="universe-games-directory-banner"><div><BrainCircuit size={25} /><p className="universe-eyebrow"><span>LIVE FLAGSHIP</span> Mind Arena</p><h2>Six ways to<br /><em>challenge your focus.</em></h2><p>Choose a module to see the rules, pick a difficulty, and start playing.</p></div><Link href="/mind-arena" className="universe-button universe-button-light">Open Mind Arena hub <ArrowUpRight size={14} /></Link><div className="universe-games-directory-radar" aria-hidden="true"><div /><div /><div /><Gamepad2 size={26} /></div></div>
        <div className="universe-games-grid">
          {MIND_ARENA_GAMES.map((game, index) => <Link href={`/mind-arena/${game.slug}`} className="universe-game-card" key={game.slug} style={{ '--game-accent': game.accentHex } as React.CSSProperties}><span className="universe-game-card-number">0{index + 1} / 06</span><span className="universe-game-card-icon"><Sparkles size={20} /></span><small>{GAME_CATEGORY_LABELS[game.category]} · {game.estimatedTimeLabel}</small><h2>{game.title}</h2><p>{game.shortDescription}</p><div className="universe-game-card-footer"><span><Keyboard size={13} /> {game.controlsSummary.split(' or ')[0]}</span><span className="universe-round-arrow"><ArrowUpRight size={16} /></span></div></Link>)}
        </div>
        <p className="universe-honest-note">Practice is open now. Verified competitive rankings are not available yet; no rankings are fabricated here.</p>
      </section>
    </div>
  );
}
