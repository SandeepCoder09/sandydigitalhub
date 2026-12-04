'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Circle,
  Triangle,
  Diamond,
  Square,
  Hexagon,
  ScanEye,
} from 'lucide-react';
import {
  generateOddOneOutBoard,
  type OddGlyphShape,
  type OddOneOutTile,
} from '@/lib/mind-arena/puzzles';
import type { GameBoardRenderProps } from '@/components/mind-arena/GameArenaShell';

const ROUND_DURATION_MS = 45000;

function renderGlyph(shape: OddGlyphShape, className: string) {
  switch (shape) {
    case 'circle':
      return <Circle size={22} className={className} />;
    case 'triangle':
      return <Triangle size={22} className={className} />;
    case 'diamond':
      return <Diamond size={22} className={className} />;
    case 'square':
      return <Square size={22} className={className} />;
    case 'hexagon':
      return <Hexagon size={22} className={className} />;
  }
}

export function OddOneOutBoard({
  difficulty,
  status,
  elapsedMs,
  onStatusLabel,
  onLiveScore,
  onComplete,
}: GameBoardRenderProps) {
  const [boardData, setBoardData] = useState(() => generateOddOneOutBoard(difficulty));
  const [boardsCleared, setBoardsCleared] = useState<number>(0);
  const [mistakes, setMistakes] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [wrongId, setWrongId] = useState<number | null>(null);
  const completedRef = useRef(false);

  const remainingSeconds = Math.max(0, Math.ceil((ROUND_DURATION_MS - elapsedMs) / 1000));

  useEffect(() => {
    onStatusLabel(`${remainingSeconds}s left`);
  }, [onStatusLabel, remainingSeconds]);

  useEffect(() => {
    if (status !== 'playing' || completedRef.current) return;
    if (elapsedMs >= ROUND_DURATION_MS) {
      completedRef.current = true;
      const totalAttempts = boardsCleared + mistakes;
      const accuracy =
        totalAttempts > 0 ? Math.max(15, Math.round((boardsCleared / totalAttempts) * 100)) : 100;
      onComplete({
        score,
        accuracyPercent: accuracy,
        metrics: [
          { label: 'Boards Solved', value: String(boardsCleared) },
          { label: 'Mistakes', value: String(mistakes) },
        ],
      });
    }
  }, [boardsCleared, elapsedMs, mistakes, onComplete, score, status]);

  const handleTileSelect = (tile: OddOneOutTile) => {
    if (status !== 'playing' || completedRef.current) return;

    if (tile.isTarget) {
      const nextBoards = boardsCleared + 1;
      const nextScore = score + 120;
      setBoardsCleared(nextBoards);
      setScore(nextScore);
      setWrongId(null);
      onLiveScore(nextScore);
      setBoardData(generateOddOneOutBoard(difficulty));
    } else {
      setMistakes((prev) => prev + 1);
      setWrongId(tile.id);
      const nextScore = Math.max(0, score - 25);
      setScore(nextScore);
      onLiveScore(nextScore);
      window.setTimeout(() => setWrongId(null), 300);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#090D18]/80 border border-white/10 p-3.5 text-xs font-mono-tech">
        <div className="flex items-center gap-2 text-slate-200">
          <ScanEye size={15} className="text-[#22D3EE]" />
          <span>{boardData.clueText}</span>
        </div>
        <div className="flex items-center gap-3 text-slate-300">
          <span>
            Cleared: <strong className="text-[#22D3EE]">{boardsCleared}</strong>
          </span>
          <span>
            Remaining: <strong className="text-amber-300">{remainingSeconds}s</strong>
          </span>
        </div>
      </div>

      <div
        className="mx-auto grid gap-2 sm:gap-2.5 max-w-md"
        style={{ gridTemplateColumns: `repeat(${boardData.gridSize}, minmax(0, 1fr))` }}
        role="grid"
        aria-label="Odd One Out perception grid"
      >
        {boardData.tiles.map((tile) => {
          const isWrong = wrongId === tile.id;
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => handleTileSelect(tile)}
              aria-label={`Grid glyph ${tile.id + 1}`}
              className={`aspect-square min-h-[44px] rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
                isWrong
                  ? 'bg-rose-500/30 border-rose-400'
                  : 'bg-[#090D18] border-white/15 hover:border-[#22D3EE] hover:bg-[#17152B]'
              }`}
            >
              <span style={{ transform: `rotate(${tile.rotationDeg}deg)` }}>
                {renderGlyph(
                  tile.shape,
                  tile.accentTone === 'purple' ? 'text-[#C4B5FD]' : 'text-[#22D3EE]',
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
