import Link from 'next/link';
import {
  Zap,
  Grid3X3,
  Hash,
  Sparkles,
  ScanEye,
  Layers,
  ArrowRight,
  Clock,
  PauseCircle,
  type LucideIcon,
} from 'lucide-react';
import {
  GAME_CATEGORY_LABELS,
  getGameRoute,
  type MindArenaGameDescriptor,
} from '@/lib/mind-arena/catalog';
import { PlatformBadge } from '@/components/platform/DesignPrimitives';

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
    <Link
      href={getGameRoute(game.slug)}
      className={`sdh-game-card group relative flex flex-col justify-between rounded-2xl p-5 sm:p-6 transition-all duration-300 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${featured
        ? 'sdh-glass-elevated border-[#8B5CF6]/40 hover:border-[#22D3EE]/55'
        : 'sdh-glass border-white/10 hover:border-[#8B5CF6]/55 hover:bg-[#17152B]/90'
        }`}
    >
      {/* Top specular highlight */}
      <div
        className="pointer-events-none absolute inset-x-6 top-0 h-px opacity-60 transition-opacity group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${game.accentHex}, transparent)`,
        }}
      />

      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border transition-transform duration-300 group-hover:scale-105"
            style={{
              backgroundColor: `${game.accentHex}18`,
              borderColor: `${game.accentHex}45`,
              color: game.accentHex,
            }}
          >
            <Icon size={21} />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-1.5">
            <PlatformBadge tone="purple">{GAME_CATEGORY_LABELS[game.category]}</PlatformBadge>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#22D3EE]">
            {game.tagline}
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-slate-50 group-hover:text-[#22D3EE] transition-colors">
            {game.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed line-clamp-3">
            {game.shortDescription}
          </p>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-[11px] font-mono-tech text-slate-400">
          <span className="inline-flex items-center gap-1">
            <Clock size={12} className="text-[#22D3EE]" />
            {game.estimatedTimeLabel}
          </span>
          {game.supportsPause && (
            <span className="inline-flex items-center gap-1 text-slate-400">
              <PauseCircle size={12} className="text-[#8B5CF6]" />
              Pausable
            </span>
          )}
        </div>

        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#22D3EE] group-hover:translate-x-0.5 transition-transform">
          Play Now <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}
