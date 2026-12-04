'use client';

import { useState, useEffect } from 'react';
import {
  Atom,
  Binary,
  Compass,
  Cpu,
  Eye,
  Flame,
  Hexagon,
  Orbit,
  Rocket,
  Shield,
  Sparkles,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import {
  generateMemoryMatchDeck,
  getMemoryMatchPairCount,
  type MemoryMatchCard,
} from '@/lib/mind-arena/puzzles';
import type { GameBoardRenderProps } from '@/components/mind-arena/GameArenaShell';

const SYMBOL_MAP: Record<string, LucideIcon> = {
  Cpu,
  Zap,
  Compass,
  Shield,
  Sparkles,
  Orbit,
  Atom,
  Binary,
  Hexagon,
  Flame,
  Eye,
  Rocket,
};

export function MemoryMatchBoard({
  difficulty,
  status,
  onStatusLabel,
  onLiveScore,
  onComplete,
}: GameBoardRenderProps) {
  const pairCount = getMemoryMatchPairCount(difficulty);
  const [deck] = useState<MemoryMatchCard[]>(() => generateMemoryMatchDeck(pairCount));
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
  const [moves, setMoves] = useState<number>(0);
  const [isLocked, setIsLocked] = useState<boolean>(false);

  useEffect(() => {
    onStatusLabel(`${matchedPairs.length}/${pairCount} Pairs`);
  }, [matchedPairs.length, onStatusLabel, pairCount]);

  const handleCardFlip = (card: MemoryMatchCard) => {
    if (status !== 'playing' || isLocked) return;
    if (flippedIds.includes(card.id) || matchedPairs.includes(card.pairKey)) return;

    const nextFlipped = [...flippedIds, card.id];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length < 2) return;

    const nextMoves = moves + 1;
    setMoves(nextMoves);

    const [firstId, secondId] = nextFlipped;
    const firstCard = deck.find((c) => c.id === firstId);
    const secondCard = deck.find((c) => c.id === secondId);

    if (firstCard && secondCard && firstCard.pairKey === secondCard.pairKey) {
      const nextMatched = [...matchedPairs, firstCard.pairKey];
      setMatchedPairs(nextMatched);
      setFlippedIds([]);

      const currentScore = Math.max(
        100,
        nextMatched.length * 140 - Math.max(0, nextMoves - nextMatched.length) * 15,
      );
      onLiveScore(currentScore);

      if (nextMatched.length >= pairCount) {
        const accuracy = Math.min(100, Math.max(25, Math.round((pairCount / nextMoves) * 100)));
        const bonus = Math.round((accuracy / 100) * 350);
        onComplete({
          score: currentScore + bonus,
          accuracyPercent: accuracy,
          metrics: [
            { label: 'Pairs Matched', value: `${pairCount}/${pairCount}` },
            { label: 'Total Moves', value: String(nextMoves) },
          ],
        });
      }
    } else {
      setIsLocked(true);
      window.setTimeout(() => {
        setFlippedIds([]);
        setIsLocked(false);
      }, 650);
    }
  };

  const colsClass =
    pairCount <= 6
      ? 'grid-cols-3 sm:grid-cols-4'
      : pairCount <= 8
        ? 'grid-cols-4'
        : 'grid-cols-4 sm:grid-cols-5';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech text-slate-300">
        <span>
          Pairs: <strong className="text-[#22D3EE]">{matchedPairs.length}</strong> / {pairCount}
        </span>
        <span>
          Moves: <strong className="text-white">{moves}</strong>
        </span>
      </div>

      <div className={`mx-auto grid ${colsClass} gap-2.5 max-w-lg`}>
        {deck.map((card, index) => {
          const isMatched = matchedPairs.includes(card.pairKey);
          const isRevealed = isMatched || flippedIds.includes(card.id);
          const Icon = SYMBOL_MAP[card.symbolName] || Sparkles;

          return (
            <button
              key={card.id}
              type="button"
              disabled={isMatched || isLocked}
              onClick={() => handleCardFlip(card)}
              aria-label={
                isRevealed
                  ? `Card ${index + 1}, ${card.symbolName}${isMatched ? ' matched' : ''}`
                  : `Card ${index + 1}, hidden`
              }
              className={`aspect-square min-h-[60px] rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer disabled:cursor-default ${
                isMatched
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                  : isRevealed
                    ? 'bg-[#8B5CF6]/25 border-[#22D3EE] text-[#22D3EE]'
                    : 'bg-[#090D18] border-white/15 hover:border-[#8B5CF6]/60 text-slate-500 hover:bg-[#17152B]'
              }`}
            >
              {isRevealed ? (
                <Icon size={24} />
              ) : (
                <span className="font-mono-tech text-xs text-slate-500">?</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
