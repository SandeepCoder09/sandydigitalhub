'use client';

import { useState, useEffect } from 'react';
import {
  generateNumberSprintBoard,
  getNumberSprintMax,
} from '@/lib/mind-arena/puzzles';
import type { GameBoardRenderProps } from '@/components/mind-arena/GameArenaShell';

export function NumberSprintBoard({
  difficulty,
  status,
  onStatusLabel,
  onLiveScore,
  onComplete,
}: GameBoardRenderProps) {
  const maxNumber = getNumberSprintMax(difficulty);
  const [board] = useState<number[]>(() => generateNumberSprintBoard(maxNumber));
  const [nextTarget, setNextTarget] = useState<number>(1);
  const [misclicks, setMisclicks] = useState<number>(0);
  const [wrongTile, setWrongTile] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);

  useEffect(() => {
    onStatusLabel(`Find ${nextTarget} of ${maxNumber}`);
  }, [maxNumber, nextTarget, onStatusLabel]);

  const handleTileTap = (num: number) => {
    if (status !== 'playing') return;
    if (num < nextTarget) return;

    if (num === nextTarget) {
      const gained = 100;
      const newScore = score + gained;
      setScore(newScore);
      onLiveScore(newScore);

      if (num >= maxNumber) {
        const totalClicks = maxNumber + misclicks;
        const accuracy = Math.max(20, Math.round((maxNumber / totalClicks) * 100));
        const finalScore = newScore + Math.round((accuracy / 100) * 400);
        onComplete({
          score: finalScore,
          accuracyPercent: accuracy,
          metrics: [
            { label: 'Cleared', value: `1–${maxNumber}` },
            { label: 'Misclicks', value: String(misclicks) },
          ],
        });
        return;
      }

      setNextTarget(num + 1);
      setWrongTile(null);
    } else {
      setMisclicks((prev) => prev + 1);
      setWrongTile(num);
      const reduced = Math.max(0, score - 25);
      setScore(reduced);
      onLiveScore(reduced);
      window.setTimeout(() => setWrongTile(null), 350);
    }
  };

  const colsClass =
    maxNumber <= 12
      ? 'grid-cols-3 sm:grid-cols-4'
      : maxNumber <= 16
        ? 'grid-cols-4'
        : 'grid-cols-5';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#090D18]/80 border border-white/10 p-3.5">
        <div className="flex items-center gap-2.5 text-xs font-mono-tech text-slate-300">
          <span>Next Target:</span>
          <span className="inline-flex items-center justify-center rounded-lg bg-[#22D3EE] text-[#090D18] font-bold px-3 py-1 text-base">
            {nextTarget}
          </span>
        </div>
        <div className="text-xs font-mono-tech text-slate-400">
          Cleared {nextTarget - 1}/{maxNumber} · Misclicks: {misclicks}
        </div>
      </div>

      <div className={`grid ${colsClass} gap-2 sm:gap-2.5 max-w-lg mx-auto`}>
        {board.map((num) => {
          const isCleared = num < nextTarget;
          const isWrong = wrongTile === num;

          return (
            <button
              key={num}
              type="button"
              disabled={isCleared}
              onClick={() => handleTileTap(num)}
              aria-label={`Number ${num}${isCleared ? ', cleared' : ''}`}
              className={`min-h-[52px] rounded-xl font-mono-tech text-base sm:text-lg font-bold border transition-all cursor-pointer disabled:cursor-default ${
                isCleared
                  ? 'bg-[#8B5CF6]/20 border-[#8B5CF6]/45 text-slate-500 opacity-55'
                  : isWrong
                    ? 'bg-rose-500/30 border-rose-400 text-rose-100'
                    : 'bg-[#090D18] border-white/15 hover:border-[#22D3EE] text-white hover:bg-[#17152B]'
              }`}
            >
              {num}
            </button>
          );
        })}
      </div>
    </div>
  );
}
