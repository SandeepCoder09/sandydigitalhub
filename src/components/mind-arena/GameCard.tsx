import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  Grid3X3,
  Hash,
  Layers,
  PauseCircle,
  ScanEye,
  Sparkles,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import {
  GAME_CATEGORY_LABELS,
  getGameRoute,
  type MindArenaGameDescriptor,
} from '@/lib/mind-arena/catalog';
import { TiltCard3D } from '@/components/sdh/TiltCard3D';

const GAME_ICON_MAP: Record<MindArenaGameDescriptor['slug'], LucideIcon> = {
  'reaction-rush': Zap,
  'memory-matrix': Grid3X3,
  'number-sprint': Hash,
  'pattern-detective': Sparkles,
  'odd-one-out': ScanEye,
  'memory-match': Layers,
};

interface GameCardProps {
  game: MindArenaGameDescriptor;
  featured?: boolean;
}

export function GameCard({ game, featured = false }: GameCardProps) {
  const Icon = GAME_ICON_MAP[game.slug];

  return (
    <TiltCard3D
      maxTilt={6}
      className={`group h-full rounded-3xl border p-5 sm:p-6 transition-all duration-300 ${featured
        ? 'border-[#8B5CF6] bg-[#111019] text-white shadow-[0_24px_56px_-26px_rgba(91,33,182,0.55)]'
        : 'border-[var(--sdh-border)] bg-[var(--sdh-surface)] text-[var(--sdh-text)] shadow-[var(--sdh-shadow-sm)] hover:border-[#8B5CF6] hover:shadow-[var(--sdh-shadow-md)]'
        }`}
    >
      <Link
        href={getGameRoute(game.slug)}
        className="flex h-full flex-col justify-between focus-visible:outline-none"
      >
        <div>
          <div className="sdh-game-card-art">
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
            <span className="sdh-game-card-art-label">
              {GAME_CATEGORY_LABELS[game.category]}
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p
                  className={`text-[11px] font-bold uppercase tracking-[0.12em] ${featured ? 'text-[#A78BFA]' : 'text-[var(--sdh-accent-text)]'
                    }`}
                >
                  {game.tagline}
                </p>
                <h3
                  className={`sdh-display text-lg font-bold transition-colors sm:text-xl ${featured
                    ? 'text-white group-hover:text-[#C4B5FD]'
                    : 'text-[var(--sdh-text)] group-hover:text-[var(--sdh-accent-text)]'
                    }`}
                >
                  {game.title}
                </h3>
              </div>
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${featured
                  ? 'border-[#8B5CF6]/45 bg-[#8B5CF6]/20 text-[#C4B5FD]'
                  : 'border-[#8B5CF6]/25 bg-[var(--sdh-primary-soft)] text-[var(--sdh-accent-text)]'
                  }`}
              >
                <Icon size={19} />
              </span>
            </div>

            <p
              className={`line-clamp-3 text-sm leading-relaxed ${featured ? 'text-[#B8B2C4]' : 'text-[var(--sdh-text-secondary)]'
                }`}
            >
              {game.shortDescription}
            </p>
          </div>
        </div>

        <div
          className={`mt-6 flex items-center justify-between gap-3 border-t pt-4 ${featured ? 'border-white/10' : 'border-[var(--sdh-border)]'
            }`}
        >
          <div
            className={`flex flex-wrap items-center gap-3 sdh-mono text-[11px] ${featured ? 'text-[#9B93AC]' : 'text-[var(--sdh-text-muted)]'
              }`}
          >
            <span className="inline-flex items-center gap-1">
              <Clock size={12} className="text-[#8B5CF6]" />
              {game.estimatedTimeLabel}
            </span>
            {game.supportsPause && (
              <span className="inline-flex items-center gap-1">
                <PauseCircle size={12} className="text-[#8B5CF6]" />
                Pausable
              </span>
            )}
          </div>
          <span
            className={`inline-flex shrink-0 items-center gap-1 text-xs font-bold transition-transform group-hover:translate-x-0.5 ${featured ? 'text-[#C4B5FD]' : 'text-[var(--sdh-accent-text)]'
              }`}
          >
            Play <ArrowRight size={14} />
          </span>
        </div>
      </Link>
    </TiltCard3D>
  );
}
